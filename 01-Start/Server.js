const express = require('express')
const app = express()
app.get("/home", (req,res)=>{
    res.send("me server huuuuuu")

})

app.listen(3000,()=>{
    console.log('server is running on port no 3000');
    
})

