import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Resend } from 'resend';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const formData = req.body;
    const isCareerApplication = formData.formType === 'career';

    // Validate required fields based on form type
    if (isCareerApplication) {
      // Career application validation
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || 
          !formData.position || !formData.experience || !formData.currentCompany || 
          !formData.expectedSalary || !formData.resumeLink || !formData.coverLetter) {
        return res.status(400).json({ message: 'All career application fields are required' });
      }
    } else {
      // Contact form validation
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.serviceRequired || !formData.projectDetails) {
        return res.status(400).json({ message: 'All contact form fields are required' });
      }
    }

    // Check if Resend API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return res.status(500).json({ 
        message: 'Email service is not configured. Please check your environment variables.' 
      });
    }

    // Send email using Resend
    let emailSubject, emailHtml;
    
    if (isCareerApplication) {
      emailSubject = `New Job Application - ${formData.position}`;
      emailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Job Application</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #374151; margin-bottom: 5px; display: block; }
            .value { background: white; padding: 12px; border-radius: 6px; border: 1px solid #e5e7eb; }
            .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
            .resume-link { color: #2563eb; text-decoration: none; }
            .resume-link:hover { text-decoration: underline; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>New Job Application</h1>
            <p>AIS Aspire Industrial Solutions</p>
          </div>
          <div class="content">
            <div class="field">
              <span class="label">Applicant Name:</span>
              <div class="value">${formData.firstName} ${formData.lastName}</div>
            </div>
            <div class="field">
              <span class="label">Email:</span>
              <div class="value">${formData.email}</div>
            </div>
            <div class="field">
              <span class="label">Phone:</span>
              <div class="value">${formData.phone}</div>
            </div>
            <div class="field">
              <span class="label">Position Applied For:</span>
              <div class="value">${formData.position}</div>
            </div>
            <div class="field">
              <span class="label">Experience Level:</span>
              <div class="value">${formData.experience}</div>
            </div>
            <div class="field">
              <span class="label">Current Company:</span>
              <div class="value">${formData.currentCompany}</div>
            </div>
            <div class="field">
              <span class="label">Expected Salary:</span>
              <div class="value">${formData.expectedSalary}</div>
            </div>
            <div class="field">
              <span class="label">Resume Link:</span>
              <div class="value"><a href="${formData.resumeLink}" class="resume-link" target="_blank">View Resume</a></div>
            </div>
            <div class="field">
              <span class="label">Cover Letter:</span>
              <div class="value">${formData.coverLetter}</div>
            </div>
          </div>
          <div class="footer">
            <p>This application was submitted from the AIS Aspire website career page.</p>
            <p>Submitted on: ${new Date().toLocaleString()}</p>
          </div>
        </body>
        </html>
      `;
    } else {
      emailSubject = `New Contact Form Submission - ${formData.serviceRequired}`;
      emailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Contact Form Submission</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #374151; margin-bottom: 5px; display: block; }
            .value { background: white; padding: 12px; border-radius: 6px; border: 1px solid #e5e7eb; }
            .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>New Contact Form Submission</h1>
            <p>AIS Aspire Industrial Solutions</p>
          </div>
          <div class="content">
            <div class="field">
              <span class="label">Name:</span>
              <div class="value">${formData.firstName} ${formData.lastName}</div>
            </div>
            <div class="field">
              <span class="label">Email:</span>
              <div class="value">${formData.email}</div>
            </div>
            <div class="field">
              <span class="label">Phone:</span>
              <div class="value">${formData.phone}</div>
            </div>
            <div class="field">
              <span class="label">Service Required:</span>
              <div class="value">${formData.serviceRequired}</div>
            </div>
            <div class="field">
              <span class="label">Project Details:</span>
              <div class="value">${formData.projectDetails}</div>
            </div>
          </div>
          <div class="footer">
            <p>This email was sent from the AIS Aspire website contact form.</p>
            <p>Submitted on: ${new Date().toLocaleString()}</p>
          </div>
        </body>
        </html>
      `;
    }

    const { data, error } = await resend.emails.send({
      from: process.env.SENDER_EMAIL || 'onboarding@resend.dev',
      to: [process.env.CONTACT_EMAIL || 'lemonnikki11@gmail.com'],
      subject: emailSubject,
      html: emailHtml,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ message: 'Failed to send email', error: error.message });
    }

    console.log('Email sent successfully:', data);
    return res.status(200).json({ 
      success: true, 
      data: { 
        id: data?.id,
        message: isCareerApplication ? 'Application submitted successfully!' : 'Email sent successfully!' 
      } 
    });

  } catch (error) {
    console.error('API error:', error);
    return res.status(500).json({ 
      message: 'Internal server error', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
  console.log('Environment check:');
  console.log('- RESEND_API_KEY:', process.env.RESEND_API_KEY ? 'Configured' : 'Missing');
  console.log('- SENDER_EMAIL:', process.env.SENDER_EMAIL || 'Using default (onboarding@resend.dev)');
  console.log('- CONTACT_EMAIL:', process.env.CONTACT_EMAIL || 'Using default (aspire@aisgroup.net.in)');
});

// Serve frontend (SPA) in production and provide index.html fallback for client routes
try {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const distPath = path.resolve(__dirname, 'dist');

  // Static assets
  app.use(express.static(distPath));

  // SPA fallback: send index.html for any non-API route
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
} catch {}
