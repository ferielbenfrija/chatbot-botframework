console.log("=== VERSION 2 ===");

const restify = require('restify');
const { BotFrameworkAdapter } = require('botbuilder');
const { HelloBot } = require('./bots/helloBot');

const server = restify.createServer();

const port = process.env.PORT || 3978;

server.listen(port, () => {
    console.log(`Bot started on port ${port}`);
});

const adapter = new BotFrameworkAdapter({
    appId: process.env.MicrosoftAppId,
    appPassword: process.env.MicrosoftAppPassword,
    channelAuthTenant: process.env.MicrosoftAppTenantId
});

const bot = new HelloBot();

server.post('/api/messages', async (req, res) => {
    await adapter.processActivity(req, res, async (context) => {
        await bot.run(context);
    });
});