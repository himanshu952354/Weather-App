const express=require("express");
const axios=require("axios");
const cors=require("cors");
require("dotenv").config();

const app=express();
app.use(cors());


app.get("/weather",async(req,res)=>{
    const city=req.query.city;  //reading from http://localhost:5173/?city=madhubani from frontendddddddd
    if(!city) return res.status(400).json({error : "City is required"});
    try{
    const response = await axios.get(
         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`
    );

    res.json(response.data); //hands over the data to frontend

    }catch(err){
        res.status(500).json({error:"Failed to fetch weather"});
    }
});

app.listen(5000,()=>{
    console.log("Server is running on port 5000");
})