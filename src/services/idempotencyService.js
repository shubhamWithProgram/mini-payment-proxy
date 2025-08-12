/**
 * Simple in-memory idempotency store
 */
const store = new Map();
const TTL = 24 * 60 * 60 * 1000; // 24 hours

function get(key) {
  const entry = store.get(key);
  if (entry && entry.expiresAt > Date.now()) {
    return entry.response;
  }
  return null;
}

function set(key, response) {
  store.set(key, { 
    response, 
    expiresAt: Date.now() + TTL 
  });
}

// Cleanup expired entries every hour
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of store.entries()) {
    if (v.expiresAt <= now) store.delete(k);
  }
}, 60 * 60 * 1000);

module.exports = { get, set };
