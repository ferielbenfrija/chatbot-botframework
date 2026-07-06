require('dotenv').config();
const { AzureOpenAI } = require('openai');

async function diagnostic() {
    console.log('🔍 DIAGNOSTIC AZURE OPENAI');
    console.log('═════════════════════════════');
    console.log('📋 Configuration:');
    console.log(`   Endpoint: ${process.env.AZURE_OPENAI_ENDPOINT}`);
    console.log(`   Deployment: ${process.env.AZURE_OPENAI_DEPLOYMENT}`);
    console.log(`   Key: ${process.env.AZURE_OPENAI_KEY ? '✅ Présente (longueur: ' + process.env.AZURE_OPENAI_KEY.length + ' caractères)' : '❌ Manquante'}`);
    console.log('');

    try {
        const client = new AzureOpenAI({
            endpoint: process.env.AZURE_OPENAI_ENDPOINT,
            apiKey: process.env.AZURE_OPENAI_KEY,
            apiVersion: '2024-10-21',
            deployment: process.env.AZURE_OPENAI_DEPLOYMENT
        });

        console.log('📨 Envoi d\'un message test...');
        const response = await client.chat.completions.create({
            messages: [
                { role: 'system', content: 'Tu es un assistant utile.' },
                { role: 'user', content: 'Dis "Bonjour" en une phrase.' }
            ],
            model: process.env.AZURE_OPENAI_DEPLOYMENT,
            max_tokens: 30
        });

        console.log('✅ SUCCÈS !');
        console.log(`📝 Réponse: ${response.choices[0].message.content}`);
        
    } catch (error) {
        console.error('❌ ÉCHEC');
        console.error(`   Code: ${error.code || 'N/A'}`);
        console.error(`   Message: ${error.message}`);
        
        if (error.code === 'DeploymentNotFound') {
            console.error('⚠️ Vérifiez que le nom du déploiement est exactement: gpt-4o-mini');
        }
        if (error.status === 401) {
            console.error('⚠️ Clé API invalide. Vérifiez que vous avez copié KEY 1 ou KEY 2');
        }
    }
}

diagnostic();