const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
{
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    rating:Number,
    review:String
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Rating",ratingSchema);