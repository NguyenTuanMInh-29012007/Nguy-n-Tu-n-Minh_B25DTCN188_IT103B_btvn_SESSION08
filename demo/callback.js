
//------------------CALLBACK--------------:La mot ham duoc truyen vao ham khac lam tham so va duoc goi lai sau do
function sayHello(name) {
    console.log("Hello " + name);
    
}

function processUserInput(callback){
    //callback <=> greet
    const name = "RE";
    callback(name);
    //Dong 19 tuong duong voi doan code sau: greet(name)
}

processUserInput(sayHello);