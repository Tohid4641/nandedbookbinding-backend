const nodemailer = require('nodemailer');
const config = require('./config/config')

exports.sendContactMailToCustomer = async(toEmail, template) => {
    try {
        const transporter = nodemailer.createTransport({
            host:'smtp.gmail.com',
            port:587,
            secure:false,
            requireTLS:true,
            auth:{
                user:config.owner_email,
                pass:config.owner_password
            }
        });
        const mailOptions = {
            from:config.owner_email,
            to:toEmail,
            subject:"Contact to nandedbookbinding.com",
            html:template
        }
        transporter.sendMail(mailOptions,function(err,info){
            if(err){
                console.log('Error while sending mail',err)
            }else{
                console.log('Email has been sent:-',info.response)
            }
        })

    } catch (error) {
        console.log(error.message)
    }
}

exports.sendContactMailToAdmin = async(toEmail, template) => {
    try {
        console.log("config.owner_email",config.owner_email);
        const transporter = nodemailer.createTransport({
            host:'smtp.gmail.com',
            port:587,
            secure:false,
            requireTLS:true,
            auth:{
                user:config.owner_email,
                pass:config.owner_password
            }
        });
        const mailOptions = {
            from:config.owner_email,
            to:toEmail,
            subject:`Website New Contact Us`,
            html:template
        }
        transporter.sendMail(mailOptions,function(err,info){
            if(err){
                console.log('Error while sending mail',err)
            }else{
                console.log('Email has been sent:-',info.response)
            }
        })

    } catch (error) {
        console.log(error.message)
    }
}

exports.sendInquiryMailToCustomer = async(toEmail, template) => {
    try {
        const transporter = nodemailer.createTransport({
            host:'smtp.gmail.com',
            port:587,
            secure:false,
            requireTLS:true,
            auth:{
                user:config.owner_email,
                pass:config.owner_password
            }
        });
        const mailOptions = {
            from:config.owner_email,
            to:toEmail,
            subject:`Inquiry to nandedbookbinding.com`,
            html:template
        }
        transporter.sendMail(mailOptions,function(err,info){
            if(err){
                console.log('Error while sending mail',err)
            }else{
                console.log('Email has been sent:-',info.response)
            }
        })

    } catch (error) {
        console.log(error.message)
    }
}

exports.sendInquiryMailToAdmin = async(toEmail, template) => {
    try {
        const transporter = nodemailer.createTransport({
            host:'smtp.gmail.com',
            port:587,
            secure:false,
            requireTLS:true,
            auth:{
                user:config.owner_email,
                pass:config.owner_password
            }
        });
        const mailOptions = {
            from:config.owner_email,
            to:toEmail,
            subject:`Website new inquiry`,
            html:template
        }
        transporter.sendMail(mailOptions,function(err,info){
            if(err){
                console.log('Error while sending mail',err)
            }else{
                console.log('Email has been sent:-',info.response)
            }
        })

    } catch (error) {
        console.log(error.message)
    }
}