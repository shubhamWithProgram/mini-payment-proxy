# Mini Payment Proxy

A lightweight payment proxy service with LLM-powered risk assessment.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# Server Configuration
PORT=3000

# Payment Gateway Configuration
GATEWAY_URL=https://api.paymentgateway.com
GATEWAY_API_KEY=your_gateway_api_key_here

# LLM Service Configuration
LLM_API_KEY=your_openai_api_key_here
LLM_API_ENDPOINT=https://api.openai.com/v1/chat/completions

# Webhook Configuration
WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Idempotency Configuration (in milliseconds, default: 24 hours)
IDEMPOTENCY_TTL_MS=86400000
```

## LLM Service Setup

The LLM service requires:
- `LLM_API_KEY`: Your OpenAI API key
- `LLM_API_ENDPOINT`: OpenAI API endpoint (default: https://api.openai.com/v1/chat/completions)

## Installation

```bash
npm install
```

## Running the Service

```bash
npm start
```

## Features

- Payment processing with gateway integration
- LLM-powered risk assessment
- Webhook handling
- Idempotency support
- Rate limiting
- Error handling and logging
