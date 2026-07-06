if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}
const { AzureOpenAI } = require('openai');

const client = new AzureOpenAI({
    endpoint: process.env.AZURE_OPENAI_ENDPOINT,
    apiKey: process.env.AZURE_OPENAI_KEY,
    apiVersion: '2024-02-15-preview',
    deployment: process.env.AZURE_OPENAI_DEPLOYMENT
});

async function getAIResponse(messages) {
    const response = await client.chat.completions.create({
        messages,
        max_tokens: 300,
        temperature: 0.7
    });

    return response.choices[0].message.content;
}

module.exports = { getAIResponse };