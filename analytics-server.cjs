const { createServer } = require('node:http')
const { mkdirSync } = require('node:fs')
const { dirname, join } = require('node:path')
const { DatabaseSync } = require('node:sqlite')
const articles = require('./src/articles.json')

const allowedPages = new Set([
  'home',
  'articles',
  'about',
  'contact',
  ...articles.filter(article => Array.isArray(article.content) && article.content.length > 0)
    .map(article => `article:${article.id}`),
])
const localOrigins = ['http://127.0.0.1:8080', 'http://localhost:8080']
const localHosts = new Set(['localhost', '127.0.0.1', '[::1]'])
const maxBodyBytes = 256

function allowedOrigin(value) {
  const url = new URL(value.trim())
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash
    || !(url.protocol === 'https:' || (url.protocol === 'http:' && localHosts.has(url.hostname)))) {
    throw new Error('ANALYTICS_ORIGINS must contain HTTPS origins or local loopback origins, without a path.')
  }
  return url.origin
}

function json(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(JSON.stringify(payload))
}

function getPage(request, response, onPage) {
  if (request.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    request.resume()
    return json(response, 415, { error: 'json_required' })
  }
  if (Number(request.headers['content-length']) > maxBodyBytes) {
    json(response, 413, { error: 'body_too_large' })
    request.resume()
    return
  }

  let chunks = []
  let size = 0
  request.on('data', chunk => {
    if (response.writableEnded) return
    size += chunk.length
    if (size > maxBodyBytes) {
      chunks = []
      json(response, 413, { error: 'body_too_large' })
    } else {
      chunks.push(chunk)
    }
  })
  request.on('error', () => {
    if (!response.destroyed && !response.writableEnded) json(response, 400, { error: 'invalid_request' })
  })
  request.on('end', () => {
    if (response.destroyed || response.writableEnded) return
    let payload
    try {
      payload = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    } catch {
      return json(response, 400, { error: 'invalid_json' })
    }
    if (!payload || typeof payload !== 'object' || Object.keys(payload).length !== 1
      || !allowedPages.has(payload.page)) {
      return json(response, 400, { error: 'invalid_page' })
    }
    onPage(payload.page)
  })
}

function createAnalyticsServer({
  dbPath = join(__dirname, '.analytics-data', 'views.sqlite'),
  origins = localOrigins,
} = {}) {
  const originSet = new Set(origins.map(allowedOrigin))
  if (!originSet.size) throw new Error('At least one analytics origin must be configured.')
  if (dbPath !== ':memory:') mkdirSync(dirname(dbPath), { recursive: true })

  const db = new DatabaseSync(dbPath)
  try {
    db.exec(`
      PRAGMA busy_timeout = 3000;
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS page_views (
        page TEXT PRIMARY KEY,
        views INTEGER NOT NULL CHECK (views >= 0)
      ) STRICT;
    `)
  } catch (error) {
    db.close()
    throw error
  }
  const increment = db.prepare(`
    INSERT INTO page_views (page, views) VALUES (?, 1)
    ON CONFLICT (page) DO UPDATE SET views = views + 1
  `)
  const selectViews = db.prepare('SELECT page, views FROM page_views')

  function snapshot() {
    let siteViews = 0
    let articleViews = 0
    const byArticle = {}
    for (const { page, views } of selectViews.all()) {
      siteViews += views
      if (page.startsWith('article:')) {
        byArticle[page.slice('article:'.length)] = views
        articleViews += views
      }
    }
    return { siteViews, articleViews, byArticle }
  }

  const server = createServer({
    requestTimeout: 10000,
    headersTimeout: 5000,
    keepAliveTimeout: 5000,
    maxHeaderSize: 8192,
  }, (request, response) => {
    if (request.url !== '/v1/views') return json(response, 404, { error: 'not_found' })

    const origin = request.headers.origin
    const trusted = originSet.has(origin)
    response.setHeader('Vary', 'Origin')
    if (trusted) response.setHeader('Access-Control-Allow-Origin', origin)

    if ((origin && !trusted) || (request.method !== 'GET' && !trusted)) {
      request.resume()
      return json(response, 403, { error: 'origin_not_allowed' })
    }
    if (request.method === 'OPTIONS') {
      response.writeHead(204, {
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '600',
      })
      return response.end()
    }

    function respondWithViews(page) {
      try {
        if (page) increment.run(page)
        json(response, 200, snapshot())
      } catch (error) {
        console.error('Could not access analytics counts:', error.code || 'unknown')
        json(response, 503, { error: 'analytics_unavailable' })
      }
    }

    if (request.method === 'GET') return respondWithViews()
    if (request.method === 'POST') return getPage(request, response, respondWithViews)
    request.resume()
    response.setHeader('Allow', 'GET, POST, OPTIONS')
    return json(response, 405, { error: 'method_not_allowed' })
  })
  server.once('close', () => db.close())
  return server
}

if (require.main === module) {
  const host = process.env.ANALYTICS_HOST || '127.0.0.1'
  const port = Number(process.env.ANALYTICS_PORT || process.env.PORT || 8787)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid analytics port.')
  const origins = process.env.ANALYTICS_ORIGINS ? process.env.ANALYTICS_ORIGINS.split(',') : undefined
  const server = createAnalyticsServer({ dbPath: process.env.ANALYTICS_DB_PATH, origins })
  server.listen(port, host, () => console.log(`Analytics service listening on ${host}:${port}`))
  process.once('SIGINT', () => server.close())
  process.once('SIGTERM', () => server.close())
}

module.exports = { createAnalyticsServer }
