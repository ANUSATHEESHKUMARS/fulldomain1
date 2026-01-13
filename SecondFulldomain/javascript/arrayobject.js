// let str = 'hello world'
// function reverse(str){
//     if(str.length == ''){
//         return ''
//     }
//     return reverse(str.slice(1))+ str[0]
// }
// console.log(reverse(str))


// let str = 'malayalam';
// function palendrome(str){
//     for(let i = 0 ; i < str.length/2 ; i ++){
//         if(str[i] !== str[str.length -1 -i]){
//             return false
//         }
//     }
//     return true
// }
// console.log(palendrome(str))


// function findprime(num){
//     if(num <= 1)return false
//     for(let i = 2 ; i <= Math.sqrt(num) ; i++){
//         if(num % i == 0)return false
//     }
//     return true
// }
// console.log(findprime(6))



// let i = 1;
// let sum = 0
// while(i <= 10){
//   sum += i
//     i++
// }
//   console.log(sum)




// let arr = [4 ,6 ,3 , [5 ,7 ,7],[3 ,3]]
// function findsum(arr){
//     let sum = 0
//     for(let char of arr){
//         if(Array.isArray(char)){
//             sum += findsum(char)
//         }else if(char % 2 == 0){
//             sum += char
//         }
//     }
//     return sum
// }
// console.log(findsum(arr))



// let arr = [ 1, [2, [3, 4], 5], 6]

// function findnum(arr){
//     let count= 0;
//     for(let char of arr){
//         if(Array.isArray(char)){
//             count += findnum(char)
//         }else{
//             count ++
//         }
//     }
//     return count
// }

// console.log(findnum(arr))






// let obj = { a:"hi", b:{ c:"hello", d:{ e:7 } }, f:"yo" }





// function extract(obj){
//     let result  =[]
//     for(let key in obj){
//         let value = obj[key]
//         if(typeof value == 'string'){
//             result.push(value)
//         }else if(typeof value == 'object' && value !== null){
//             result.push(...extract(value))
//         }
//     }
//     return result
// }
// console.log(extract(obj))

// function isPalindrome(str){
//     if(str.length <= 1)return true
//     if(str[0] !== str[str.length -1]){
//         return false
//     }
//     return isPalindrome(str.slice(1 , -1))
// }
// console.log(isPalindrome('edd'))















