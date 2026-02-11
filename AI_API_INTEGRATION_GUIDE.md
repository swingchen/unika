# AI API 集成指南

## 📋 当前状态

✅ **已完成**: AI 预测卡片 UI 组件（使用模拟数据）  
⏳ **待完成**: 真实 AI API 集成

当前实现使用**模拟数据**，无需 API key 即可看到完整效果。后续可以轻松切换到真实的 AI API。

---

## 🎯 实现的功能

### 1. Hero Section AI 预测卡片

**位置**: 首页 Hero 区域，监测数据卡片下方

**功能**:
- ✅ AI 健康预测展示（7天血压趋势预测）
- ✅ 30天风险评分
- ✅ 加载状态和错误处理
- ✅ 响应式设计
- ✅ 2026年设计趋势（玻璃态、渐变、微交互）

**当前数据**: 使用模拟数据，无需 API key

---

## 🔄 如何集成真实 AI API

### 方案 1: 使用 OpenAI GPT-4 / Anthropic Claude（推荐用于文本生成）

**适用场景**: 
- AI 个性化健康建议
- 自然语言健康问答
- 临床报告摘要生成

**步骤**:

1. **获取 API Key**
   ```bash
   # OpenAI
   https://platform.openai.com/api-keys
   
   # Anthropic Claude
   https://console.anthropic.com/settings/keys
   ```

2. **配置环境变量**
   ```bash
   # .env.local
   VITE_OPENAI_API_KEY=sk-...
   # 或
   VITE_ANTHROPIC_API_KEY=sk-ant-...
   ```

3. **修改 useAI.js**
   ```javascript
   // src/composables/useAI.js
   const getPersonalizedRecommendations = async (patientId) => {
     loading.value = true
     error.value = null
     
     try {
       const response = await fetch('https://api.openai.com/v1/chat/completions', {
         method: 'POST',
         headers: {
           'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
           'Content-Type': 'application/json'
         },
         body: JSON.stringify({
           model: 'gpt-4',
           messages: [
             {
               role: 'system',
               content: 'You are a medical AI assistant providing personalized health recommendations based on patient data.'
             },
             {
               role: 'user',
               content: `Generate personalized health recommendations for patient ${patientId} based on their monitoring data.`
             }
           ]
         })
       })
       
       if (!response.ok) throw new Error('Failed to fetch AI recommendations')
       const data = await response.json()
       return data
     } catch (err) {
       error.value = err.message
       return null
     } finally {
       loading.value = false
     }
   }
   ```

**注意事项**:
- ⚠️ **HIPAA 合规**: OpenAI/Anthropic 默认不 HIPAA 合规，需要签署 BAA
- ⚠️ **数据隐私**: 不要直接发送患者敏感信息到第三方 API
- ✅ **推荐**: 使用后端 API 作为中间层，在后端调用 AI 服务

---

### 方案 2: 使用后端 API（推荐用于生产环境）

**适用场景**: 
- 所有 AI 功能
- 需要 HIPAA 合规
- 需要数据隐私保护

**架构**:
```
前端 (Vue) 
  ↓ HTTP Request
后端 API (Node.js/Python)
  ↓ 调用 AI 服务
AI 服务 (OpenAI/Claude/自建模型)
  ↓ 返回结果
后端 API
  ↓ 处理 + 缓存
前端 (Vue)
```

**步骤**:

1. **创建后端 API 端点**
   ```javascript
   // backend/routes/ai.js (Node.js/Express 示例)
   const express = require('express')
   const router = express.Router()
   const OpenAI = require('openai')
   
   const openai = new OpenAI({
     apiKey: process.env.OPENAI_API_KEY
   })
   
   router.post('/predictions/:patientId', async (req, res) => {
     try {
       // 1. 从数据库获取患者数据
       const patientData = await getPatientData(req.params.patientId)
       
       // 2. 调用 AI 服务
       const prediction = await generatePrediction(patientData)
       
       // 3. 返回结果
       res.json(prediction)
     } catch (error) {
       res.status(500).json({ error: error.message })
     }
   })
   
   async function generatePrediction(patientData) {
     // 使用时间序列模型预测（Python scikit-learn）
     // 或调用 OpenAI/Claude 进行分析
     // ...
   }
   ```

2. **修改前端 useAI.js**
   ```javascript
   // src/composables/useAI.js
   const getHealthPrediction = async (patientId) => {
     loading.value = true
     error.value = null
     
     try {
       // 调用后端 API（而不是直接调用 OpenAI）
       const response = await fetch(`/api/ai/predictions/${patientId}`, {
         headers: {
           'Authorization': `Bearer ${getAuthToken()}`,
           'Content-Type': 'application/json'
         }
       })
       
       if (!response.ok) throw new Error('Failed to fetch AI prediction')
       return await response.json()
     } catch (err) {
       error.value = err.message
       return null
     } finally {
       loading.value = false
     }
   }
   ```

**优势**:
- ✅ **安全性**: 不在前端暴露 API key
- ✅ **HIPAA 合规**: 可以在后端签署 BAA
- ✅ **数据控制**: 可以预处理和过滤敏感数据
- ✅ **缓存**: 可以缓存结果，减少 API 调用成本

---

### 方案 3: 自建 AI 模型（用于预测性分析）

**适用场景**:
- 健康趋势预测
- 异常检测
- 风险评分

**技术栈**:
- **Python**: scikit-learn, TensorFlow, PyTorch
- **时间序列预测**: Prophet, ARIMA, LSTM
- **异常检测**: Isolation Forest, Autoencoder
- **API**: FastAPI, Flask

**示例**:

```python
# backend/ai/prediction_model.py
from sklearn.ensemble import IsolationForest
import numpy as np

class HealthPredictionModel:
    def __init__(self):
        self.model = IsolationForest(contamination=0.1)
    
    def predict_blood_pressure_trend(self, historical_data):
        """
        预测未来 7 天的血压趋势
        
        Args:
            historical_data: 历史血压数据（30天）
        
        Returns:
            dict: 预测结果
        """
        # 使用时间序列模型预测
        # ...
        return {
            'trend': 'stable',
            'forecast': '118-125/75-82',
            'confidence': 85
        }
    
    def calculate_risk_score(self, patient_data):
        """
        计算 30 天风险评分
        
        Args:
            patient_data: 患者数据
        
        Returns:
            dict: 风险评分
        """
        # 使用机器学习模型计算风险
        # ...
        return {
            'value': 12,
            'level': 'low',
            'factors': [...]
        }
```

```python
# backend/api/ai_routes.py (FastAPI)
from fastapi import APIRouter, Depends
from ai.prediction_model import HealthPredictionModel

router = APIRouter()
model = HealthPredictionModel()

@router.get("/predictions/{patient_id}")
async def get_prediction(patient_id: str):
    # 获取患者数据
    patient_data = await get_patient_data(patient_id)
    
    # 生成预测
    prediction = model.predict_blood_pressure_trend(
        patient_data['blood_pressure_history']
    )
    
    return prediction
```

---

## 🔐 安全最佳实践

### 1. API Key 管理

❌ **不要**:
```javascript
// 错误：在前端硬编码 API key
const apiKey = 'sk-1234567890'
```

✅ **应该**:
```javascript
// 正确：使用环境变量（后端）
const apiKey = process.env.OPENAI_API_KEY
```

### 2. 数据脱敏

```javascript
// 发送到 AI API 前，移除敏感信息
const sanitizedData = {
  vitals: patientData.vitals, // ✅ 可以发送
  // patientName: patientData.name, // ❌ 不要发送
  // ssn: patientData.ssn, // ❌ 不要发送
  // address: patientData.address // ❌ 不要发送
}
```

### 3. HIPAA 合规检查清单

- [ ] 签署 BAA (Business Associate Agreement) 与 AI 服务提供商
- [ ] 实施数据加密（传输和存储）
- [ ] 访问控制和审计日志
- [ ] 数据最小化原则（只发送必要数据）
- [ ] 患者同意和透明度

---

## 📊 API 响应格式

### 健康预测 API 响应

```json
{
  "bloodPressure": {
    "trend": "stable",
    "forecast": "118-125/75-82",
    "confidence": 85,
    "direction": "down",
    "message": "AI predicts stable blood pressure over the next 7 days"
  },
  "heartRate": {
    "trend": "stable",
    "forecast": "68-75 bpm",
    "confidence": 82,
    "direction": "stable"
  },
  "glucose": {
    "trend": "stable",
    "forecast": "90-100 mg/dL",
    "confidence": 88,
    "direction": "stable"
  },
  "riskScore": {
    "value": 12,
    "level": "low",
    "factors": [
      { "name": "stable_vitals", "impact": "positive" },
      { "name": "good_adherence", "impact": "positive" },
      { "name": "no_anomalies", "impact": "positive" }
    ],
    "message": "Based on 30-day patterns, AI indicates low risk of complications"
  },
  "lastUpdated": "2026-01-XXT12:00:00Z",
  "modelVersion": "v2.1.0"
}
```

---

## 🚀 快速开始（使用模拟数据）

当前实现**无需任何 API key**，可以直接使用：

1. **启动开发服务器**
   ```bash
   npm run dev
   ```

2. **访问首页**
   ```
   http://localhost:3000
   ```

3. **查看 AI 预测卡片**
   - 在 Hero Section 右侧，监测数据卡片下方
   - 显示 AI 健康预测和风险评分
   - 使用模拟数据，无需 API key

---

## 🔄 切换到真实 API

### 步骤 1: 取消注释 API 调用代码

在 `src/composables/useAI.js` 中，找到以下代码：

```javascript
// TODO: 替换为真实 API 调用
// const response = await fetch(`/api/ai/predictions/${patientId}`, {
//   ...
// })
```

取消注释并修改为你的 API 端点。

### 步骤 2: 配置 API 端点

```javascript
// src/composables/useAI.js
const API_BASE_URL = import.meta.env.VITE_AI_API_URL || 'http://localhost:8000/api'

const getHealthPrediction = async (patientId) => {
  const response = await fetch(`${API_BASE_URL}/ai/predictions/${patientId}`, {
    // ...
  })
}
```

### 步骤 3: 更新环境变量

```bash
# .env.local
VITE_AI_API_URL=https://api.unika.health/api
```

---

## 💰 成本估算

### OpenAI GPT-4
- **输入**: $0.03 / 1K tokens
- **输出**: $0.06 / 1K tokens
- **估算**: 每个预测请求 ~$0.01-0.02

### Anthropic Claude
- **输入**: $0.008 / 1K tokens
- **输出**: $0.024 / 1K tokens
- **估算**: 每个预测请求 ~$0.005-0.01

### 自建模型
- **开发成本**: $50K - $200K（一次性）
- **运营成本**: $0.001-0.005 / 请求（服务器成本）

**推荐**: 对于预测性分析，使用自建模型更经济；对于文本生成，使用 GPT-4/Claude。

---

## 📞 需要帮助？

- **技术问题**: 查看 `AI_IMPLEMENTATION_EXAMPLES.md`
- **产品规划**: 查看 `AI_FEATURES_REVIEW.md`
- **API 集成**: 参考本文档

---

**当前状态**: ✅ UI 组件已完成，使用模拟数据  
**下一步**: 选择 AI 服务提供商，实现后端 API
