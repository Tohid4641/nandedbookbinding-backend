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
                <td>{name}</td>
            </tr>
            <tr>
                <td>Email</td>
                <td>{email}</td>
            </tr>
            <tr>
                <td>Mobile</td>
                <td>{mobile}</td>
            </tr>
            <tr>
                <td>Book Fields</td>
                <td>{bookFields}</td>
            </tr>
            <tr>
                <td>Other Book Fields</td>
                <td>{otherBookFields}</td>
            </tr>
            <tr>
                <td>Department</td>
                <td>{department}</td>
            </tr>
            <tr>
                <td>Selected Books Category</td>
                <td>{selectedbooksCategory}</td>
            </tr>
            <tr>
                <td>Other Books Category</td>
                <td>{otherbooksCategory}</td>
            </tr>
            <tr>
                <td>No. of Books</td>
                <td>{noOfBooks}</td>
            </tr>
            <tr>
                <td>No. of Pages</td>
                <td>{noOfPages}</td>
            </tr>
            <tr>
                <td>Address</td>
                <td>{address}</td>
            </tr>
            <tr>
                <td>Comment</td>
                <td>{comment}</td>
            </tr>
        </table>
    </div>
    <div class="footer">
        <p>This email was sent from your website's inquiry form.</p>
    </div>
</body>
</html>`
