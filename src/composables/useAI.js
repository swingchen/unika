/**
 * AI 功能服务 Composable
 * 
 * 提供统一的 AI API 调用接口
 * 当前使用模拟数据，后续可以轻松切换到真实 API
 * 
 * @example
 * import { useAI } from '@/composables/useAI'
 * const { loading, error, getHealthPrediction } = useAI()
 * const prediction = await getHealthPrediction('patient-123')
 */

import { ref } from 'vue'

export function useAI() {
  const loading = ref(false)
  const error = ref(null)

  /**
   * 模拟延迟函数
   * 模拟真实的 API 调用延迟
   * 
   * @param {number} ms - 延迟毫秒数
   * @returns {Promise}
   */
  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

  /**
   * 获取 AI 健康预测
   * 
   * 当前使用模拟数据，后续可以替换为真实 API 调用
   * 
   * @param {string} patientId - 患者 ID（可选，当前使用模拟数据）
   * @returns {Promise<Object>} 预测数据
   * 
   * @example
   * const prediction = await getHealthPrediction('patient-123')
   * // 返回: { bloodPressure: {...}, riskScore: {...}, ... }
   */
  const getHealthPrediction = async (patientId = 'demo') => {
    loading.value = true
    error.value = null
    
    try {
      // 模拟 API 调用延迟
      await delay(800)
      
      // TODO: 替换为真实 API 调用
      // const response = await fetch(`/api/ai/predictions/${patientId}`, {
      //   headers: {
      //     'Authorization': `Bearer ${getAuthToken()}`,
      //     'Content-Type': 'application/json'
      //   }
      // })
      // if (!response.ok) throw new Error('Failed to fetch AI prediction')
      // return await response.json()
      
      // 模拟数据 - 基于真实场景的示例数据
      const mockPrediction = {
        bloodPressure: {
          trend: 'stable', // 'stable' | 'increasing' | 'decreasing'
          forecast: '118-125/75-82',
          confidence: 85, // 0-100
          direction: 'down', // 'up' | 'down' | 'stable'
          message: 'AI predicts stable blood pressure over the next 7 days'
        },
        heartRate: {
          trend: 'stable',
          forecast: '68-75 bpm',
          confidence: 82,
          direction: 'stable'
        },
        glucose: {
          trend: 'stable',
          forecast: '90-100 mg/dL',
          confidence: 88,
          direction: 'stable'
        },
        riskScore: {
          value: 12, // 0-100
          level: 'low', // 'low' | 'medium' | 'high'
          factors: [
            { name: 'stable_vitals', impact: 'positive' },
            { name: 'good_adherence', impact: 'positive' },
            { name: 'no_anomalies', impact: 'positive' }
          ],
          message: 'Based on 30-day patterns, AI indicates low risk of complications'
        },
        lastUpdated: new Date().toISOString(),
        modelVersion: 'v2.1.0'
      }
      
      return mockPrediction
    } catch (err) {
      error.value = err.message
      console.error('AI prediction error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取 AI 个性化建议
   * 
   * @param {string} patientId - 患者 ID（可选）
   * @returns {Promise<Object>} 建议数据
   */
  const getPersonalizedRecommendations = async (patientId = 'demo') => {
    loading.value = true
    error.value = null
    
    try {
      await delay(600)
      
      // TODO: 替换为真实 API 调用
      // const response = await fetch(`/api/ai/recommendations/${patientId}`, {
      //   headers: {
      //     'Authorization': `Bearer ${getAuthToken()}`,
      //     'Content-Type': 'application/json'
      //   }
      // })
      // if (!response.ok) throw new Error('Failed to fetch AI recommendations')
      // return await response.json()
      
      // 模拟数据
      const mockRecommendations = {
        today: {
          measurementTime: '8-9 AM',
          reason: 'Your readings are typically 5-8 mmHg higher in the afternoon'
        },
        weekly: {
          adherence: 98,
          bloodPressureTrend: 'downward',
          lifestyleTip: 'Consider adding 10-min daily walks to improve heart health'
        }
      }
      
      return mockRecommendations
    } catch (err) {
      error.value = err.message
      console.error('AI recommendations error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取 AI 风险评分
   * 
   * @param {string} patientId - 患者 ID（可选）
   * @returns {Promise<Object>} 风险评分数据
   */
  const getRiskScore = async (patientId = 'demo') => {
    loading.value = true
    error.value = null
    
    try {
      await delay(500)
      
      // TODO: 替换为真实 API 调用
      // const response = await fetch(`/api/ai/risk-score/${patientId}`, {
      //   headers: {
      //     'Authorization': `Bearer ${getAuthToken()}`,
      //     'Content-Type': 'application/json'
      //   }
      // })
      // if (!response.ok) throw new Error('Failed to fetch AI risk score')
      // return await response.json()
      
      // 模拟数据
      const mockRiskScore = {
        value: 12,
        level: 'low',
        factors: ['stable_vitals', 'good_adherence', 'no_anomalies'],
        message: 'Based on 30-day patterns, AI indicates low risk of complications'
      }
      
      return mockRiskScore
    } catch (err) {
      error.value = err.message
      console.error('AI risk score error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取智能异常检测功能说明
   * 
   * 返回 AI 异常检测的核心功能特性
   * 
   * @returns {Promise<Object>} 异常检测功能数据
   */
  const getAnomalyDetectionFeatures = async () => {
    loading.value = true
    error.value = null
    
    try {
      await delay(300)
      
      // 模拟数据 - AI 异常检测功能特性
      const mockFeatures = {
        features: [
          {
            title: 'Pattern-Based Detection',
            description: 'Identifies anomalies in multi-variable patterns, not just threshold breaches',
            icon: 'pattern',
            benefit: '60% fewer false alarms'
          },
          {
            title: 'Context-Aware Alerts',
            description: 'Considers time of day, medication timing, and activity levels',
            icon: 'context',
            benefit: 'Smarter alert prioritization'
          },
          {
            title: 'Predictive Intervention',
            description: 'Suggests optimal intervention timing before critical events',
            icon: 'predictive',
            benefit: 'Proactive care management'
          },
          {
            title: 'Multi-Variable Analysis',
            description: 'Correlates heart rate, blood pressure, glucose, and activity data',
            icon: 'analysis',
            benefit: 'Comprehensive health insights'
          }
        ],
        stats: {
          falseAlarmReduction: 60,
          detectionAccuracy: 94,
          averageResponseTime: '< 2 hrs',
          preventedEvents: '1,200+'
        }
      }
      
      return mockFeatures
    } catch (err) {
      error.value = err.message
      console.error('AI anomaly detection features error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    getHealthPrediction,
    getPersonalizedRecommendations,
    getRiskScore,
    getAnomalyDetectionFeatures
  }
}

/**
 * 辅助函数：获取认证 Token
 * 从 localStorage 或 Vuex store 获取 token
 * 
 * @returns {string} 认证 token
 */
function getAuthToken() {
  // TODO: 根据实际项目实现获取 token 的逻辑
  return localStorage.getItem('auth_token') || ''
}
