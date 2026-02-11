require ('dotenv').config();
const express = require("express");
const mongoose = require("mongoose")

const app = express();
app.use(express.json());



async function dbConnection() {
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log("DB Connected");
    } catch (error) {
        console.log("Fail to Connect");
    }
}
dbConnection();

const port = process.env.PORT || 6000;

const Contact = require ("./models/contact");

app.post("/api/contacts", async(req, res) => {
    try{
        const contact = await Contact.create(req.body)
        res.json({
            success: true,
            msq: "Done",
            data: contact,
        })
    } catch(error){}

});

app.get("/api/contacts", async(req, res) =>{
    try{
        const contact = await Contact.find()
        res.json({
            data: contact,
        })
    } catch(error){}
    
})


app.listen(port, () => {
    console.log(`Server is Running ${port}`);
    
})