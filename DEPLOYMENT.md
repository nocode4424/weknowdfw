# Deployment Instructions for WeKnowDFW.com

## Deploying to Vercel (Recommended)

### Prerequisites
1. Create a [Vercel account](https://vercel.com/signup)
2. Install Vercel CLI (optional): `npm i -g vercel`

### Step 1: Set up Email Service

Choose one of these options:

#### Option A: Resend (Recommended - Easiest)
1. Sign up at [Resend.com](https://resend.com)
2. Get your API key from the dashboard
3. Add domain verification for better deliverability

#### Option B: Gmail with App Password
1. Enable 2-factor authentication on your Gmail account
2. Generate an app password: https://myaccount.google.com/apppasswords
3. Note: Less reliable for production use

#### Option C: SendGrid
1. Sign up at [SendGrid.com](https://sendgrid.com)
2. Create an API key with full access
3. Verify your sender email

### Step 2: Deploy to Vercel

#### Method 1: Via GitHub (Recommended)
1. Push your code to a GitHub repository
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables:
   - `RESEND_API_KEY` = your-resend-api-key
   OR
   - `EMAIL_USER` = your-gmail@gmail.com
   - `EMAIL_PASS` = your-app-password
6. Click "Deploy"

#### Method 2: Via CLI
```bash
# Install dependencies first
npm install

# Deploy
vercel

# Follow prompts and set environment variables when asked
```

### Step 3: Configure Domain (Optional)
1. In Vercel dashboard, go to your project
2. Go to "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Step 4: Update API Endpoint

If you chose to use the Resend API endpoint, update the ContactPageEnhanced component:
```javascript
// Change from:
const response = await fetch('/api/send-email', {

// To:
const response = await fetch('/api/send-email-resend', {
```

## Environment Variables

Create these in Vercel Dashboard under "Settings" → "Environment Variables":

For Resend:
- `RESEND_API_KEY`: Your Resend API key

For Gmail:
- `EMAIL_USER`: Your Gmail address
- `EMAIL_PASS`: Your Gmail app password

## Testing the Form

1. Visit your deployed site
2. Go to `/contact` page
3. Fill out the form
4. Submit and verify email is received at joanne@weknowdfw.com

## Troubleshooting

### Form submission fails
- Check Vercel Functions logs in dashboard
- Verify environment variables are set correctly
- Ensure API endpoint URL is correct

### Emails not received
- Check spam folder
- Verify email service credentials
- Check Vercel function logs for errors

### Build fails
- Run `npm install` locally
- Fix any TypeScript errors
- Ensure all imports are correct

## Alternative: Netlify Deployment

If you prefer Netlify:
1. Create `netlify.toml` in root directory
2. Use Netlify Functions instead of Vercel Functions
3. Update API endpoint paths accordingly

However, Vercel is recommended for better React/Vite support and easier serverless function setup.