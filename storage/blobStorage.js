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
const { BlobServiceClient } = require('@azure/storage-blob');

const blobServiceClient = BlobServiceClient.fromConnectionString(
    process.env.AZURE_STORAGE_CONNECTION_STRING
);

const containerClient = blobServiceClient.getContainerClient(
    process.env.AZURE_STORAGE_CONTAINER
);

async function saveConversation(userId, messages) {
    const blobName = `${userId}.json`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    const data = JSON.stringify(messages, null, 2);

    await blockBlobClient.upload(data, Buffer.byteLength(data), {
        blobHTTPHeaders: { blobContentType: 'application/json' }
    });
}

async function loadConversation(userId) {
    const blobName = `${userId}.json`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    const exists = await blockBlobClient.exists();

    if (!exists) {
        return [];
    }

    const downloadResponse = await blockBlobClient.download();
    const downloaded = await streamToString(downloadResponse.readableStreamBody);

    return JSON.parse(downloaded);
}

function streamToString(readableStream) {
    return new Promise((resolve, reject) => {
        const chunks = [];

        readableStream.on('data', (data) => {
            chunks.push(data.toString());
        });

        readableStream.on('end', () => {
            resolve(chunks.join(''));
        });

        readableStream.on('error', reject);
    });
}

module.exports = {
    saveConversation,
    loadConversation
};