const mongoose = require("mongoose");

const gameZoneSchema = new mongoose.Schema(
{
    game_name:String,
    price:Number,
    description:String
},
{
    timestamps:true
}
);

module.exports = mongoose.model("GameZone",gameZoneSchema);