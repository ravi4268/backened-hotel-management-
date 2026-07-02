const mongoose = require("mongoose");

const bathroomSuiteSchema = new mongoose.Schema(
{
    suite_name:String,
    bathtub:Boolean,
    shower:Boolean,
    luxury_items:[String]
},
{
    timestamps:true
}
);

module.exports = mongoose.model("BathroomSuite",bathroomSuiteSchema);