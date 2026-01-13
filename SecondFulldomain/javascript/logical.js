  // * 1: FIND THE SUM OF N NUMBERS USING LOOP
//NORMAL WAY

// let n = 5
// let sum = 0;
// for(let i = 0 ; i <= n ; i++){
// sum += i
// }
// console.log(sum)


//BY USING A FORMULA
// let n = 5;
// let res = n * (n + 1)/2
// console.log(res)


//BY USING RECURSION

// function findsum(n){
//     if(n == 1)return 1
//     return n + findsum(n - 1)
// }
// console.log(findsum(5))


//MODIFY ARROW FUNCTION TO FIND SUM OF N NUMBERS

// let sum = 0;
// const result = (n) => n * (n + 1) /2
// console.log(result(5))


//BY USING ARROW FUNCTION WITH LOOPS

// const result = (n) =>{
//     let sum = 0;
//     for(let i = 0 ; i <= n ; i++){
//         sum += i
//     }
//     return sum
// }
// console.log(result(5))

// * 2: SUM OF NUMBERS USING HOFs
//USING REDUCE
// let arr = [1 ,2 ,3 ,4 ,5 ,6,7, 8, 9, 10];
// let result = arr.reduce((acc, ret)=>acc + ret,0)
// console.log(result)

//USING FOREACH
// let arr = [1 ,2 ,3 ,4 ,5 ,6,7, 8, 9, 10];
// let sum  = 0
// arr.forEach((n)=>{
//     sum += n
// })
// console.log(sum)

//USING MAP
// let arr = [1 ,2 ,3 ,4 ,5 ,6,7, 8, 9, 10];
// let sum = 0;
// arr.map((n)=>{
//     sum +=n 
// })
// console.log(sum)

// let str = 'javascript';
// let vowels = 'aeiou';
// let res = ''
// for(let i = 0; i < str.length ; i++){
//     if(!vowels.includes(str[i])){
//       res += str[i]
//     }
// }
// console.log(res)


//WRITE A FUNCITON TO REVERSE A STRING USING STACK

// function reversestring(str){
//     let stack = []
//     let result = '';
    
//     for(let char of str){
//         if(char !== ''){
//             stack.push(char)
//         }else{
//             while(stack.length > 0){
//                 result += stack.pop()
//             }
//             result += " "; 
//         }
//     }
//     while(stack.length > 0){
//         result += stack.pop()
//     }
//     return result
// }
// let str = 'hello world'
// console.log(reversestring(str))





//REVERSE STRING USING STACK

// function reversestring(str){
//     let stack = [];
//     let result = "";
//     for(let char of str){
//         stack.push(char)
//     }
//     while(stack.length > 0){
//         result += stack.pop()
//     }
//     return result
// }
// console.log(reversestring('hello world'))





// prefix  
// const arr = [1, 2, 3, 4, 5];

// // // // [1, 3, 6, 10, 15]

// let result = []
// let sum = 0;
// for(let i = 0; i < arr.length ; i ++){
//     sum += arr[i]
    
//  result.push(sum)
// }
// console.log(result)

//FLATTEN A NESTED ARRAY

// const array = [1, 2, 3, [4, 5], [6, 7, 8, [9, 10, 11]]];

// function flattenarray(array){
//     let sum = 0;
    
//     for(let char of array){
//         if(Array.isArray(char)){
//             sum += flattenarray(char)
//         }else{
//             sum += char
//         }
//     }
//     return sum
// }
// console.log(flattenarray(array))


//FLATTEN ARRAY USING RECURSION

// const array = [1, 2, 3, [4, 5], [6, 7, 8, [9, 10, 11]]];

// function flattenarray(array){
//     let result = []
//     for(let char of array){
//         if(Array.isArray(char)){
//             result.push(...flattenarray(char)) 
//         }else{
//             result.push(char)
//         }
//     }
//     return result
// }

// console.log(flattenarray(array))





// return the total price of the product user ordered 
// example : if we pass the   productSum(orderItems,2) based on the id = 2
// return the total amount of purchase user done 


// const orderItems = [
//   {
//     id: 1,
//     user: 'Rahul',
//     items: [
//       { name: 'Laptop', qty: 1, price: 50000 },
//       { name: 'Mouse', qty: 1, price: 700 },
//     ],
//   },
//   {
//     id: 2,
//     user: 'Vijay',
//     items: [
//       { name: 'Phone', qty: 1, price: 20000 },
//       { name: 'Case', qty: 2, price: 200 },
//     ],
//   },
//   {
//     id: 3,
//     user: 'Meera',
//     items: [
//       { name: 'Tablet', qty: 1, price: 15000 },
//       { name: 'Cover', qty: 1, price: 500 },
//     ],
//   },
//   {
//     id: 4,
//     user: 'Anita',
//     items: [
//       { name: 'Headphones', qty: 1, price: 3000 },
//       { name: 'Charger', qty: 1, price: 800 },
//     ],
//   },
//   { id: 5, user: 'Karan', items: null },
// ];


// function findid(orderItems, id){
//     let total = 0;
//     for(let char of orderItems){
//         if(char.id == id){
//             for(let num of char.items){
//                 total += num.price * num.qty 
//             }
//         }
//     }
//     return total

// }
// console.log(findid(orderItems, 1))



// let obj1 = {
//     name : 'anu',
//     age : 30,
//     sayHi : function(place){
//         console.log(`hi from and ${this.name}, ${place}`)
//     }
// }

// let obj2 = {
//     name : 'adharsh'
// }

// obj1.sayHi.apply(obj2, ['kolalm'])






