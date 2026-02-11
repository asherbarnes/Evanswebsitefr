# Contact Form Email Setup with SendGrid

The contact form is configured to send emails to `asherdavidbarnes@gmail.com` using SendGrid.

## Setup Instructions

1. **Sign up for SendGrid** (if you haven't already):
   - Go to https://sendgrid.com
   - Create a free account (100 emails/day free tier)

2. **Get your API Key**:
   - Go to Settings > API Keys in SendGrid dashboard
   - Click "Create API Key"
   - Give it a name (e.g., "Lawn Care Website")
   - Select "Full Access" or "Restricted Access" with Mail Send permissions
   - Copy the API key (you'll only see it once!)

3. **Verify your sender email**:
   - Go to Settings > Sender Authentication in SendGrid
   - Verify a single sender email address OR set up domain authentication
   - Use this email as your `SENDGRID_FROM_EMAIL`

4. **Add environment variables**:
   Create a `.env.local` file in the root of your project (if it doesn't exist):
   ```
   SENDGRID_API_KEY=your_sendgrid_api_key_here
   SENDGRID_FROM_EMAIL=your_verified_sender_email@example.com
   ```

5. **Install dependencies**:
   Run `npm install` to install `@sendgrid/mail`

## Testing

After setting up your SendGrid API key:
1. Start your dev server: `npm run dev`
2. Fill out the contact form on your website
3. Submit the form
4. Check `asherdavidbarnes@gmail.com` for the email

The form will still work without SendGrid configured (it will log to console), but emails won't be sent until the API key is set up.