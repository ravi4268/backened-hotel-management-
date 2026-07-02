const mongoose = require("mongoose");

const hotelLocationSchema = new mongoose.Schema(
{
    address:String,
    city:String,
    state:String,
    country:String,
    latitude:Number,
    longitude:Number
},
{
    timestamps:true
}
);

module.exports = mongoose.model("HotelLocation",hotelLocationSchema);