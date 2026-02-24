const numbers = [1 , 2, 3, 4, 5 , 6, 7 , 8 ,9 ,10];

for(let i in numbers){
    console.log(numbers[i]);
    
}



//forEach

//forEach khác với for ở: KHÔNG cần biết trước số lần lặp
//KHÔNG thể sử dụng được các từ khóa: CONTINUE ; BREAK ; RETURN
//Chức năng của nó CHỈ dùng để duyệt thôi
numbers.forEach((value , index , arr) => {
    console.log(value , index , arr);

});




//Bài toán lọc ra phần tử chẵn và trả về mảng mới có các phần tử chẵn đó

let newNumbers = [];
for(let i = 0; i< numbers.length ; i++){
    if(numbers[i] % 2 ===0){
        newNumbers.push(numbers[i]);
    }
}
console.log("newNumber: ", newNumbers);


//filter(); LỌC PHẦN TỬ
//+ Sử đụng dể duyệt qua các phàn tử của mảng
//+ Kqua trả về của  nó sẽ trả về một mảng mới có các phần tử thỏa mãn điều kiện

// const resultFilter = numbers.filter((element , index , arr) => {
//     element % 2 === 0;
// });

const resultFilter = numbers.filter((element) => element % 2 === 0);
console.log("filter - thuần về logic và return: ",resultFilter);
//------------------------------------------------------



//BÀI Toán: TÌm kiếm ptu trong mảng xem có phần tử nào  = 5 ? Nếu có sẽ trả 
//về ptu đầu tiên tìm thấy , nếu không sẽ trả về null
for(let i = 0; i< numbers.length; i++){
    if(numbers[i] === 5){
        console.log(numbers[i] , i);
        break;
    }
}



//find() : Duyệt  qua các phần tử của mảng, trả về phần tử đầu tiên được tìm thấy 
//Nếu KHÔNG tìm thấy sẽ trả  về giả trị là UNDEFINED

const resultFind = numbers.find((element) => element === 5);
console.log("Find:",resultFind);
//-----------------------------------------------------



//BÀi toán: Tiến hành tạo 1 mảng mới từ mảng numbers , có các giá trị được 
//format sau: ["Vị trí 1" , "Vị trí 2" , ...];


let formatNumber = [];
for (let i = 0; i < numbers.length; i++) {
    formatNumber.push("Vị trí"+ " " +numbers[i]);
}

console.log(formatNumber);



//map(): Sử dụng để duyệt qua các phần tử của mảng
//Trả về 1 mảng mới có số lượng phần tử bằng với số lượng phần tử của mảng cũ
// (Nhưng đã được định dạng, tinh chỉnh)

let mapNumber = numbers.map((element) => `Vị trí ${element}`);
console.log("Map: ",mapNumber);




//----------------------EVERY - SOME--------------------
const scores = [8 , 6, 9, 10 , 5];
//BÀi toán: Kiểm tra xem lớp CNTT7 có học tốt không?
//Với đkien: chỉ cần 1 bạn dưới 5 điểm => lớp Học chưa tốt
//Neu tman => tra ve TRUE ngc FALSE
const checkResult = () => {
    let flag = true;
    for(let i in scores){
        if(scores[i] < 5){
            flag = false;
        }
    }
    return flag;
}

console.log(checkResult());


//every() : Duyệt qua các ptu mảng
//=> trả về TRUE => các ptu đèu thỏa mãn
//=> trả về FALSE => khi 1 đkien 1 sai


//some() : Duyệt qua các ptu mảng
//=> trả về TRUE => khi chỉ cần 1 dkien THỎA MÃN
//=> trả về FALSE => khi ALL các DKIEN bị SAI
const resuleScore = scores.every((scores) => scores >= 5 );
console.log(resuleScore);
//-----------------------------------------------



//BÀI TOÁN : Tính tổng các phần tử trong mảng numbers
let total = 0;
for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];  
}
console.log("Tổng: ", total);


//REDUCE(): Duyệt qua các phần tử của mảng, trả về 1 giá trị DUY NHẤT 
let resultReduce = numbers.reduce((previosValue , curentValue) => {
    return previosValue + curentValue;
}, 0);

console.log("resultReduce: ", resultReduce);

