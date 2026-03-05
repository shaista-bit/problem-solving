//......................logic building...................



//............Q-1 print num from 1 to N

//...I(my)
for (let index = 0; index < 10; index++) {
    // console.log(index);
}

// ...II(my)
//use prompt
// let num = parseInt(prompt('Enter the number'))
// let index = 0;
// while (index <= num) {
//     console.log(index)
//     index++
// }

// ...III(my)
//user will anter the number in input  and click on a button than 0 to given number will print one by one in console window
let input = document.querySelector('input')
let btn = document.querySelector('button')
// console.log(btn);

let Number = ''
btn.addEventListener('click', (e) => {
    Number = input.value
    e.target = Number
    let index = 0;
    while (index <= Number) {
        console.log(index)
        index++
    }
})


//Q-2............Print num from N to 1 without changing the loop condition of above  Question ( Note:don't use reverse index-- method )

//...I(perfect answer)
for (let index = 0; index <= 10; index++) {
    // console.log(10-index);
}

//...II(my)
let arr = []
for (let index = 0; index <= 10; index++) {
    arr.push(index)
}
let x = arr.reverse(arr)
// console.log(x);

//...II


// for (let index = 0; index <= 10; index++) {
//     if (index % 2 == 0) {

//         // console.log(index);
//     }
// }


// Q-3............sum of first natural numbers

//...II(my)
//this way is time saking if the number is much bigger

let i = 0
for (let index = 0; index <= 5; index++) {
    i += index
}
// console.log(i);
// console.timeEnd(i);

//...I(my)
//use math formullah n(n+1)/2 to save time ( it will take wery short time duration)and get optimized solution
//...Note:
// J.S bohat bry numbers k sath addition / subtraction nhe kr pata ha (wrong ans bhe dy dyta ha... is leyy agr bry num k sath work krna ha to bigInt ko use kerna aana chaheyy ...for this use n after every big num
// EX:10000000n...ibhe bhe ye enough time ly ga but correct answer dy ga)  
// Always use * for multiplication in n*(n+1)/2 in coding, instead of n(n+1)/2.
// because computer(j.s) get confused because of operators 
// So in j.s    n(n+1)    looks like you're calling function  n. (because of syntax) 
let sum = 5 * (5 + 1) / 2
console.log(sum);//15


// Q-4............calculate factorial of first natural numbers ,EX: 1*2*3*4*5,

//..I
// sub numbers k bad n lekhna ho ga (it is how to handle bigInt)
let ii = 1n  //don't start factorial from '0' (output wrong aay ga q k num at the end 0  ho jayy ga ...Math rule is 0*num = 0)
for (let index = 1n; index <= 5n; index++) {//user sy choty num he len because it is time saking
    ii *= index
}
console.log(ii);//120n
