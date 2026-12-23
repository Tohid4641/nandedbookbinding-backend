
exports.admin_contact = (data) => {
    
    const admin_contact_template = `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Us Message</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
    
            .container {
                max-width: 600px;
                margin: 20px auto;
                background-color: #fff;
                padding: 20px;
                border-radius: 5px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            }
    
            h2 {
                color: #333;
            }
    
            table {
                width: 100%;
                margin-top: 20px;
                border-collapse: collapse;
            }
    
            table, th, td {
                border: 1px solid #ddd;
            }
    
            th, td {
                padding: 10px;
                text-align: left;
            }
    
            th {
                background-color: #f2f2f2;
            }
    
            .footer {
                margin-top: 20px;
                color: #777;
                font-size: 12px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>New Contact Us Message</h2>
            <table>
                <tr>
                    <th>Field</th>
                    <th>Value</th>
                </tr>
                <tr>
                    <td>Name</td>
                    <td>${data.name}</td>
                </tr>
                <tr>
                    <td>Email/Phone</td>
                    <td>${data.email}</td>
                </tr>
                <tr>
                    <td>Mobile Number</td>
                    <td>${data.mobile}</td>
                </tr>
                <tr>
                    <td>Message</td>
                    <td>${data.message}</td>
                </tr>
            </table>
        </div>
        <div class="footer">
            <p>This email was sent from your website's Contact Us form.</p>
        </div>
    </body>
    </html>`

    return admin_contact_template;
}


exports.customer_contact = (data) => {
    
    const customer_contact_template =`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You for Contacting Us</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
            text-align: center;
        }

        .container {
            max-width: 600px;
            margin: 50px auto;
            background-color: #fff;
            padding: 20px;
            border-radius: 5px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        h2 {
            color: #333;
        }

        p {
            color: #666;
            font-size: 16px;
        }

        .thank-you-icon {
            font-size: 64px;
            color: #4CAF50;
        }

        .footer {
            margin-top: 20px;
            color: #777;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="container">
        <i class="thank-you-icon">&#10004;</i>
        <h2>Thank You for Contacting Us!</h2>
        <p>We have received your message and will get back to you as soon as possible.</p>
    </div>
    <div class="footer">
        <p>© 2024 Nanded Book Binding. All rights reserved.</p>
    </div>
</body>
</html>`

return customer_contact_template;

    }


exports.admin_inquiry = (data) => {
    
    const admin_inquiry_template = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inquiry Data</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
        }

        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #fff;
            padding: 20px;
            border-radius: 5px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        h2 {
            color: #333;
        }

        table {
            width: 100%;
            margin-top: 20px;
            border-collapse: collapse;
        }

        table, th, td {
            border: 1px solid #ddd;
        }

        th, td {
            padding: 10px;
            text-align: left;
        }

        th {
            background-color: #f2f2f2;
        }

        .footer {
            margin-top: 20px;
            color: #777;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>New Inquiry Data</h2>
        <table>
            <tr>
                <th>Field</th>
                <th>Value</th>
            </tr>
            <tr>
                <td>Name</td>
                <td>${data.name}</td>
            </tr>
            <tr>
                <td>Email</td>
                <td>${data.email}</td>
            </tr>
            <tr>
                <td>Mobile</td>
                <td>${data.mobile}</td>
            </tr>
            <tr>
                <td>Book Fields</td>
                <td>${data.myfields}</td>
            </tr>
            <tr>
                <td>Other Book Fields</td>
                <td>${data.otherField}</td>
            </tr>
            <tr>
                <td>Department</td>
                <td>${data.department}</td>
            </tr>
            <tr>
                <td>Selected Books Category</td>
                <td>${data.mycat}</td>
            </tr>
            <tr>
                <td>Other Books Category</td>
                <td>${data.otherCat}</td>
            </tr>
            <tr>
                <td>No. of Books</td>
                <td>${data.noOfBooks}</td>
            </tr>
            <tr>
                <td>No. of Pages</td>
                <td>${data.noOfPages}</td>
            </tr>
            <tr>
                <td>Address</td>
                <td>${data.addr_txtarea}</td>
            </tr>
            <tr>
                <td>Comment</td>
                <td>${data.comm_txtarea}</td>
            </tr>
        </table>
    </div>
    <div class="footer">
        <p>This email was sent from your website's inquiry form.</p>
    </div>
</body>
</html>`


return admin_inquiry_template;

    }

exports.customer_inquiry = (data) => {
    
    const customer_inquiry_template = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You for Your Inquiry</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
            text-align: center;
        }

        .container {
            max-width: 600px;
            margin: 50px auto;
            background-color: #fff;
            padding: 20px;
            border-radius: 5px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        h2 {
            color: #333;
        }

        p {
            color: #666;
            font-size: 16px;
        }

        .thank-you-icon {
            font-size: 64px;
            color: #4CAF50;
        }

        .footer {
            margin-top: 20px;
            color: #777;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="container">
        <i class="thank-you-icon">&#10004;</i>
        <h2>Thank You for Your Inquiry!</h2>
        <p>We appreciate your interest. Our team will get back to you shortly.</p>
    </div>
    <div class="footer">
        <p>© 2024 Nanded Book Binding. All rights reserved.</p>
    </div>
</body>
</html>`


return customer_inquiry_template;

    }

    


