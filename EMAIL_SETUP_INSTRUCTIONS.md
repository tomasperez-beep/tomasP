# 📧 Gmail Contact Form Setup Instructions

Your contact form is now configured to send emails to **pereztomasjr22@gmail.com**!

## 🚀 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account (FREE)

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (top right)
3. Create a free account using your email
4. Verify your email address

### Step 2: Add Email Service (Gmail)

1. After logging in, go to **"Email Services"** in the dashboard
2. Click **"Add New Service"**
3. Select **"Gmail"**
4. Click **"Connect Account"** and sign in with your Gmail (pereztomasjr22@gmail.com)
5. Copy the **Service ID** (looks like: `service_xxxxxxx`)

### Step 3: Create Email Template

1. Go to **"Email Templates"** in the dashboard
2. Click **"Create New Template"**
3. Use this template:

```
Subject: New Message from {{from_name}} - {{subject}}

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

4. Click **"Save"**
5. Copy the **Template ID** (looks like: `template_xxxxxxx`)

### Step 4: Get Your Public Key

1. Go to **"Account"** → **"General"** in the dashboard
2. Find your **Public Key** (looks like: `xxxxxxxxxxxxxxxxxxx`)
3. Copy it

### Step 5: Update Your Code

Open `index.html` and replace these values around line 15-17:

```javascript
emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your actual public key
```

Open `script.js` and replace these values around line 270:

```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

**Replace:**
- `YOUR_PUBLIC_KEY` → Your actual public key
- `YOUR_SERVICE_ID` → Your service ID (e.g., `service_abc123`)
- `YOUR_TEMPLATE_ID` → Your template ID (e.g., `template_xyz789`)

### Example (After Replacement):

**index.html:**
```javascript
emailjs.init("xYz123AbC456DeF789"); // Your actual key
```

**script.js:**
```javascript
emailjs.send('service_abc123', 'template_xyz789', templateParams)
```

## ✅ Test Your Form

1. Save all files
2. Open `index.html` in your browser
3. Scroll to the **Contact** section
4. Fill out the form with test data
5. Click **"Send Message"**
6. Check your Gmail inbox for the message!

## 🎉 Features Included

✅ **Real Email Sending** - Messages sent directly to pereztomasjr22@gmail.com
✅ **Success/Error Notifications** - Beautiful slide-in notifications
✅ **Loading States** - Spinning icon while sending
✅ **Form Validation** - Required fields checked automatically
✅ **Auto-Reset** - Form clears after successful submission
✅ **Professional Design** - Matches your portfolio theme

## 📱 Mobile Responsive

Works perfectly on:
- 💻 Desktop
- 📱 Mobile
- 📲 Tablet

## 🆓 Free Tier Limits

EmailJS Free Plan includes:
- ✅ 200 emails per month
- ✅ 2 email templates
- ✅ 1 email service
- ✅ All features unlocked

Perfect for a portfolio contact form!

## ⚠️ Important Notes

1. **Keep your keys secure** - Don't share them publicly
2. **Test the form** before sharing your portfolio
3. **Check spam folder** if you don't receive test emails
4. **Email quota** resets monthly (200 free emails)

## 🔧 Troubleshooting

**Form not sending?**
- Check that you replaced all placeholder values
- Open browser console (F12) to check for errors
- Verify your EmailJS account is activated

**Not receiving emails?**
- Check Gmail spam/junk folder
- Verify the email template in EmailJS dashboard
- Test with a different email address

**Need help?**
- EmailJS Documentation: https://www.emailjs.com/docs/
- Support: help@emailjs.com

---

## 🎯 Alternative: Simple Mailto Link

If you want a simpler solution (no EmailJS needed), you can use a mailto link:

Replace the form submit button with:
```html
<a href="mailto:pereztomasjr22@gmail.com?subject=Portfolio Contact&body=Hello Tomas," class="btn btn-primary">
    Send Email via Gmail
</a>
```

This opens the user's default email client, but the EmailJS solution is more professional!

---

**Your contact form is now production-ready! 🚀**
