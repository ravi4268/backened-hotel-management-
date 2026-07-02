const mongoose = require("mongoose");

const guestSchema = new mongoose.Schema(
{
    name:String,
    phone:String,
    email:String,
    address:String
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Guest",guestSchema);