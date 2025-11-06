export const EmailTemplate = ({ name, email, message }) => `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <title>New Contact Form Submission</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        h1 { color: #111; font-size: 24px; margin-bottom: 20px; }
        p { margin: 10px 0; }
        .message { 
          background-color: #f8f9fa; 
          padding: 15px; 
          border-radius: 4px; 
          border-left: 4px solid #93CFA2;
          margin-top: 10px;
        }
      </style>
    </head>
    <body>
      <h1>New Contact Form Submission</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <div class="message">${message.replace(/\n/g, '<br>')}</div>
    </body>
  </html>
`;