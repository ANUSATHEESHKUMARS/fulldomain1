//CREATE A SIMPLE SERVER USING HTTP

const http  = require('http')
// const server = http.createServer((req , res)=>{
//     res.write('hello world hello')
//     res.end()
// })
// server.listen(3000 , ()=>{
//     console.log('server is running succesfully')
// })

//ROUTING IN HTTP
// http.createServer((req , res)=>{
//     if(req.method == 'GET' &&  req.url == '/'){
//         res.writeHead(200,{'Content-Type' : 'text/plain'})
//         res.end('this is the home page')

//     }else if(req.url == '/about' && req.method == 'GET'){
//         res.writeHead(200,{'Content-Type' : 'type.plain'})
//         res.end('wellcome to about page')
//     }
// })
// .listen(3000,()=>{
//     console.log(`server is running at port : http://localhost:3000`)
// })

//FILE CREATAION IN NODE JS

// const fs = require('fs')
// let result = 'njn oru karyam paranjekam'
// fs.writeFile('node/output.txt' , result , (err)=>{
//     if(err)throw err
//     console.log('file created succefully')
// })

//FILE READING IN NODE JS

// const fs = require('fs')
// fs.readFile('node/output.txt' , 'utf8',(err,data)=>{
//     if(err) throw err
//     console.log('file readed succesfully',data)
// })


//FILE APPENDING IN NODE JS

// const fs = require('fs')
// let add = 'hello'
// fs.appendFile('node/output.txt' , add , (err)=>{
//     if(err)throw err 
//     console.log('file append succefully')
// })


//CREATE A COPY OF A FILE

// const fs = require('fs')
// fs.copyFile('node/output.txt' , 'node/input.txt',(err)=>{
//     if(err)throw err
//     console.log('succeful')
// })

//RENAME A FILE USING FS MODULE

// const fs = require('fs')
// fs.rename('node/output.txt','node/outcome.txt',(err)=>{
//     if(err)throw err
//     console.log('succefully done')
// })

//APPEND FILE EACH LINE

// const fs = require('fs')
// fs.appendFile('node/input.txt' , ' \n hello' , (err)=>{
//     if(err) throw err
//     console.log('successful')    
// })               


    //CREATE A MIDDLEWARE AND READ THE DATA FROM THE BROWSER
    
// const fs = require('fs')
// const express = require('express')
// const app = express()


// app.use('/',(req ,res)=>{
//   fs.readFile('node/input.txt' , 'utf-8' , (err,data)=>{        
//             res.send(data)
//         })
// })
// app.listen(3000, ()=>{
//     console.log('server is running :http://localhost:3000')
// })
