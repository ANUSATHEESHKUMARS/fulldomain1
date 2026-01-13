// let arr = [3 ,7 ,9 ,84 ,1  ,71 ,2]

//SELECTION SORT

// function selectionsort(arr){
//     for(let i = 0;i < arr.length ; i++){
//         let minIndex = i
//         for(let j = i+1 ; j < arr.length ; j++){
//             if(arr[j] < arr[minIndex]){
//                 minIndex = j
//             }
//         }
//         if(minIndex !== i){
//             let temp = arr[i]
//             arr[i] = arr[minIndex]
//             arr[minIndex] = temp
//         } 
//     }
//     return arr
// }

// console.log(selectionsort(arr))

//QUICK SORT

// function quicksort(arr){
//     if(arr.length < 2){
//         return arr
//     }
//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []
    
//     for(let i = 0 ; i < arr.length-1 ; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quicksort(left),pivot,...quicksort(right)]
// }

// console.log(quicksort(arr))

//REVERSE A STRING USING MERGE SORT

// let str = 'hello world'
// function mergesort(str){
//     if(str.length < 2){
//         return str
//     }
//     let mid = Math.floor(str.length/2)
//     let left = str.slice(0 , mid)
//     let right = str.slice(mid)
//     return mergesort(right) + mergesort(left)
// }
// console.log(mergesort(str))


//MERGE SORT

// function mergesort(arr){
//     if(arr.length < 2){
//         return arr
//     }
//     const mid = Math.floor(arr.length /2)
//     const left = arr.slice(0 , mid)
//     const right = arr.slice(mid)
//     return merge(mergesort(left) , mergesort(right))
// }
// function merge(left , right){
//     let sorted = []
//     while(left.length && right.length){
//         if(left[0] <= right[0]){
//             sorted.push(left.shift())
//         }else{
//             sorted.push(right.shift())
//         }
//     }
//     return [...sorted, ... left, ...right]
// }
// console.log(mergesort(arr))


//BUBBLE SORT

// function bubblesort(arr){
//     for(let i = 0 ; i < arr.length ; i++){
//         for(let j = 0;j < arr.length ; j++){
//             if(arr[j + 1] < arr[j]){
//                 [arr[j+1] , arr[j]] = [arr[j] , arr[j+1]]
//             }
//         }
//     }
//     return arr
// }
// console.log(bubblesort(arr))

//INSERTION SORT

// function insertionsort(arr){
//     for(let i = 0 ; i < arr.length ; i++){
//         let insertion = arr[i]
//         let j = i -1
//         while(j >= 0 && arr[j] > insertion){
//             arr[j+1] = arr[j]
//             j = j -1
//         }
//         arr[j+1] = insertion
//     }
//     return arr
// }
// console.log(insertionsort(arr))

//MERGE TWO ALREDY SORTED ARRAY

// let arr1 = [1 , 3 ,5] , arr2 = [2 , 4 , 6]
// let result = []
// let i = 0 , j = 0;
// while(i < arr1.length && j < arr2.length){
//     if(arr1[i] < arr2[j]){
//         result.push(arr1[i])
//         i++
//     }else{
//         result.push(arr2[j])
//         j++
//     }
// }
// while(i < arr1.length){
//     result.push(arr1[i])
//     i++
// }
// while(j < arr2.length){
//     result.push(arr2[j])
//     j++
// }
// console.log(result)