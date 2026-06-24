const express = require("express");
const app = express();

let arr = [];
app.use(express.json())

app.post("/getdata", (req, res) => {
  const { frame, rate, sell } = req.body;  //recive krna
  if (!frame || !rate || !sell) {
   return res.send({
      message: "all field are required",
    });
  } 
  arr.push({
  frame,
   rate,
  sell,
 
});
res.send({
    message:"data added",
})
});

app.get('/data',(req,res)=>{
    res.send(arr)
})


app.listen(3000, () => {
  console.log("server is running in port 3000");
});
