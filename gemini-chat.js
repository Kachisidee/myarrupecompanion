
// netlify/functions/gemini-chat.js
const fetch = require("node-fetch");

exports.handler = async (event, context) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const { messages } = JSON.parse(event.body);

    // Gemini expects only user text, so we’ll join all messages
    const userText = messages.map(m => m.content).join("\n");

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: userText }] }],
      }),
    });

    const data = await response.json();
    return {
      statusCode: 200,
      body: JSON.stringify({ response: data.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(data) }),
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
