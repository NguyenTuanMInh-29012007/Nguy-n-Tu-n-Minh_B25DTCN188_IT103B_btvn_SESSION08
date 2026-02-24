const players = [
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 30 - 10",
    "Neymar - Forward - 18 - 20",
    "De Bruyne - Midfielder - 8 - 25",
    "Kante - Midfielder - 2 - 5",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1",
];

function reportTopPerformers(minPerformance , players) {
        let total = 0;    

    for(let i of players){
        let arr = i.split(" - ");

        let name = arr[0];
        let goal = arr[2];
        let creation = arr[3];

        let performence = +goal + +creation;


        if(performence >= minPerformance){
            console.log(`${name}: ${performence}`);
            total = total + performence;
        }
    }
    
    console.log("Tổng hiệu suất: " + total);
    return total;

}

console.log(reportTopPerformers( 30 , players));


