const players = [
    "Messi - Forward - 25",
    "Ronaldo - Forward - 30",
    "Neymar - Forward - 18",
    "De Bruyne - Midfielder - 8",
    "Kante - Midfielder - 2",
    "Van Dijk - Defender - 5",
    "Alisson - Goalkeeper - 0",
];

function getReversedNames(players) {
    let playersName = players.map(function(players){
        let arr = players.split(" - ");
        let name = arr[0];

        return name;
    });
    return playersName.reverse();
}

console.log(getReversedNames(players));
