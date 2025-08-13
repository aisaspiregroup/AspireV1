import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const formData = req.body || {};
    const isCareerApplication = formData.formType === 'career';

    // Basic validation based on form type
    if (isCareerApplication) {
      // Career application validation
      const requiredFields = [
        'firstName',
        'lastName',
        'email',
        'phone',
        'position',
        'experience',
        'currentCompany',
        'expectedSalary',
        'resumeLink',
        'coverLetter',
      ];

      const missing = requiredFields.filter((key) => !String(formData[key] || '').trim());
      if (missing.length > 0) {
        return res.status(400).json({ message: `Missing required fields: ${missing.join(', ')}` });
      }
    } else {
      // Contact form validation
      const requiredFields = [
        'firstName',
        'lastName',
        'email',
        'phone',
        'serviceRequired',
        'projectDetails',
      ];

      const missing = requiredFields.filter((key) => !String(formData[key] || '').trim());
      if (missing.length > 0) {
        return res.status(400).json({ message: `Missing required fields: ${missing.join(', ')}` });
      }
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return res.status(500).json({
        message: 'Email service is not configured. Please set RESEND_API_KEY.',
      });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    // Prepare email content based on form type
    let emailSubject, emailHtml;
    
    if (isCareerApplication) {
      emailSubject = `New Job Application - ${formData.position}`;
      emailHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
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
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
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
      to: [process.env.CONTACT_EMAIL || 'aspire@aisgroup.net.in'],
      subject: emailSubject,
      html: emailHtml,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ message: 'Failed to send email', error: error.message });
    }

    return res.status(200).json({
      success: true,
      data: {
        id: data?.id,
        message: isCareerApplication ? 'Application submitted successfully!' : 'Email sent successfully!',
      },
    });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({
      message: 'Internal server error',
      error: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}


