const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper",
];

function filterPlayersByPosition(position , players) {
    return players.filter(function(players){
        let arr = players.split(" - ");
        let playerPosition = arr[1];
        return playerPosition === position;
    });
}

console.log(filterPlayersByPosition("Forward", players));

console.log(filterPlayersByPosition("Midfielder",players));

