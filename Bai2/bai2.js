const playersName = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];

let newArr = playersName.map((element) => {
    return element.toUpperCase();
});

console.log(newArr);
