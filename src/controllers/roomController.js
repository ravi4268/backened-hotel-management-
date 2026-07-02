const Room = require("../models/Rooms");

const createRoom = async(req,res)=>{
    try{
        const data = await Room.create(req.body);

        res.status(201).json({
            success:true,
            data
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

const getRooms = async(req,res)=>{
    const data = await Room.find();

    res.status(200).json({
        success:true,
        data
    });
};

module.exports = {
    createRoom,
    getRooms
};