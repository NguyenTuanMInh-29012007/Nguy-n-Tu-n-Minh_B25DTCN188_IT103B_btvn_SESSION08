const squads = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];


//CN1
const viewListSquad = (squads) => {
    const newSquads = squads.map((element) => {
        //Destructuring
        // const [name, goals, position] = element;

        // console.log("name - goals - position: ", name, goals, position);
        

        console.log("name: ", element[0]);
        console.log("goals: ", element[1]);
        console.log("position: ", element[2]);
        return `${element[0]} (${element[1]}): ${element[2]} bàn thắng`;
    });
    
    return newSquads;
}
console.log("Danh sach cau thu: ",viewListSquad(squads));


//CN2: Tìm kiếm cầu thủ (Sử dụng find)
const findPlayer = (squads , name) => {
    const resultSearch = squads.find((element) => {
        const playerName = element[0];

        if(playerName.toUpperCase() === name.toUpperCase()){
            return `${element[0]} (${element[1]}): ${element[2]} bàn thắng`;
        }
    });
    return resultSearch;
};

if(findPlayer(squads , "nguyen van a")){
    console.log("Ket qua tim kiem: ", findPlayer(squads , "nguyen van a"));
    
}else{
    console.log("Khong tim thay cau thu nay!");
    
}


//CN3: Lọc cầu thủ theo vị trí (Sử dụng filter)
const filterPosition = (squads , position) => {

        if(position !== "FW" && position !== "MF" && position !== "DF" && position !== "GK"){
            console.log("Vi tri khong hop le!");
            return;
        }else{
            squads.filter((element) => { 
                const positionName = element[2];
                return positionName.toUpperCase() === position.toUpperCase();
            })            
        }
   
};

console.log(filterPosition(squads , "FW"));



//CN4: Thống kê tổng bàn thắng (Sử dụng reduce)

const totalGoals = (squads) => {
    return squads.reduce((previousValue, curentValue) =>{
        const goalPlayer = curentValue[1]
        return previousValue + goalPlayer;
        
    },0);
}

console.log("Tong so ban thang cua doi: ",totalGoals(squads));


//CN5: Kiểm tra hiệu suất (Sử dụng some và every)
const checkPlayer = (squads) =>{
    squads.some((element) => {
        const goalOfPlayer = element[1];

        return goalOfPlayer === 0;
    }) 
}

checkPlayer(squads);