// test-gpt4.js
require('dotenv').config();
const https = require('https');

async function testGPT4() {
    console.log('🔍 TEST AVEC DÉPLOIEMENT gpt4');
    console.log('═══════════════════════════════');
    
    const endpoint = 'https://chatbotintelligent-openai.openai.azure.com/';
    const apiKey = process.env.AZURE_OPENAI_KEY;
    const deployment = 'feriel';  // ⚠️ Nouveau nom

    console.log('📋 Configuration:');
    console.log(`   Endpoint: ${endpoint}`);
    console.log(`   Déploiement: ${deployment}`);
    console.log(`   Clé: ${apiKey ? '✅ Présente' : '❌ Manquante'}`);
    console.log('');

    const url = `${endpoint}openai/deployments/${deployment}/chat/completions?api-version=2024-10-21`;
    
    const data = JSON.stringify({
        messages: [
            { role: 'system', content: 'Tu es un assistant utile.' },
            { role: 'user', content: 'Dis "Bonjour" en une phrase.' }
        ],
        max_tokens: 50,
        temperature: 0.7
    });

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'api-key': apiKey,
            'Content-Length': Buffer.byteLength(data)
        }
    };

    console.log('📨 Envoi de la requête...');
    console.log('');

    const req = https.request(url, options, (res) => {
        let responseData = '';

        res.on('data', (chunk) => {
            responseData += chunk;
        });

        res.on('end', () => {
            if (res.statusCode === 200) {
                try {
                    const json = JSON.parse(responseData);
                    console.log('✅ SUCCÈS !');
                    console.log(`📝 Réponse: ${json.choices[0].message.content}`);
                    console.log(`📊 Tokens utilisés: ${json.usage.total_tokens}`);
                    console.log('');
                    console.log('🎉 LE DÉPLOIEMENT "gpt4" FONCTIONNE !');
                    console.log('');
                    console.log('🚀 Vous pouvez maintenant lancer votre bot :');
                    console.log('   node index.js');
                } catch (e) {
                    console.error('❌ Erreur de parsing:', e.message);
                }
            } else {
                console.log(`❌ ÉCHEC: Status ${res.statusCode}`);
                try {
                    const json = JSON.parse(responseData);
                    console.log(`   Message: ${json.error?.message || responseData}`);
                } catch (e) {
                    console.log(`   Réponse: ${responseData}`);
                }
                console.log('');
                console.log('⚠️ Si le déploiement a été créé il y a moins de 2 minutes, attendez.');
            }
        });
    });

    req.on('error', (error) => {
        console.error('❌ Erreur de requête:', error.message);
    });

    req.write(data);
    req.end();
}

testGPT4();