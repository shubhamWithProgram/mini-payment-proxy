require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  gatewayUrl: process.env.GATEWAY_URL || 'https://httpbin.org/post',
  gatewayApiKey: process.env.GATEWAY_API_KEY,
  llmApiKey: process.env.LLM_API_KEY,
  llmEndpoint: process.env.LLM_API_ENDPOINT,
  webhookSecret: process.env.WEBHOOK_SECRET || 'default-secret'
};
