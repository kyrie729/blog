import catalog from './articles.json'

export function isPublished(article) {
  return Array.isArray(article?.content) && article.content.length > 0
}

export function articleDate(article) {
  return article.updatedAt || article.date
}

export const articles = [...catalog].sort((first, second) => (
  articleDate(second).localeCompare(articleDate(first)) || first.id - second.id
))
export const publishedArticles = articles.filter(isPublished)
export const publishedArticleCount = publishedArticles.length
export const featuredArticle = publishedArticles.find(article => article.featured) || publishedArticles[0]

const topicDescriptions = {
  Vue: '响应式与组件设计',
  'Node.js': '服务端开发与性能诊断',
  Docker: '容器构建与部署',
  TypeScript: '类型系统与代码建模',
  工程化: '构建、规范与测试',
  算法: '解题思路与边界维护',
}
const counts = new Map()
for (const article of publishedArticles) {
  counts.set(article.category, (counts.get(article.category) || 0) + 1)
}
export const topics = [...counts].map(([name, count]) => ({ name, count, description: topicDescriptions[name] }))

export function findArticle(id) {
  return articles.find(article => String(article.id) === String(id))
}

export function articleLink(article) {
  return { name: 'ArticleDetail', params: { id: article.id } }
}

export function estimateReadingMinutes(content) {
  const text = content.flatMap(section => section.blocks
    .filter(block => block.type !== 'code')
    .map(block => block.text || block.items?.join(' ') || '')).join(' ')
  const hanPattern = /[\u3400-\u9fff]/g
  const characters = (text.match(hanPattern) || []).length
  const words = (text.replace(hanPattern, ' ').match(/[\w-]+/g) || []).length
  return Math.max(1, Math.ceil(characters / 280 + words / 180))
}
