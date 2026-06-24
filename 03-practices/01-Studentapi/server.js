const express = require("express");
const app = express();
app.use(express.json()) 
const arr = [];

app.post("/student", (req, res) => {
  const { name, age, course } = req.body;

  if (!name || !age || !course) {
    return res.send({
      message: "all field are required",
    });

   
  }
   arr.push({
      name,
      age,
      course,
    });
    res.send({
      message: "student added",
    });
}); 

app.get('/data',(req,res)=>{
    res.send(arr)
})

app.listen(3000, () => {
  console.log("sever is running in port 3000");
});
