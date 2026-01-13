//PATH PARAM

// const express = require('express')
// const app = express()

// app.get('/user/:id', (req , res)=>{
//     let id = req.params.id
//     res.send(`user id is : ${id}`)
// })

// app.listen(3000,()=>{
//     console.log('server is running')
// })

//HOW TO VALIDATE PATH PARAM

// const express = require('express')
// const app = express()

// function validate(req ,res , next){
//     const { id }  = req.params
//     if(!id){
//         return res.status(400).send('enter valid number')
//     }
//     if(isNaN(id)){
//          return res.status(400).send('enter valid number')
//     }
//     const num = Number(id)
//     if(num <= 0){
//          return res.status(400).send('enter valid number')
//     }
//     req.id = num
//     next()
// }
// app.get('/user/:id',validate ,(req ,res)=>{
//     res.json({
//         message : 'this is valid id',
//         id : req.id,
//         valid : 'all cleare'
//     })
// })

//  app.listen(4000 , ()=>{
//     console.log('server is running')
// })

//PROBLEM

//Both start and end must be numbers

// Both must be positive

// start must be less than end

// Return a JSON array containing all numbers from start → end

// const express = require('express')
// const app = express()

// function validate(req , res , next){
//  const {start , end} = req.params
//     const num1 = Number(start)
//     const num2 = Number(end)
//     if(isNaN(num1) || isNaN(num2)){
//         res.status(400).send('enter valid number')
//     }
//     if(num1 >= num2){
//         res.status(400).send('enter valid number')
//     }
//     if(num1 <= 0 || num2 <= 0){
//         res.status(400).send('enter positive numbers')
//     }

//     req.num1 = num1
//     req.num2 = num2
//     next()
// }
// app.get('/user/:start/:end', validate , (req , res)=>{
//     let result = []
//     for(let i = req.num1 ; i <= req.num2 ; i++){
//         result.push(i)
//     }
//     res.send({
//         message : 'everything fine',
//         result : result
//     })
// })
// app.listen(3000 ,()=>{
//     console.log('server is running')
// })

