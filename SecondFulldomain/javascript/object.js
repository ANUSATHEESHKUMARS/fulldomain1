//* 1: CREATE DEEP COPY OF AN OBJECT
// let obj = {
//     name : 'anu',
//     age : 29,
//     place : {
//         city : 'trivandrum',
//         pincode : 695017
//     }
// }


// let result = JSON.parse(JSON.stringify(obj))
// console.log(result)

//* 2: LENGTH OF AN OBJECT
// let obj = {
//     name : 'anu',
//     age : 29,
//     place : {
//         city : 'trivandrum',
//         pincode : 695017
//     }
// }

// const res = Object.entries(obj)
// console.log(res.length)

//NESTED ALSO WE NEED TO GET

// let obj = {
//   name: "anu",
//   age: 29,
//   place: {
//     city: "trivandrum",
//     pincode: 695017,
//   }
// };



// function findLength(obj){
//     let count = 0
//     for(let char in obj){
//         count ++
//         if(typeof obj[char] == 'object' && !Array.isArray(obj[char])){
//             count += findLength(obj[char])
//         }
//     }
//     return count
// }
// console.log(findLength(obj))

//* 3: ([[1],[2,3]]->[1,2,3])




//1️⃣ Get all hobbies (flatten fully) from all students
// Expected Output:

// 1 : // ["cricket","football","guitar","drums","badminton","sketching","painting","digital","chess","violin"]

// let result = []
// for(let char of data){
//   for(let num of char.scores.hobbies){
//   for(let char of num.list){
//       result.push(char)
//   }
//   }
// }
// console.log(result)



// 2️⃣ Find the total number of “pending” tasks across all projects
// Output: 3

const data = [
  {
    id: 1,
    name: "Aarav",
    scores: {
      math: 90,
      science: 85,
      hobbies: [
        { type: "sports", list: ["cricket", "football"] },
        { type: "music", list: ["guitar", "drums"] }
      ]
    },
    projects: [
      {
        title: "AI Bot",
        tasks: [
          { tname: "data-cleaning", status: "done" },
          { tname: "model-training", status: "pending" }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Diya",
    scores: {
      math: 78,
      science: 92,
      hobbies: [
        { type: "sports", list: ["badminton"] },
        { type: "art", list: ["sketching", "painting", "digital"] }
      ]
    },
    projects: [
      {
        title: "Ecommerce API",
        tasks: [
          { tname: "auth-module", status: "done" },
          { tname: "cart-module", status: "done" },
          { tname: "payment-module", status: "pending" }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Manu",
    scores: {
      math: 88,
      science: 80,
      hobbies: [
        { type: "sports", list: ["chess"] },
        { type: "music", list: ["violin"] }
      ]
    },
    projects: []
  }
];

// let maxname = ''
// let max = 0
// for(let char of data){
// let count = 0
//     for(let num of char.scores.hobbies){
//         count += num.list.length
//     }
//     if(count > max){
//         max = count
//         maxname = char.name
//     }
// }
// console.log(maxname)



//     let count = 0
// for(let char of data){
//     for(let num of char.projects){
//         for(let n of num.tasks){
//             if(n.status == "pending"){
//                 count ++
//             }
//         }
//     }
// }
// console.log(count)

// 3️⃣ Find the student who has maximum hobbies
// Output expected: "Diya"

// let max = 0
// let count = 0
// let student = false
// for(let char of data){
//     for(let num of char.scores.hobbies){
//         for(let n of num.list){
//             cosn
//         }
//     }
    
// }
// console.log(student)


// 4️⃣ Find all students who know “sports”
// Output: ["Aarav","Diya","Manu"]

// let res  = []
// for(let char of data){
//     for(let num of char.scores.hobbies){
//         if(num.type == 'sports'){
//             res.push(char.name)
//         }
//     }
// }
// console.log(res)



// let res = []
// for(let char of data){
// let count = 0
//     for(let num of char.projects){
//         for(let n of num.tasks){
//             if(n.status == 'done' ){
//               count ++
//             }
//         }
//     }
//     res.push({name : char.name , done : count})
// }
// console.log(res)

// 6️⃣ Find all unique hobby types
// Output:

// ["sports", "music", "art"]

// let seen = new Set()
// for(let char of data){
//     for(let num of char.scores.hobbies){
//         seen.add(num.type)
//     }
// }
// console.log([...seen])

// 7️⃣ Build a list of all project titles
// Output:

// ["AI Bot", "Ecommerce API"]

// let res = []
// for(let char of data){
//   for(let num of char.projects){
//       res.push(num.title)
//   }
// }
// console.log(res)

// let result = []
// let count = 0
// for(let char of data){
//     for(let num of char.projects){
//       count += num.tasks.length
//       }
//     result.push({name : char.name, done : count})
// }
// console.log(result)
