require('dotenv').config();
const { AzureOpenAI } = require('openai');

async function testOpenAI() {
    console.log('🔍 TEST AZURE OPENAI - VERSION AVEC ENDPOINT CORRECT');
    console.log('═══════════════════════════════════════════════════════');
    
    // Essayez différents formats d'endpoint
    const endpoints = [
        process.env.AZURE_OPENAI_ENDPOINT,
        process.env.AZURE_OPENAI_ENDPOINT.replace('.openai.azure.com/', '.cognitiveservices.azure.com/'),
        `https://${process.env.AZURE_OPENAI_ENDPOINT.split('.')[0].replace('https://', '')}.cognitiveservices.azure.com/`
    ];

    const deploymentName = process.env.AZURE_OPENAI_DEPLOYMENT;
    const apiKey = process.env.AZURE_OPENAI_KEY;

    console.log('📋 Configuration:');
    console.log(`   Déploiement: ${deploymentName}`);
    console.log(`   Clé: ${apiKey ? '✅ Présente' : '❌ Manquante'}`);
    console.log('');

    let success = false;

    for (const endpoint of endpoints) {
        console.log(`📡 Test avec endpoint: ${endpoint}`);
        
        try {
            const client = new AzureOpenAI({
                endpoint: endpoint,
                apiKey: apiKey,
                apiVersion: '2024-10-21',
                deployment: deploymentName
            });

            const response = await client.chat.completions.create({
                messages: [
                    { role: 'system', content: 'Tu es un assistant utile.' },
                    { role: 'user', content: 'Dis "Bonjour" en une phrase.' }
                ],
                model: deploymentName,
                max_tokens: 30
            });

            console.log(`✅ SUCCÈS avec endpoint: ${endpoint}`);
            console.log(`📝 Réponse: ${response.choices[0].message.content}`);
            console.log('');
            console.log('🎉 ENDPOINT QUI FONCTIONNE:', endpoint);
            console.log(`   Mettez à jour votre .env avec cet endpoint`);
            success = true;
            break;

        } catch (error) {
            console.log(`❌ ÉCHEC: ${error.code || error.status} - ${error.message}`);
        }
        console.log('');
    }

    if (!success) {
        console.log('❌ Aucun endpoint ne fonctionne.');
        console.log('');
        console.log('🔧 SOLUTION 2: Recréer le déploiement');
        console.log('   1. Dans Azure AI Studio → Deployments');
        console.log('   2. Supprimez le déploiement "gpt-4o-mini"');
        console.log('   3. Créez un nouveau déploiement avec le nom "gpt-4o-mini"');
        console.log('   4. Assurez-vous que le statut est "Succeeded"');
        console.log('   5. Attendez 2-3 minutes');
        console.log('   6. Réessayez ce script');
    }
}

testOpenAI();