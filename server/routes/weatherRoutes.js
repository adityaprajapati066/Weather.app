const express = require("express");
const router = express.Router();

const Weather = require("../models/Weather");

router.get("/",async(req,res)=>{
    try{
        const data = await Weather.find();
        res.json(data);
    }
    catch(error){
      res.status(500).json({
        message:error.message
      });
    }
});

router.post("/",async(req,res)=>{
    try{
        const weather = new Weather(req.body);
    
    const savedWeather = await weather.save();

    res.json(savedWeather);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

router.get("/:city", async(req,res)=>{
    try{
        const city = req.params.city;
        const weather = await Weather.findOne({
            city: city
        });

        if(!weather){
            return res.status(404).json({
                message:"weather not found"
            });
        }
         res.json(weather);

    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

module.exports = router;