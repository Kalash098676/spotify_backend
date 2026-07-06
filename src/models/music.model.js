const mongoose = require('mongoose');


const musicSchema = new mongoose.Schema({
    uri: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    artist: {
        //kis artist ne kis music ko create kra h uski details store kr rhe h
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    }
})


const musicModel = mongoose.model("music", musicSchema)


module.exports = musicModel;