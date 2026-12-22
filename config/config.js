require('dotenv').config();
const sessionSecrete = "mywebsitesecretesession"

// Owner form Gmail
const owner_email = process.env.APP_OWNER
const owner_password = process.env.APP_PASSWORD

module.exports = {
    sessionSecrete,
    owner_email,
    owner_password
}