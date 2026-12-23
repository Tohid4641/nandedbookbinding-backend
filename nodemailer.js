const nodemailer = require('nodemailer');
const config = require('./config/config');

/**
 * Send an HTML email via Gmail SMTP and await delivery so serverless
 * runtimes (e.g. Vercel) do not terminate before the mail is sent.
 */
async function sendMail(toEmail, subject, html) {
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        requireTLS: true,
        auth: {
            user: config.owner_email,
            pass: config.owner_password,
        },
    });

    const mailOptions = {
        from: config.owner_email,
        to: toEmail,
        subject,
        html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email has been sent:-', info.response);
    return info;
}

exports.sendContactMailToCustomer = (toEmail, template) =>
    sendMail(toEmail, 'Contact to nandedbookbinding.com', template);

exports.sendContactMailToAdmin = (toEmail, template) =>
    sendMail(toEmail, 'Website New Contact Us', template);

exports.sendInquiryMailToCustomer = (toEmail, template) =>
    sendMail(toEmail, 'Inquiry to nandedbookbinding.com', template);

exports.sendInquiryMailToAdmin = (toEmail, template) =>
    sendMail(toEmail, 'Website new inquiry', template);
