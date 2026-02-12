// SKOLE OPPGAVER TIL ARRAY

// Opprett en array og skriv en funksjon som henter det første elementet i arrayen
function getFirstElement(arr) {
    return arr.length ? arr[0] : undefined;
}

let myArray = [10, 20, 30];
console.log("Første element:", getFirstElement(myArray));


// Opprett en array og skriv en funksjon som henter det siste elementet i arrayen
function getLastElement(arr) {
    return arr.length ? arr[arr.length - 1] : undefined;
}

console.log("Siste element:", getLastElement(myArray));


// Opprett en array med tall og skriv en funksjon som beregner summen av tallene
function sumArray(arr) {
    let sum = 0;
    for (let number of arr) {
        sum += number;
    }
    return sum;
}

let numbers = [1, 2, 3, 4, 5];
console.log("Summen av tallene:", sumArray(numbers));


// Finn indeksen til "fugl" i arrayen
let animals = ["katt", "hund", "fugl", "fisk"];

function findBirdIndex(arr) {
    return arr.indexOf("fugl");
}

console.log("Indeks til 'fugl':", findBirdIndex(animals));


// Finn den siste indeksen til tallet 2
let numbers2 = [2, 5, 8, 2, 4, 2, 9];

function lastIndexOfTwo(arr) {
    return arr.lastIndexOf(2);
}

console.log("Siste indeks til 2:", lastIndexOfTwo(numbers2));


// Legg til "druer" og fjern første element
let fruits = ["eple", "banan", "appelsin"];

function modifyFruits(arr) {
    arr.push("druer");
    arr.shift();
    return arr;
}

console.log("Endret frukt-array:", modifyFruits(fruits));


// Sorter tall i arrayen
let numbers3 = [12, 5, 8, 1, 19, 3];

function sortNumbers(arr) {
    return [...arr].sort((a, b) => a - b);
}

console.log("Sorterte tall:", sortNumbers(numbers3));


// Beregn summen av hver indeksverdi fra to arrays
let list1 = [1, 2, 3, 4, 5];
let list2 = [0, 1, 2, 3, 4];

function sumIndices(arr1, arr2) {
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        result.push(arr1[i] + arr2[i]);
    }
    return result;
}

console.log("Sum av indeksverdier:", sumIndices(list1, list2));

//EKSTRAOPPGAVER

// Finn partall og oddetall i array
let numbers4 = [1, 2, 3, 4, 5, 6];

function evenOdd(arr) {
    let evens = [];
    let odds = [];

    for (let num of arr) {
        if (num % 2 === 0) {
            evens.push(num);
        } else {
            odds.push(num);
        }
    }

    return { evens, odds };
}

let result = evenOdd(numbers4);
console.log("Partall:", result.evens);
console.log("Oddetall:", result.odds);


// Finn største tall i array
function maxNumber(arr) {
    return Math.max(...arr);
}

console.log("Største tall:", maxNumber([3, 9, 1, 7]));


// Finn nest største tall i array
function secondMax(arr) {
    let unique = [...new Set(arr)];
    unique.sort((a, b) => b - a);
    return unique[1];
}

console.log("Nest største tall:", secondMax([3, 9, 1, 7]));


// Finn både minste og største tall i array
function minMax(arr) {
    return {
        min: Math.min(...arr),
        max: Math.max(...arr)
    };
}

console.log("Min og maks:", minMax([3, 9, 1, 7]));


// Sorter array i stigende rekkefølge
let arr5 = [20, 3, 44, 1];
arr5.sort((a, b) => a - b);

console.log("Array sortert stigende:", arr5);