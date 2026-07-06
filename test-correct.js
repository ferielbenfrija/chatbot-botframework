require('dotenv').config();
const { AzureOpenAI } = require('openai');

async function testCorrect() {
    console.log('🔍 TEST AVEC LA BONNE CONFIGURATION');
    console.log('═══════════════════════════════════════');
    
    // Configuration correcte pour Azure OpenAI
    const endpoint = 'https://chatbotintelligent-openai.openai.azure.com/';
    const apiKey = process.env.AZURE_OPENAI_KEY;
    const deployment = 'gpt-4o-mini';

    console.log('📋 Configuration:');
    console.log(`   Endpoint: ${endpoint}`);
    console.log(`   Déploiement: "${deployment}"`);
    console.log(`   Clé: ${apiKey ? '✅ Présente (' + apiKey.length + ' caractères)' : '❌ Manquante'}`);
    console.log('');

    try {
        console.log('📡 Tentative de connexion...');
        
        // Méthode 1: Avec AzureOpenAI
        const client = new AzureOpenAI({
            endpoint: endpoint,
            apiKey: apiKey,
            apiVersion: '2024-10-21',
            deployment: deployment
        });

        console.log('📨 Envoi d\'un message test...');
        const response = await client.chat.completions.create({
            messages: [
                { role: 'system', content: 'Tu es un assistant utile.' },
                { role: 'user', content: 'Dis "Bonjour" en une phrase.' }
            ],
            model: deployment,
            max_tokens: 50
        });

        console.log('✅ SUCCÈS !');
        console.log(`📝 Réponse: ${response.choices[0].message.content}`);
        console.log(`📊 Tokens utilisés: ${response.usage.total_tokens}`);
        console.log('');
        console.log('🎉 VOTRE AZURE OPENAI FONCTIONNE !');
        console.log('   Vous pouvez maintenant utiliser votre bot.');
        
    } catch (error) {
        console.error('❌ ÉCHEC:', error.message);
        console.error(`   Code: ${error.code || 'N/A'}`);
        console.error(`   Status: ${error.status || 'N/A'}`);
        console.log('');
        
        if (error.code === 'DeploymentNotFound') {
            console.log('🔧 SOLUTION: Le déploiement n\'existe pas ou le nom est incorrect.');
            console.log('   1. Allez dans Azure AI Studio');
            console.log('   2. Vérifiez le nom EXACT du déploiement');
            console.log('   3. Recréez le déploiement avec un nom simple comme "gpt4"');
            console.log('   4. Puis testez avec ce nouveau nom');
        } else if (error.code === '401' || error.status === 401) {
            console.log('🔧 SOLUTION: Clé API invalide.');
            console.log('   1. Allez dans le portail Azure');
            console.log('   2. Ressource Azure OpenAI → Keys and Endpoint');
            console.log('   3. Copiez KEY 1 ou KEY 2');
            console.log('   4. Mettez à jour votre .env');
        }
    }
}

testCorrect();