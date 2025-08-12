# 🚀 Mini Payment Proxy API

A secure, scalable payment processing proxy with AI-powered risk assessment and idempotency support.

## ✨ Features

- **🔐 Secure Payment Processing** - Multiple gateway support (Stripe, custom)
- **🤖 AI Risk Assessment** - OpenAI-powered fraud detection
- **🔄 Idempotency** - Prevents duplicate payments
- **📊 Rate Limiting** - API abuse protection
- **📚 Swagger Documentation** - Interactive API docs
- **🛡️ Security** - Helmet, CORS, input validation
- **📝 Logging** - Comprehensive request/response logging

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Client App    │───▶│  Payment Proxy   │───▶│ Payment Gateway │
│                 │    │                  │    │   (Stripe/etc)  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │   LLM Service    │
                       │  (Risk Analysis) │
                       └──────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn
- OpenAI API key (for risk assessment)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/mini-payment-proxy.git
cd mini-payment-proxy

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### Environment Configuration

Create a `.env` file with your configuration:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Payment Gateway
GATEWAY_URL=https://api.stripe.com/v1/payment_intents
GATEWAY_API_KEY=sk_test_your_stripe_secret_key

# OpenAI LLM Service
LLM_API_KEY=sk-your-openai-api-key
LLM_API_ENDPOINT=https://api.openai.com/v1/chat/completions

# Webhook Security
WEBHOOK_SECRET=whsec_your_webhook_secret
```

### Running the Application

```bash
# Development mode
npm run dev

# Production mode
npm start

# The API will be available at:
# - Main API: http://localhost:3000/api/v1
# - Documentation: http://localhost:3000/api-docs
# - Health Check: http://localhost:3000/health
```

## 📚 API Documentation

### Interactive Documentation

Visit **http://localhost:3000/api-docs** for the complete interactive Swagger documentation.

### API Endpoints

#### 🔍 Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "version": "1.0.0",
  "uptime": 3600
}
```

#### 💳 Create Payment

```http
POST /api/v1/payments
```

**Request Body:**
```json
{
  "amount": 2500,
  "currency": "USD",
  "idempotencyKey": "pay_1234567890abcdef",
  "description": "Online purchase - Order #12345",
  "customerId": "cust_12345",
  "paymentMethod": {
    "type": "card",
    "card": {
      "number": "4242424242424242",
      "expMonth": 12,
      "expYear": 2025,
      "cvc": "123"
    }
  },
  "billingAddress": {
    "line1": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "US"
  },
  "riskData": {
    "ipAddress": "192.168.1.1",
    "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  }
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "gateway": {
      "id": "pi_1234567890abcdef",
      "status": "succeeded",
      "amount": 2500,
      "currency": "USD"
    },
    "risk": {
      "score": 25,
      "summary": "Low risk transaction - Verified customer, normal spending pattern"
    },
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
}
```

#### 📊 Get Payment Status

```http
GET /api/v1/payments/status?idempotencyKey=pay_1234567890abcdef
```

**Response (200 OK):**
```json
{
  "idempotencyKey": "pay_1234567890abcdef",
  "status": "completed",
  "amount": 2500,
  "currency": "USD",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:35:00.000Z"
}
```

## 🔧 Code Examples

### JavaScript/Node.js

```javascript
const axios = require('axios');

// Create payment
const createPayment = async () => {
  try {
    const response = await axios.post('http://localhost:3000/api/v1/payments', {
      amount: 2500,
      currency: 'USD',
      idempotencyKey: 'pay_' + Date.now(),
      description: 'Test payment'
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Payment created:', response.data);
    return response.data;
  } catch (error) {
    console.error('Payment failed:', error.response?.data || error.message);
  }
};

// Check payment status
const checkStatus = async (idempotencyKey) => {
  try {
    const response = await axios.get(
      `http://localhost:3000/api/v1/payments/status?idempotencyKey=${idempotencyKey}`
    );
    
    console.log('Payment status:', response.data);
    return response.data;
  } catch (error) {
    console.error('Status check failed:', error.response?.data || error.message);
  }
};
```

### Python

```python
import requests
import json

# Create payment
def create_payment():
    url = "http://localhost:3000/api/v1/payments"
    payload = {
        "amount": 2500,
        "currency": "USD",
        "idempotencyKey": f"pay_{int(time.time())}",
        "description": "Test payment"
    }
    
    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        print("Payment created:", response.json())
        return response.json()
    except requests.exceptions.RequestException as e:
        print("Payment failed:", e)
        return None

# Check payment status
def check_status(idempotency_key):
    url = f"http://localhost:3000/api/v1/payments/status"
    params = {"idempotencyKey": idempotency_key}
    
    try:
        response = requests.get(url, params=params)
        response.raise_for_status()
        print("Payment status:", response.json())
        return response.json()
    except requests.exceptions.RequestException as e:
        print("Status check failed:", e)
        return None
```

### cURL

```bash
# Create payment
curl -X POST http://localhost:3000/api/v1/payments \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 2500,
    "currency": "USD",
    "idempotencyKey": "pay_1234567890abcdef",
    "description": "Test payment"
  }'

# Check status
curl "http://localhost:3000/api/v1/payments/status?idempotencyKey=pay_1234567890abcdef"

# Health check
curl http://localhost:3000/health
```

## 🛡️ Security Features

### Rate Limiting
- **60 requests per minute** per IP address
- Configurable limits and time windows
- Automatic rate limit headers

### Input Validation
- **Amount validation** (positive numbers, reasonable limits)
- **Currency validation** (ISO 4217 format)
- **Idempotency key validation** (minimum length, format)
- **Data sanitization** (XSS prevention, injection protection)

### Authentication
- **API Key support** via `X-API-Key` header
- **Webhook signature verification** (HMAC-SHA256)
- **Secure headers** (Helmet.js)

## 🔄 Idempotency

The API ensures **exactly-once** payment processing:

- **Unique keys**: Each payment requires a unique `idempotencyKey`
- **Automatic deduplication**: Duplicate requests return the same response
- **24-hour TTL**: Keys expire after 24 hours
- **Memory storage**: Fast in-memory lookup for performance

## 🤖 AI Risk Assessment

### Risk Scoring (0-100)
- **0-25**: Low risk - Normal transaction patterns
- **26-50**: Medium risk - Some concerns, review recommended
- **51-75**: High risk - Suspicious activity detected
- **76-100**: Very high risk - Block immediately

### Risk Factors
- **Geographic location** (IP address analysis)
- **Transaction amount** (unusual amounts flagged)
- **Payment method** (card type, age)
- **Customer history** (velocity, patterns)
- **Device fingerprinting** (suspicious devices)

## 📊 Error Handling

### HTTP Status Codes
- **200**: Success
- **201**: Payment created
- **400**: Bad request (validation error)
- **409**: Conflict (duplicate payment)
- **429**: Too many requests (rate limit)
- **500**: Internal server error

### Error Response Format
```json
{
  "error": "Error Type",
  "message": "Detailed error message",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### Load Testing
```bash
npm run test:load
```

## 🚀 Deployment

### Docker
```bash
# Build image
docker build -t mini-payment-proxy .

# Run container
docker run -p 3000:3000 --env-file .env mini-payment-proxy
```

### Environment Variables
- **Production**: Set `NODE_ENV=production`
- **Logging**: Configure `LOG_LEVEL` (error, warn, info, debug)
- **Monitoring**: Add health check endpoints
- **SSL**: Use reverse proxy (nginx, Apache) for HTTPS

## 📈 Monitoring & Logging

### Health Checks
- **Service health**: `/health` endpoint
- **Database connectivity**: Automatic connection monitoring
- **External services**: Gateway and LLM service status

### Logging
- **Request logging**: All API requests logged
- **Error logging**: Detailed error information
- **Performance metrics**: Response times, throughput
- **Audit trail**: Payment processing history

## 🔧 Configuration

### Payment Gateway
```javascript
// Stripe
GATEWAY_URL=https://api.stripe.com/v1/payment_intents
GATEWAY_API_KEY=sk_test_...

// Custom gateway
GATEWAY_URL=https://your-gateway.com/api/payments
GATEWAY_API_KEY=your-api-key
```

### LLM Service
```javascript
// OpenAI
LLM_API_KEY=sk-your-openai-key
LLM_API_ENDPOINT=https://api.openai.com/v1/chat/completions

// Custom LLM
LLM_API_KEY=your-llm-key
LLM_API_ENDPOINT=https://your-llm.com/api/chat
```

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- **Issues**: [GitHub Issues](https://github.com/yourusername/mini-payment-proxy/issues)
- **Email**: support@paymentproxy.com

## 🙏 Acknowledgments

- **Express.js** - Web framework
- **OpenAI** - AI risk assessment
- **Stripe** - Payment processing
- **Swagger** - API documentation

---

**Made with ❤️ for secure payments**
