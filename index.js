const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const logger = require("morgan");
const cors = require("cors");
const path = require('path');
const nodemailer = require('./nodemailer');
const templates = require('./templates');
const port = 4000;
require('dotenv').config();

app.use(cors());
app.use(logger("dev"));
app.use(express.json())
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use('/', express.static(path.join(__dirname+'/public')));

app.get('/api', (req, res)=>{
    res.status(200).json({
        success:true,
        message:"NBB API's is working!!"
    })
});

app.post('/api/contact', async(req, res)=>{
    const { name, email, mobile, message } = req.body;

    if(!name || !email || !mobile || !message){
        return res.status(400).json({
            success:false,
            message:"Please check your inputs!"
        });
    };

    if(!/^\d{10}$/.test(String(mobile).trim())){
        return res.status(400).json({
            success:false,
            message:"Mobile number must be a valid 10-digit number."
        });
    };

    try {
        const adminMailTemplate = templates.admin_contact(req.body);
        const customerMailTemplate = templates.customer_contact(req.body);
        await Promise.all([
            nodemailer.sendContactMailToAdmin(process.env.APP_OWNER, adminMailTemplate),
            nodemailer.sendContactMailToCustomer(req.body.email, customerMailTemplate),
        ]);

        return res.status(200).json({
            success:true,
            message:"Thank you for getting in touch!",
            data:req.body
        });
    } catch (error) {
        console.error("Error sending contact email:", error);
        return res.status(500).json({
            success:false,
            message:"Failed to send email. Please try again later."
        });
    }
});

app.post('/api/inquiry', async(req, res)=>{
    const { name, email, mobile, myfields, otherField,  department, mycat, otherCat, noOfBooks, noOfPages, addr_txtarea, comm_txtarea } = req.body;

    if(!name || !email || !mobile || !myfields || !department || !mycat || !noOfBooks || !noOfPages || !addr_txtarea || !comm_txtarea){
        return res.status(400).json({
            success:false,
            message:"Please check your inputs!"
        });
    };

    try {
        const adminMailTemplate = templates.admin_inquiry(req.body);
        const customerMailTemplate = templates.customer_inquiry(req.body);
        await Promise.all([
            nodemailer.sendInquiryMailToAdmin(process.env.APP_OWNER, adminMailTemplate),
            nodemailer.sendInquiryMailToCustomer(req.body.email, customerMailTemplate),
        ]);

        return res.status(200).json({
            success:true,
            message:"Thank you for getting in touch!",
            data:req.body
        });
    } catch (error) {
        console.error("Error sending inquiry email:", error);
        return res.status(500).json({
            success:false,
            message:"Failed to send email. Please try again later."
        });
    }
});

app.use(function(req, res) {
    res.status(400);
    return res.send(`404 Not Found!`);
});

app.listen(port, ()=>{
    console.log(`NBB development server ::: http://localhost:${port}/api`);
})