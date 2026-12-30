const { defineConfig } = require('@vue/cli-service')

// Pages supplies an empty base path for user sites, and a non-empty path for project sites.
const basePath = (process.env.PAGES_BASE_PATH ?? '/my-vue3-project/').trim().replace(/^\/+|\/+$/g, '')

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: basePath ? `/${basePath}/` : '/',
  productionSourceMap: false,
})