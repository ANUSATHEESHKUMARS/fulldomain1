process.on("message" , (msg)=>{
    let sum = 0;
    for(let i = 0; i <= msg.number ; i++){
        sum += i
    }
    process.send({result : sum})
})