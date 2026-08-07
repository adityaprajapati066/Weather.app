const mongoose = require("mongoose");

const weatherSchema = new mongoose.Schema({
    city:{
        type:String,
        required:true
    },

    temperature:{
        type:Number,
        required:true
    },
    
    description:{
        type:String
    },

    humidity:{
        type:Number
    },

    wind:{
        type:Number
    },

    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports = mongoose.model("Weather",weatherSchema);