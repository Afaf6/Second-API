const mongoose = require("mongoose");

const socialMediaSchema = new mongoose.Schema({
    facebook: String,
    twitter: String,
    linkedin: String

},{timestamps: true});

const contactSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true
    },
    phones: [String],
    socialMedia: socialMediaSchema
},{timestamps: true});

const Contact = mongoose.model("Contact", contactSchema);
module.exports = Contact;