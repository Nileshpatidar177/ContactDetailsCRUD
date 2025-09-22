const mongoose = require('mongoose')

const ContactSchema = mongoose.Schema(
    {
        First_name:{
            type:String,
            required:true
        },
        Last_name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true
        },
        mobile:{
            type:String,
            required:true
        },
        about:{
            type:String,
            required:true
        },
    }
)

const contact = mongoose.model("Contact",ContactSchema)
module.exports = contact