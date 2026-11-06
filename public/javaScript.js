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

    playerDeck.forEach(card => {
        let cardNameToMinor = card.name.toLowerCase();
        cardNameParts = cardNameToMinor.split(" ");

        cardName = cardNameParts.join("-");

        cardName = cardName.replaceAll(".","");

        finalCardName = cardName + ".png";

        let newImage = document.createElement("img");

        let newCardDiv = document.createElement("div");
        newCardDiv.classList.add("deck-card");

        newImage.src = "imagens/cartas/" + finalCardName;

        newCardDiv.appendChild(newImage);
        deck.appendChild(newCardDiv);
    });

}

window.addEventListener('DOMContentLoaded',() => loadData());