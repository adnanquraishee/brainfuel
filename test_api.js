const apiKey = process.env.GROQ_API_KEY || process.env.AI_API_KEY || '';
const apiUrl = 'https://api.groq.com/openai/v1/chat/completions';
const model = 'llama-3.3-70b-versatile';

async function testGroq() {
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'test' }]
      })
    });
    
    if (!response.ok) {
      const errText = await response.text();
      console.error("API Error Response:", errText);
    } else {
      const data = await response.json();
      console.log("Success:", data.choices[0].message.content);
    }
  } catch (err) {
    console.error("Network Error:", err);
  }
}

testGroq();
