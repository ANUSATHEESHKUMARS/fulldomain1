// const express = require('express')
// const app = express()

// app.use((req ,res , next)=>{
//     if(req.method == 'GET'){
//         res.end('this is not allowed')
//     }else{
//         next()
//     }
// })

// app.get('/',(req ,res)=>{
//     res.end('htisis the the requiest')
// })

// app.listen(3000 , ()=>{
//     console.log('server is running')
// })




//CREATE A ERROR HANDLING MIDDLEWARE

// const express = require('express')
// const app = express()

// app.get('/error' , (req ,res,next)=>{
//     next(new Error('something went wrong'))
// })

// app.use((err , req , res , next )=>{
//     console.log('eror caught' , err.message)
//     res.status(500).json({
//         message : 'failed',
//         succes : false,
//         error : err.message
//     })
// })
// app.listen(3000, ()=>{
//     console.log('server is running')
// })

//CREATE A ROUTER LEVEL MIDDLEWARE

// const express = require('express')
// const app = express()

// const router = express.Router()

// router.use((req ,res, next)=>{
//     console.log('this is the router level middlevare')
//     next()
// })
// router.get('/home',(req ,res)=>{
//     res.send('wellcome to home page')
// })
// app.use('/api', router)
// app.listen(4000, ()=>{
//     console.log('server is running')
// })

