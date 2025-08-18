
// netlify/functions/openai-chat.js
const fetch = require("node-fetch");

exports.handler = async (event, context) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    const { messages } = JSON.parse(event.body); // accept messages from frontend

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
      }),
    });

    const data = await response.json();
    return {
      statusCode: 200,
      body: JSON.stringify({ response: data.choices[0].message.content }),
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
