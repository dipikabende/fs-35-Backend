const express = require("express");
const app = express();

const drugsArr = [
     {
            "drugs": "lekha",
            "rate": "3000"
        },
        {
            "drugs": "maal",
            "rate": "260"
        },
        {
            "drugs": "wool",
            "rate": "500"
        }
];
app.use(express.json());

app.post("/drugs", (req, res) => {
  try {
    let { drugs, rate } = req.body;

    if (!drugs || !rate) {
      return res.json({
        success: false,
        message: "All fields are required",
      });
    }
    drugsArr.push({
      drugs,
      rate,
    });
    return res.status(201).json({
      success: true,
      message: "data successfully",
      data: { drugs, rate },
    });
  } catch (error) {
    return res.json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.get("/data", (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "data fetched successfully",
      data: drugsArr,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.patch('update-data/:name',(req,res)=>{
    let {name} = req.params
    console.log(name);
    
    

})

app.listen(3000, () => {
  console.log("server is running in port 3000");
});
