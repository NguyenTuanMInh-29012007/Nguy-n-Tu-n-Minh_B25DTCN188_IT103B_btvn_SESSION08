//HOF

// Higher Order Function

//Return a function as a result

const sum = (firstNumber , secondNumber) => {
    return firstNumber + secondNumber;
};

const result = sum(10 , 20);

console.log("sum = ",result);


//---------------------HOF----------------------------
function greet(name) {
    return `Hello ${name}`;
}

console.log(greet("Nguyễn Văn A"));

function processUserInput(callback){
    //callback <=> greet
    const name = "RE";
    console.log(callback(name));
    //Dong 19 tuong duong voi doan code sau: greet(name)
}

processUserInput(greet);

//-------------------XEM LAI-----------------------------


//2.Mot ham tra ve mot ham khac
function multiplyBy(x) {
    //x = 2;
    //y = 5;
    return function(y){
        return x*y;
    };
}

const double = multiplyBy(2); //truyen cho x = 2;
//double <=>  return function(y){
    //            return x*y;
    //        };
console.log("double: ",double(5));


