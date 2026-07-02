const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
{
    room_no:String,
    room_type:String,
    price:Number,
    status:{
        type:String,
        default:"available"
    }
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Room",roomSchema);