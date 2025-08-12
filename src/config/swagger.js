const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Mini Payment Proxy API',
      version: '1.0.0',
      description: 'A secure payment processing proxy with AI-powered risk assessment and idempotency support',
      contact: {
        name: 'API Support',
        email: 'support@paymentproxy.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      },
      {
        url: 'https://api.paymentproxy.com',
        description: 'Production server'
      }
    ],
    components: {
      securitySchemes: {
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'X-API-Key',
          description: 'API key for authentication'
        }
      },
      schemas: {
        PaymentRequest: {
          type: 'object',
          required: ['amount', 'currency', 'idempotencyKey'],
          properties: {
            amount: {
              type: 'number',
              minimum: 0.01,
              maximum: 999999.99,
              description: 'Payment amount in smallest currency unit (e.g., cents for USD)',
              example: 2500
            },
            currency: {
              type: 'string',
              minLength: 3,
              maxLength: 3,
              pattern: '^[A-Z]{3}$',
              description: 'ISO 4217 currency code',
              example: 'USD'
            },
            idempotencyKey: {
              type: 'string',
              minLength: 10,
              maxLength: 255,
              description: 'Unique identifier to prevent duplicate payments',
              example: 'pay_1234567890abcdef'
            },
            description: {
              type: 'string',
              maxLength: 500,
              description: 'Payment description',
              example: 'Online purchase - Order #12345'
            },
            customerId: {
              type: 'string',
              maxLength: 100,
              description: 'Customer identifier',
              example: 'cust_12345'
            },
            metadata: {
              type: 'object',
              description: 'Additional payment metadata',
              example: {
                orderId: 'ord_12345',
                source: 'web'
              }
            },
            paymentMethod: {
              type: 'object',
              description: 'Payment method details',
              properties: {
                type: {
                  type: 'string',
                  enum: ['card', 'bank_account', 'wallet'],
                  description: 'Type of payment method'
                },
                card: {
                  type: 'object',
                  properties: {
                    number: {
                      type: 'string',
                      pattern: '^[0-9]{13,19}$',
                      description: 'Card number (masked in production)'
                    },
                    expMonth: {
                      type: 'integer',
                      minimum: 1,
                      maximum: 12,
                      description: 'Card expiration month'
                    },
                    expYear: {
                      type: 'integer',
                      minimum: 2024,
                      description: 'Card expiration year'
                    },
                    cvc: {
                      type: 'string',
                      pattern: '^[0-9]{3,4}$',
                      description: 'Card verification code'
                    }
                  }
                }
              }
            },
            billingAddress: {
              type: 'object',
              properties: {
                line1: {
                  type: 'string',
                  maxLength: 100,
                  description: 'Address line 1'
                },
                line2: {
                  type: 'string',
                  maxLength: 100,
                  description: 'Address line 2'
                },
                city: {
                  type: 'string',
                  maxLength: 50,
                  description: 'City'
                },
                state: {
                  type: 'string',
                  maxLength: 50,
                  description: 'State/Province'
                },
                postalCode: {
                  type: 'string',
                  maxLength: 20,
                  description: 'Postal code'
                },
                country: {
                  type: 'string',
                  minLength: 2,
                  maxLength: 2,
                  pattern: '^[A-Z]{2}$',
                  description: 'ISO 3166-1 alpha-2 country code'
                }
              }
            },
            riskData: {
              type: 'object',
              properties: {
                ipAddress: {
                  type: 'string',
                  format: 'ipv4',
                  description: 'Customer IP address'
                },
                userAgent: {
                  type: 'string',
                  maxLength: 500,
                  description: 'Customer user agent string'
                },
                deviceFingerprint: {
                  type: 'string',
                  description: 'Device fingerprint for fraud detection'
                },
                location: {
                  type: 'object',
                  properties: {
                    latitude: {
                      type: 'number',
                      minimum: -90,
                      maximum: 90
                    },
                    longitude: {
                      type: 'number',
                      minimum: -180,
                      maximum: 180
                    }
                  }
                }
              }
            }
          }
        },
        PaymentResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              description: 'Payment processing success status'
            },
            data: {
              type: 'object',
              properties: {
                gateway: {
                  type: 'object',
                  description: 'Payment gateway response'
                },
                risk: {
                  type: 'object',
                  properties: {
                    score: {
                      type: 'integer',
                      minimum: 0,
                      maximum: 100,
                      description: 'Risk score (0 = low risk, 100 = high risk)'
                    },
                    summary: {
                      type: 'string',
                      description: 'Risk assessment summary'
                    }
                  }
                },
                timestamp: {
                  type: 'string',
                  format: 'date-time',
                  description: 'Payment processing timestamp'
                }
              }
            }
          }
        },
        PaymentStatusRequest: {
          type: 'object',
          required: ['idempotencyKey'],
          properties: {
            idempotencyKey: {
              type: 'string',
              description: 'Idempotency key to check payment status'
            }
          }
        },
        PaymentStatusResponse: {
          type: 'object',
          properties: {
            idempotencyKey: {
              type: 'string',
              description: 'Idempotency key'
            },
            status: {
              type: 'string',
              enum: ['pending', 'processing', 'completed', 'failed', 'cancelled'],
              description: 'Payment status'
            },
            amount: {
              type: 'number',
              description: 'Payment amount'
            },
            currency: {
              type: 'string',
              description: 'Payment currency'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Payment creation timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error type'
            },
            message: {
              type: 'string',
              description: 'Error message'
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              description: 'Error timestamp'
            },
            requestId: {
              type: 'string',
              description: 'Unique request identifier for tracking'
            }
          }
        },
        HealthResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              enum: ['ok', 'error'],
              description: 'Service health status'
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              description: 'Health check timestamp'
            },
            version: {
              type: 'string',
              description: 'API version'
            },
            uptime: {
              type: 'number',
              description: 'Service uptime in seconds'
            }
          }
        }
      }
    },
    tags: [
      {
        name: 'Payments',
        description: 'Payment processing operations'
      },
      {
        name: 'Health',
        description: 'Health check and monitoring'
      }
    ]
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;
