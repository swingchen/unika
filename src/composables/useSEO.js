/**
 * SEO Composable
 * 用于动态管理页面 SEO 元数据
 */

import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'


/**
 * 使用 SEO 管理
 * 
 * @param {Object} options - SEO 配置选项
 * @param {string} options.title - 页面标题
 * @param {string} options.description - 页面描述
 * @param {string} options.ogImage - Open Graph 图片 URL
 * @param {string} options.ogType - Open Graph 类型
 * @returns {void}
 */
export function useSEO(options = {}) {
  const route = useRoute()
  
  // 从路由 meta 或传入的 options 获取 SEO 配置
  const title = options.title || route.meta.title || 'Unika Health'
  const description = options.description || route.meta.description || 'Transform patient care with remote patient monitoring'
  const ogImage = options.ogImage || '/og-image.jpg'
  const ogType = options.ogType || 'website'
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://unika.health'
  
  
  /**
   * 更新页面标题
   */
  const updateTitle = (newTitle) => {
    document.title = newTitle
    
    // 更新 OG title
    updateMeta('property', 'og:title', newTitle)
    updateMeta('property', 'twitter:title', newTitle)
  }
  
  
  /**
   * 更新页面描述
   */
  const updateDescription = (newDescription) => {
    updateMeta('name', 'description', newDescription)
    updateMeta('property', 'og:description', newDescription)
    updateMeta('property', 'twitter:description', newDescription)
  }
  
  
  /**
   * 更新 meta 标签
   * 
   * @param {string} attrName - 属性名 (name 或 property)
   * @param {string} attrValue - 属性值
   * @param {string} content - 内容
   */
  const updateMeta = (attrName, attrValue, content) => {
    let element = document.querySelector(`meta[${attrName}="${attrValue}"]`)
    
    if (!element) {
      element = document.createElement('meta')
      element.setAttribute(attrName, attrValue)
      document.head.appendChild(element)
    }
    
    element.setAttribute('content', content)
  }
  
  
  /**
   * 更新 link 标签
   * 
   * @param {string} rel - rel 属性值
   * @param {string} href - href 属性值
   */
  const updateLink = (rel, href) => {
    let element = document.querySelector(`link[rel="${rel}"]`)
    
    if (!element) {
      element = document.createElement('link')
      element.setAttribute('rel', rel)
      document.head.appendChild(element)
    }
    
    element.setAttribute('href', href)
  }
  
  
  /**
   * 初始化 SEO
   */
  const initSEO = () => {
    // 更新标题
    updateTitle(title)
    
    // 更新描述
    updateDescription(description)
    
    // 更新 Open Graph
    updateMeta('property', 'og:type', ogType)
    updateMeta('property', 'og:url', siteUrl + route.path)
    updateMeta('property', 'og:image', siteUrl + ogImage)
    
    // 更新 Twitter Card
    updateMeta('property', 'twitter:card', 'summary_large_image')
    updateMeta('property', 'twitter:url', siteUrl + route.path)
    updateMeta('property', 'twitter:image', siteUrl + ogImage)
    
    // 更新 Canonical URL
    updateLink('canonical', siteUrl + route.path)
  }
  
  
  // 组件挂载时初始化 SEO
  onMounted(() => {
    initSEO()
  })
  
  
  // 监听路由变化,更新 SEO
  watch(() => route.path, () => {
    initSEO()
  })
  
  
  return {
    updateTitle,
    updateDescription,
    updateMeta,
    updateLink
  }
}
