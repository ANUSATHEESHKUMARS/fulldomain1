//REMOVE DUPLICATES IN ARRAY USING RECURSION

// function removeduplicates(arr , i = 0 , seen = new Set()){
//     if(i === arr.length){
//         return []
//     }
//     let current = arr[i]
//     let rest = removeduplicates(arr , i + 1 , seen)
    
//     if(seen.has(current)){
//         return rest
//     }else{
//         seen.add(current)
//         return [current , ... rest]
//     }
    
// }
// let arr = [3 , 3 ,6  ,3 ,76 ,3 ,7]
// console.log(removeduplicates(arr))

//REMOVE DUPLICATES USING RECURSION IN STRING

// function removedup(str , seen = new Set()){
//     if(str.length == ''){
//         return ""
//     }
//     let first = str[0]
//     let rest = removedup(str.slice(1) , seen)
//     if(seen.has(first)){
//         return rest
//     }else{
//         seen.add(first)
//     }
//     return first + rest
// }

// let str = 'hello world'
// console.log(removedup(str))


