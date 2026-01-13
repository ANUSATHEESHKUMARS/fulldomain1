// const express = require("express");
// const app = express();

// app.get("/user", (req, res) => {
//   const user = [
//     { name: "anu", age: 20 },
//     { name: "Adharsh", age: 25 },
//     { name: "dhanush", age: 23 },
//   ];

//   const {age}  = req.query
//   if(!age){
//     return res.json({
//         message : 'return all user',
//         result : user
//     })
//   }

//   const num = Number(age)
//   if(num <= 0 || isNaN(num)){
//      return res.json({
//         message : 'enter valid number',
//        error : 'nothing'
//     })
//   }

//   const filtered = user.filter(u => u.age == num)
// if(filtered.length == 0){
//      return res.json({
//         message : `no use found this age ${num}`,
        
//     })
// }
// res.json({
//     message : `you enter the user age is ${num}`,
//     result : filtered
// })
// });


// app.listen(5000, () => {
//   console.log("server is running");
// });

//USING QUERY PARAM TO FIND THE SUM OF THE 2 NUMBERS

// const express = require('express')
// const app = express()

// app.get('/user', (req , res)=>{
//     const {num1 , num2} = req.query
//     res.send(`the sum is  : ${Number(num1) + Number(num2)}`)
// })
// app.listen(4000, ()=>{
//     console.log('server is running')
// })