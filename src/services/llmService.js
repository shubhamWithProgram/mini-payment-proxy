const axios = require('axios');

/**
 * Simple LLM risk assessment
 */
async function riskSummary(data) {
  const apiKey = process.env.LLM_API_KEY;
  const endpoint = process.env.LLM_API_ENDPOINT;
  
  if (!apiKey || !endpoint) {
    return { score: 50, summary: 'LLM not configured' };
  }

  try {
    const response = await axios.post(endpoint, {
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a payments risk assistant. Provide a risk score (0-100) and summary in JSON format: {\"score\": number, \"summary\": \"string\"}" },
        { role: "user", content: JSON.stringify(data) }
      ],
      max_tokens: 150,
      temperature: 0
    }, {
      headers: { Authorization: `Bearer ${apiKey}` },
      timeout: 30000
    });

    const content = response.data?.choices?.[0]?.message?.content || '';
    
    try {
      const parsed = JSON.parse(content);
      return { score: parsed.score || 50, summary: parsed.summary || 'No summary' };
    } catch {
      return { score: 50, summary: 'Failed to parse LLM response' };
    }
  } catch (error) {
    return { score: 50, summary: `LLM error: ${error.message}` };
  }
}

module.exports = { riskSummary };
