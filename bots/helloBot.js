const { ActivityHandler } = require('botbuilder');
const { getAIResponse } = require('../services/openaiService');
const {
    saveConversation,
    loadConversation
} = require('../storage/blobStorage');

class HelloBot extends ActivityHandler {
    constructor() {
        super();

        this.onMessage(async (context, next) => {
            try {
                const userId = context.activity.from.id;
                const userMessage = context.activity.text;

                let history = await loadConversation(userId);

                history.push({
                    role: "user",
                    content: userMessage
                });

                const messages = [
                    {
                        role: "system",
                        content: "Tu es un assistant utile et professionnel."
                    },
                    ...history
                ];

                const aiResponse = await getAIResponse(messages);

                history.push({
                    role: "assistant",
                    content: aiResponse
                });

                await saveConversation(userId, history);

                await context.sendActivity(aiResponse);

            } catch (error) {
                console.error(error);

                await context.sendActivity(
                    "Erreur lors de la communication avec Azure OpenAI."
                );
            }

            await next();
        });

        this.onMembersAdded(async (context, next) => {
            const membersAdded = context.activity.membersAdded;

            for (let i = 0; i < membersAdded.length; i++) {
                if (membersAdded[i].id !== context.activity.recipient.id) {
                    await context.sendActivity(
                        "Bonjour ! Je suis connecté à Azure OpenAI."
                    );
                }
            }

            await next();
        });
    }
}

module.exports.HelloBot = HelloBot;