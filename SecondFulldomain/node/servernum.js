const express = require('express')
const app = express()

app.get('/user' , (req ,res) =>{
    let {res} = req.query

})


app.listen(3000, ()=>{
    console.log('server is runnning')
})