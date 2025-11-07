function sum(num) {
    if (typeof num !== "number" || num % 1 !== 0) {
        return "This is not a number";
    }


    let total = 0;
    for (let i = 0; i <= num; i++) {
        total += i;
    }

    return total;
}


console.log(sum(10));    
console.log(sum(4.5)); 
console.log(sum(5));  


function factorial(number) {
    let result = 1; 
    for (let i = number; i > 0; i--) {
        result *= i; 
    }
    console.log(result); 
}


factorial(8); 

function funkymaths(...args) { 
    if (args.length == 2){return args [1]- args[0]}
    else if (args.length ==3){return args[0] + args[1] + args[2]}
    else if ( args.length ==4){let num1 = args[0] +args[1];let num2 =args[2]+args [3];

    return (num1/num2).toFixed(2)}
    else{return "this function only allows 2,3, or 4"}
}
    console.log(funkymaths(2,6,3));
    console.log(funkymaths(1,2,3));
    console.log(funkymaths(8,2,3,5));

const array =[1,2,33,45,6,44]
let new_array =[]
for (let num=0 ; num<array.length;num++){ 
    if (array[num] % 2 !== 0){new_array.push(array[num])}

}
console.log(new_array)

let me ={firstname:"Deon",
     lastname: "Hawes",
     age: 20,
     favoritecolour:"Blue",
     dreamcar:"bmw m4"
}
me.favoritefood = "Burger"

delete me.age;

for(key in me){console.log(key + " : " + me[key])}


