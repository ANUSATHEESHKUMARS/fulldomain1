//LINER SEARCH 

// let arr  = [2 ,5 ,6 ,8, 9,10 ]

// function linearsearch(arr , target){
//     for(let i = 0 ; i < arr.length ; i++){
//     if(arr[i] == target){
//         return i
//     }
//     }
//     return -1
// }
// console.log(linearsearch(arr , 10))


// BINARY SEARCH

// let arr = [2 , 4 , 5 , 6 ,8 ,9]

// function binarysearch(arr ,target){
//     let left = 0 , right = arr.length -1
//     while(left <= right){
//         const mid = Math.floor((left + right) /2)
//         if(target == arr[mid]){
//             return mid
//         }else if(target < arr[mid]){
//             right = mid -1
//         }else {
//             left = mid + 1
//         }
//     }
//     return -1
// }
// console.log(binarysearch(arr , 9))


//BINARY SEARCH USING RECURSION

// function binarysearch(arr ,target , left = 0, right = arr.length -1){
//   if(left > right){
//       return -1
//   }
//       const mid = Math.floor((left + right) /2)
//       if(target == arr[mid]){
//           return mid
//       }else if(target < arr[mid]){
//           return binarysearch(arr ,target , left , mid -1)
//       }else {
//           return binarysearch(arr ,target , mid +1 , right)
      
//   }
// }
// console.log(binarysearch(arr , 9))






