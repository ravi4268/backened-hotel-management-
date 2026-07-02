const mongoose = require("mongoose");

const rooftopClubSchema = new mongoose.Schema(
{
    club_name:String,
    opening_time:String,
    closing_time:String,
    entry_fee:Number
},
{
    timestamps:true
}
);

module.exports = mongoose.model("RooftopClub",rooftopClubSchema);