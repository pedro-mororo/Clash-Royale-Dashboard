//import {encodeURIComponent} from 'querystring';
import express from 'express';

const app = express();

const port = 7777;

const PROXY_URL = 'https://proxy.royaleapi.dev/v1';
const API_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6Ijc0ZjBkYzEwLWExMDItNDhiNS1iYTc3LTcyZjRjNjFhMDRjNSIsImlhdCI6MTc5MzM3MDEzMCwic3ViIjoiZGV2ZWxvcGVyLzM3ZjNjNGY3LTIxMWMtNGQyMS1hZDYwLTRmOTliN2E5MDAwZSIsInNjb3BlcyI6WyJyb3lhbGUiXSwibGltaXRzIjpbeyJ0aWVyIjoiZGV2ZWxvcGVyL3NpbHZlciIsInR5cGUiOiJ0aHJvdHRsaW5nIn0seyJjaWRycyI6WyI0NS43OS4yMTguNzkiXSwidHlwZSI6ImNsaWVudCJ9XX0.CWFpNS5OYW8kL-COKCHYw4j60Nyq4jBBjWpqP2BtLZF5scD5O95QKDd6kQ1JqK0KIhFRJrpER_BgQIS2MgWZhg';
const PLAYER_TAG = '#2QY2GRVCR';
const CLAN_TAG = '#LQYQCRU0';

async function getPlayerStats(tag){
    const cleanTag = tag.trim().startsWith('#') ? tag.trim() : `#${tag.trim()}`;
    const formattedPlayerTag = encodeURIComponent(cleanTag);
    const url = `${PROXY_URL}/players/${formattedPlayerTag}`;

    try{
        const response = await fetch(url, {
            method:"GET",
            headers: {
                'Authorization': `Bearer ${API_TOKEN}`,
                'Accept': 'application/json'
            }
        })

        if (!response.ok) {
            throw new Error(`Erro na API: Status ${response.status}`);
        }

        const dados = await response.json();
        return dados;
    }
    catch(error){
        console.error("Deu ruim:", error.message);
    }
}

async function getClanStats(){
    const cleanTag = CLAN_TAG.trim().startsWith('#') ? CLAN_TAG.trim() : `#${CLAN_TAG.trim()}`;
    const formattedClanTag = encodeURIComponent(CLAN_TAG);
    const url = `${PROXY_URL}/clans/${formattedClanTag}`;

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                'Authorization': `Bearer ${API_TOKEN}`,
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Erro na API do Clã: Status ${response.status}`);
        }

        const dados = await response.json();
        return dados;
    }
    catch (error) {
        console.error("Erro ao buscar clã:", error.message);
        return null;
    }

}

async function LoadStats(){
    const player = await getPlayerStats(PLAYER_TAG);

    if(!player) return;

    console.clear();
    console.log('=========================================');
    console.log(`       DASHBOARD CLASH ROYALE            `);
    console.log('=========================================');
    console.log(`Jogador:      ${player.name}`);
    console.log(`Nível do Rei: ${player.expLevel}`);
    console.log(`Clã:          ${player.clan?.name || 'Sem Clã'}`);
    console.log('-----------------------------------------');
    console.log(`   Troféus Atuais: ${player.trophies}`);
    console.log(`   Recorde de Troféus: ${player.bestTrophies}`);
    console.log('-----------------------------------------');
    console.log('   ESTATÍSTICAS DE BATALHA:');
    console.log(`   Vitórias:     ${player.wins}`);
    console.log(`   Derrotas:     ${player.losses}`);
    console.log(`   3 Coroas:     ${player.threeCrownWins}`);
    console.log('=========================================');
    console.log('   SEU DECK ATUAL DE BATALHA:');
    
    player.currentDeck.forEach(carta => {
        console.log(` - ${carta.name} (Nível ${carta.level + (15 - carta.maxLevel)})`);
    });
    console.log('=========================================');
}
LoadStats();

app.get('/api/player', async (request, response) => {
    const playerTag = request.query.tag || PLAYER_TAG;
    const data = await getPlayerStats(playerTag);
    
    if (!data) return response.status(500).json({ erro: 'Não foi possível buscar os dados' });

    response.json(data);
})

app.get('/api/clan', async (request, response) => {
    const data = await getClanStats();
    
    if (!data) return response.status(500).json({ erro: 'Não foi possível buscar os dados do clã' });

    response.json(data);
});

app.use(express.static('public'));

app.listen(port, ()=>{
    console.log("Iniciando...");
})