/**
 * Simple transaction data sanitizer
 */
function sanitizeTransaction(tx) {
  if (!tx || typeof tx !== 'object') {
    throw new Error('Transaction data must be a valid object');
  }

  return {
    payment_id: tx.paymentId,
    amount: Number(tx.amount) || 0,
    currency: String(tx.currency || '').toUpperCase().substring(0, 3),
    country: String(tx.country || '').toUpperCase().substring(0, 2),
    ip: String(tx.ip || '').substring(0, 45),
    user_agent: String(tx.userAgent || '').substring(0, 255),
    card_last4: String(tx.cardLast4 || '').substring(0, 4),
    card_bin6: tx.cardBin6 ? String(tx.cardBin6).replace(/(\d{4})\d{2}$/, '$1XX') : undefined,
    merchant_id: tx.merchantId,
    created_at: tx.createdAt || new Date().toISOString(),
    velocity_tx_count_last_hour: Number(tx.velocityLastHour || tx.velocity_last_hour || 0),
    velocity_amount_last_day: Number(tx.velocityAmountDay || tx.velocity_amount_day || 0),
    suspicious_flags: Array.isArray(tx.suspiciousFlags || tx.suspicious_flags) ? (tx.suspiciousFlags || tx.suspicious_flags).slice(0, 10) : []
  };
}

module.exports = sanitizeTransaction;
