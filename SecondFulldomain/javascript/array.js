//* 1: NON REPEATING ELEMENTS IN AN ARRAY

// let arr = [1 ,3 ,5, 6, 7,3 , 4 ,4 , 4 ,2, 78];

// let freq = {}
// for(let i = 0 ; i < arr.length ; i++){
//  freq[arr[i]] = (freq[arr[i]] || 0) + 1

// }
// for(let char in freq){
//     if(freq[char] == 1){
//         console.log(char)
//     }
// }

//*2 : USING REDUCE FIND SECOND LARGEST EVEN NUMBER

// let arr = [1 ,3 ,5, 6, 7,3 , 4 ,4 , 4 ,2, 78];

// let result = arr.reduce((acc, curr)=>{
//     if(curr % 2 == 0){
//         if(curr > acc.max){
//             acc.secmax = acc.max
//             acc.max = curr
//         }else if(curr < acc.max && curr > acc.secmax){
//             acc.secmax = curr
//         }
//     }
//     return acc
// },{max : -Infinity, secmax : -Infinity})

// console.log(result)



//*3 : ([[1],[2,3]]->[1,2,3])

//USING METHODE
// let arr = [[1] , [2 ,3]]

// console.log(arr.flat())

//WITHOUT METHODE USE RECURSION FOR THIS

// let arr = [[1] , [2 ,3]]

// function flattenarray(arr){
//     let result = []
//     for(let char of arr){
//         if(Array.isArray(char)){
//             result = result.concat(flattenarray(char))
//         }else{
//             result.push(char)
//         }
//     }
//     return result
// }
// console.log(flattenarray(arr))


//*4 : REMOVE MULTIPLES OF 3 FROM ARRAY
//USING FILTER
// let arr = [1 ,3 , 4 ,6 , 7, 9 ,20 ,3];

// let result = arr.filter(n =>n % 3 !== 0)
// console.log(result)

//USING FOR LOOP

// let arr = [1 ,3 , 4 ,6 , 7, 9 ,20 ,3];

// for(let i = 0 ; i < arr.length ; i++){
//     if(arr[i] % 3 !== 0){
//         console.log(arr[i])
//     }
// }

// * 5: LARGEST ELEMENT FROM ARRAY

// let arr = [1 ,3 , 4 ,6 , 7, 9 ,20 ,3];

// let max = -Infinity

// for(let i = 0 ; i <= arr.length ; i++){
//     if(arr[i] > max){
//         max = arr[i]
//     }
// }
// console.log(max)


// * 6 : SUM OF +VE NUMBERS IN MIXED ARRAY-REDUCE

// let arr = [3 ,4 ,2 ,6 ,-3 , -4];

// let red = arr.reduce((acc , curr)=>{
//     if(curr > 0){
//        return acc + curr
//     }else{
//         return acc
//     }
// },0)
// console.log(red)

//* 7:  REMOVE NTH INDEX FROM ARRAY

//  let arr = [1 ,3 , 4 ,6 , 7, 9 ,20 ,3];

// function removeIndex(arr , index){
//     for(let i = index; i < arr.length ; i++){
//         arr[i] = arr[i +1]
//     }
//     arr.length--
//     return arr
// }
// console.log(removeIndex(arr , 4))


//REMOVE A VALUE
//  let arr = [1 ,3 , 4 ,6 , 7, 9 ,20 ,3];

//  let value = 6
//  for(let i =0; i < arr.length ; i++){
//     if(arr[i] == value){
//         for(let j = i ; j < arr.length-1 ; j++){
//             arr[j] = arr[j +1]
//         }
//         arr.length--
//         i--
//     }

//  }
//  console.log(arr)

// let arr = [33 ,4 ,3 , 3]
// arr[10] = 30
// console.log(arr)