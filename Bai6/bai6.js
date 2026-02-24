const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37",
];

//em khong biet lam aj ! em xin phep tach moi y ra thanh tung ham khac nhau lam theo tung y trong bai

//Loc cac cau thu co ban thang >= minGoals
const filterGoals = (players , minGoals) => {
    return players.filter((element) => {
        const chil = element.split(" - ");
        const chilElement = chil[2];
        return chilElement >= minGoals;
    })
    .map((element) => {
        const chil = element.split(" - ");
        return chil[0];
    })
}

console.log("Tên các cầu thủ có tên lớn hơn MinGoals:",filterGoals(players, 10));


const reportByPosition = (players) => {
    let groups = {};

    players.forEach((element) => {
        const parts = element.split(" - ");
        const name = parts[0];
        const position = parts[1];
        const goal = Number(parts[2]);
        const kientao = Number(parts[3]);
        const soTran = Number(parts[4]);

        if (!groups[position]) {
            groups[position] = {
                players: [],
                totalGoals: 0,
                totalKienTao: 0,
                totalSoTran: 0
            };
        }


        groups[position].players.push(name);


        groups[position].totalGoals += goal;
        groups[position].totalKienTao += kientao;
        groups[position].totalSoTran += soTran;

        
    });


    for (let position in groups) {

        const Hieusuat = ((groups[position].totalGoals + groups[position].totalKienTao) / groups[position].totalSoTran).toFixed(2);

        console.log(position);
        console.log("- " + groups[position].players.length + " cầu thủ");

        groups[position].players.forEach(name => {
            console.log("$ " + name);
        });

        console.log("- Tổng bàn thắng: " + groups[position].totalGoals);
        console.log("- Tổng kiến tạo: " + groups[position].totalKienTao);
        console.log("- Tổng số trận: " + groups[position].totalSoTran);
        console.log("- Trung bình hiệu suất/trận: " + Hieusuat);
        
        console.log("");
    }
};

reportByPosition(players);

