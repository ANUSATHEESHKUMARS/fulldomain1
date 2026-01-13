
//READ FILE USING STREAM : READABLE STREAM

// const fs = require('fs')
// const read = fs.createReadStream('input.txt', 'utf-8')
// read.on('data',chunck =>{
//     console.log('chuch',chunck)
// })

//WRITABLE STREAM


// const fs = require('fs')
// const write = fs.createWriteStream('input.txt')
// write.write('heloo shannee')
// write.end()


//DUPLEX STREAM : CAN READ AND WRITE SIMULTAINESLY

//TRANSFORM STREAMS : SPECIAL STRAM THAT MODIFIES THE DATA WHILE PASSSING THROUGH

// const fs = require('fs')

// fs.createReadStream('input.txt')
// .pipe(fs.createWriteStream('output.txt'))
// console.log('process id : ' ,process.cwd)