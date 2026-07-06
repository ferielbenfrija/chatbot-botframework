require('dotenv').config();
const { AzureOpenAI } = require('openai');

async function testOpenAI() {
    console.log('🔍 TEST DE CONNEXION AZURE OPENAI');
    console.log('════════════════════════════════════');
    
    // Afficher la configuration
    console.log('📋 Configuration:');
    console.log(`   Endpoint: ${process.env.AZURE_OPENAI_ENDPOINT}`);
    console.log(`   Deployment: "${process.env.AZURE_OPENAI_DEPLOYMENT}"`);
    console.log(`   Key: ${process.env.AZURE_OPENAI_KEY ? '✅ Présente (' + process.env.AZURE_OPENAI_KEY.length + ' caractères)' : '❌ Manquante'}`);
    console.log('');

    // Test avec différentes versions d'API
    const versions = [
        '2024-10-21',
        '2024-08-01-preview',
        '2024-06-01',
        '2024-05-01-preview',
        '2024-04-01-preview',
        '2024-03-01-preview',
        '2024-02-15-preview'
    ];

    let success = false;

    for (const version of versions) {
        try {
            console.log(`📡 Test avec API version: ${version}`);
            
            const client = new AzureOpenAI({
                endpoint: process.env.AZURE_OPENAI_ENDPOINT,
                apiKey: process.env.AZURE_OPENAI_KEY,
                apiVersion: version,
                deployment: process.env.AZURE_OPENAI_DEPLOYMENT
            });

            const response = await client.chat.completions.create({
                messages: [
                    { role: 'system', content: 'Tu es un assistant utile.' },
                    { role: 'user', content: 'Dis "Bonjour" en une phrase.' }
                ],
                model: process.env.AZURE_OPENAI_DEPLOYMENT,
                max_tokens: 30
            });

            console.log(`✅ SUCCÈS avec ${version} !`);
            console.log(`📝 Réponse: ${response.choices[0].message.content}`);
            console.log(`📊 Tokens: ${response.usage.total_tokens}`);
            console.log('');
            console.log('🎉 VERSION QUI FONCTIONNE:', version);
            console.log(`   Mettez à jour votre openaiService.js avec apiVersion: '${version}'`);
            success = true;
            break;

        } catch (error) {
            console.log(`❌ ÉCHEC avec ${version}: ${error.code || error.status} - ${error.message}`);
        }
    }

    if (!success) {
        console.log('');
        console.log('❌ Aucune version d\'API ne fonctionne.');
        console.log('');
        console.log('🔧 SOLUTIONS POSSIBLES:');
        console.log('   1. Vérifiez que vous avez copié la BONNE clé (KEY 1 ou KEY 2)');
        console.log('   2. Vérifiez que l\'endpoint est correct: https://chatbotintelligent-openai.openai.azure.com/');
        console.log('   3. Dans Azure AI Studio, vérifiez que le déploiement est ACTIF (status: Succeeded)');
        console.log('   4. Essayez de recréer le déploiement avec un nom simple comme "gpt4"');
        console.log('   5. Vérifiez votre QUOTA dans Azure AI Studio → Quotas');
    }
}

testOpenAI();