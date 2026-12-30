const assert = require('node:assert/strict')
const { once } = require('node:events')
const { mkdirSync, mkdtempSync, rmSync, rmdirSync } = require('node:fs')
const { join } = require('node:path')
const { test } = require('node:test')
const { createAnalyticsServer } = require('./analytics-server.cjs')
const articles = require('./src/articles.json')

const published = articles.filter(article => Array.isArray(article.content) && article.content.length > 0)
const draft = articles.find(article => !published.includes(article))
const origin = 'https://blog.example.test'
const emptyViews = { siteViews: 0, articleViews: 0, byArticle: {} }

async function start(t, dbPath = ':memory:') {
  const server = createAnalyticsServer({ dbPath, origins: [origin] })
  const listening = once(server, 'listening')
  server.listen(0, '127.0.0.1')
  await listening
  const url = `http://127.0.0.1:${server.address().port}/v1/views`
  function close() {
    if (!server.listening) return Promise.resolve()
    return new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  }
  t.after(close)
  function request(method, { data, from = origin, contentType = 'application/json' } = {}) {
    const headers = {}
    if (from) headers.Origin = from
    if (data !== undefined) headers['Content-Type'] = contentType
    return fetch(url, { method, headers, body: data === undefined ? undefined : JSON.stringify(data) })
  }
  function view(page) { return request('POST', { data: { page } }) }
  async function read() { return (await request('GET', { from: null })).json() }
  return { close, request, view, read }
}

test('counts site and article pageviews separately; reading totals does not increment', async t => {
  const { view, read } = await start(t)
  assert.deepEqual(await read(), emptyViews)
  assert.deepEqual(await (await view('home')).json(), { siteViews: 1, articleViews: 0, byArticle: {} })
  await view('articles')
  await view('article:1')
  await view('about')
  await view('article:1')
  const expected = { siteViews: 5, articleViews: 2, byArticle: { 1: 2 } }
  assert.deepEqual(await read(), expected)
  assert.deepEqual(await read(), expected)
})

test('accepts every published article ID from the structured catalog', async t => {
  const { view, read } = await start(t)
  assert.ok(published.length > 0)
  for (const article of published) {
    const result = await view(`article:${article.id}`)
    assert.equal(result.status, 200, `Article ${article.id} should be counted`)
    assert.equal((await result.json()).byArticle[article.id], 1)
  }
  assert.deepEqual(await read(), {
    siteViews: published.length,
    articleViews: published.length,
    byArticle: Object.fromEntries(published.map(({ id }) => [id, 1])),
  })
})

test('rejects unapproved origins, unknown articles, extra fields and invalid payloads', async t => {
  const { request, view, read } = await start(t)
  const preflight = await request('OPTIONS')
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), origin)
  assert.equal(preflight.headers.get('access-control-allow-credentials'), null)
  assert.equal((await request('OPTIONS', { from: 'https://other.example.test' })).status, 403)
  assert.equal((await request('POST', { from: null, data: { page: 'home' } })).status, 403)
  assert.equal((await request('POST', { from: 'https://other.example.test', data: { page: 'home' } })).status, 403)
  if (draft) assert.equal((await view(`article:${draft.id}`)).status, 400)
  assert.equal((await view('article:unknown')).status, 400)
  assert.equal((await view('other')).status, 400)
  assert.equal((await view('x'.repeat(256))).status, 413)
  assert.equal((await request('POST', { data: { page: 'home', visitor: 'ignored' } })).status, 400)
  assert.equal((await request('POST', { contentType: 'text/plain', data: { page: 'home' } })).status, 415)
  assert.deepEqual(await read(), emptyViews)
})

test('concurrent increments are retained after restarting the service', async t => {
  const root = join(__dirname, '.analytics-data')
  mkdirSync(root, { recursive: true })
  const directory = mkdtempSync(join(root, 'test-'))
  const dbPath = join(directory, 'test.sqlite')
  let first
  let second
  try {
    first = await start(t, dbPath)
    const views = await Promise.all(Array.from({ length: 12 }, () => first.view('article:1')))
    assert.equal(views.every(response => response.ok), true)
    await Promise.all(views.map(response => response.json()))
    await first.view('home')
    await first.close()
    second = await start(t, dbPath)
    assert.deepEqual(await second.read(), { siteViews: 13, articleViews: 12, byArticle: { 1: 12 } })
    await second.view('articles')
    assert.equal((await second.read()).siteViews, 14)
  } finally {
    await first?.close()
    await second?.close()
    for (const suffix of ['', '-wal', '-shm']) rmSync(`${dbPath}${suffix}`, { force: true })
    rmdirSync(directory)
  }
})
