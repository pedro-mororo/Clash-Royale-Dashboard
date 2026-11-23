var playerName = document.getElementById("player-name");
var trophies = document.getElementById("trophies");
var winRate = document.getElementById("win-rate");
var wins = document.getElementById("wins");
var threeCrowns = document.getElementById("three-crowns");
var deck = document.getElementById("deck");
const trophiesGraphic = document.getElementById("trophies-over-time-graphic");

let trophiesChart = null;

function getTodaysDate() {
    let today = new Date().toLocaleDateString('pt-BR');

    return today;
}

function saveTodaysTrophies(playerTag, trophies) {

    let todaysTrophies = JSON.parse(localStorage.getItem('trophies_history_' + playerTag)) || {};

    var today = getTodaysDate();

    var historyKey = playerTag;

    todaysTrophies[today] = trophies;

    localStorage.setItem('trophies_history_' + historyKey, JSON.stringify(todaysTrophies));
}

function makeTrophiesChart(playerTag) {
    var data = JSON.parse(localStorage.getItem('trophies_history_' + playerTag)) || {};

    let dates = Object.keys(data);
    let trophies = Object.values(data);

    if (trophiesChart !== null) {
        trophiesChart.destroy();
    }

    trophiesChart = new Chart(trophiesGraphic, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [{
                label: 'Evolução de Troféus',
                data: trophies,
                borderColor: 'rgb(7, 226, 255)',
                borderWidth: 3,
                pointBackgroundColor: 'white'
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: false,

                    ticks: {
                        stepSize: 100,
                        color: "white",
                        font: { size: 12 }
                    }
                },
                x: {
                    ticks: {
                        color: "white",
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

async function loadData(tag = "") {
    try {
        const url = tag ? `/api/player?tag=${encodeURIComponent(tag.toUpperCase())}` : '/api/player';

        const response = await fetch(url);

        if (!response.ok) return "Deu ruim aqui no fetch do javaScript.js";

        const player = await response.json();

        playerName.textContent = player.name;

        saveTodaysTrophies(player.tag, player.trophies);

        trophies.textContent = player.trophies;

        wins.textContent = player.wins;

        const totalMatches = player.wins + player.losses;

        winRate.textContent = `${((player.wins / totalMatches) * 100).toFixed(2)}%`;

        DeckImages(player.currentDeck);

        makeTrophiesChart(player.tag);

        console.log(player);

        loadClanStats();
    }
    catch (error) {
        console.log("Deu erro na requisição do javaScript.js: ", error);
    }
}

async function loadNewPlayer() {
    const input = document.getElementById('tagInput');
    const playerTag = input.value.trim();

    if (!playerTag) {
        alert("Digite uma tag válida!");
        return;
    }

    await loadData(playerTag);
    input.value = "";
}

function DeckImages(playerDeck) {
    deck.innerHTML = "";

    playerDeck.forEach((card, index) => {
        let cardNameToMinor = card.name.toLowerCase();
        let cardNameParts = cardNameToMinor.split(" ");
        let cardName = cardNameParts.join("-").replaceAll(".", "");

        let sufixo = "";
        
        if (index === 0) {
            sufixo = "-ev1"; 
        } else if (index === 1) {
            sufixo = "-hero"; 
        } else if (index === 2) {
            sufixo = "-ev1";
        }

        let finalCardName = cardName + sufixo + ".png";

        console.log(finalCardName);

        let newImage = document.createElement("img");
        let newCardDiv = document.createElement("div");
        newCardDiv.classList.add("deck-card");

        newImage.src = "imagens/cartas/" + finalCardName;

        newImage.onerror = () => {
            if (index === 0) {
                newImage.src = "imagens/cartas/" + cardName + ".png";
            }
            else if (index === 1) {
                newImage.src = "imagens/cartas/" + cardName + ".png";
            }
            else if (index === 2) {
                if (newImage.src.includes("-ev1")) {
                    newImage.src = "imagens/cartas/" + cardName + "-hero.png";
                } 
                else if (newImage.src.includes("-hero")) {
                    newImage.src = "imagens/cartas/" + cardName + ".png";
                }
            }
            else {
                newImage.onerror = null;
                newImage.src = "imagens/cartas/fallback-carta.png";
            }
        };

        newCardDiv.appendChild(newImage);
        deck.appendChild(newCardDiv);
    });
}

// Vistoria do Clã

const cardClan = document.getElementById('card-clan');


async function loadClanStats(){
    try{
        const url = '/api/clan';

        const response = await fetch(url);

        if (!response.ok) return "Deu ruim aqui no fetch do javaScript.js";

        const clan = await response.json();

        const clanMembers = clan.memberList.sort((a, b) => b.trophies - a.trophies)

        loadClanMembers(clanMembers);

        console.log(clan.memberList.sort((a, b) => b.trophies - a.trophies));
    }
    catch(error){
        console.log("Deu erro na requisição do javaScript.js: ", error);
    }
}

function loadClanMembers(clanMembers){
    cardClan.innerHTML = "";

    clanMembers.forEach(member => {
        let newMemberCard = document.createElement("div");
        let newMemberName = document.createElement("div");
        let newMemberRole = document.createElement("div");

        newMemberCard.classList.add("clan-member");
        newMemberName.classList.add("container");
        newMemberRole.classList.add("container");

        newMemberName.textContent = member.name;
        newMemberRole.textContent = member.role;

        saveTodaysTrophies(member.tag, member.trophies)

        newMemberCard.style.cursor = "pointer";

        newMemberCard.addEventListener('click', async () => {
            console.log(`Carregando dados do membro: ${member.name} (${member.tag})`);
            
            await loadData(member.tag);
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        newMemberCard.appendChild(newMemberName);
        newMemberCard.appendChild(newMemberRole);
        cardClan.appendChild(newMemberCard);

    });
}

window.addEventListener('DOMContentLoaded', () => loadData());