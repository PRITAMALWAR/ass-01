


const express = require('express')

const app = express()


app.get('/', (req,res) => {

    res.send("hello")
})


app.post('/transation', (res,res) => {
    
})


let PORT = 7373
app.listen(PORT,() => {
    console.log(`server is start PORT ${PORT}`)
})