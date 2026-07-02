const mongoose = require("mongoose");

const mediaGallerySchema = new mongoose.Schema(
{
    title:String,
    image:String,
    video:String
},
{
    timestamps:true
}
);

module.exports = mongoose.model("MediaGallery",mediaGallerySchema);