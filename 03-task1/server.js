const express = require('express')
const app = express()

const data = [
    {
        name : "raju",
        password : 123456,
        role: 'frontend devloper'
    },
     {
        name : "rani",
        password : 12345678,
        role: 'java devloper'
    },
     {
        name : "dipika",
        password : 123456789,
        role: 'backend devloper'
    }
]

const greet = 'good evening'

app.get('/data',(req,res)=>{// this is controller
    res.send(data)

})


app.get('/greet',(req,res)=>{
    res.send(greet) 
})
app.post('name',(req,res)=>{
    let name = req.body
    res.send(name)

})

app.listen(3000,()=>{
    console.log('server is running in port no. 3000');
    
})