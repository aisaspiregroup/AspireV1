import type { ContactFormData } from './validations';

export async function sendContactEmail(formData: ContactFormData) {
  console.log('Form submission started:', {
    name: `${formData.firstName} ${formData.lastName}`,
    email: formData.email,
    service: formData.serviceRequired
  });

  try {
    // Resolve API base URL for different environments (dev proxy vs. production)
    const apiBaseFromEnv = (import.meta as any)?.env?.VITE_API_BASE_URL as string | undefined;
    const apiBase = apiBaseFromEnv?.trim() ? apiBaseFromEnv.replace(/\/$/, '') : '';

    // Send request to backend server
    const response = await fetch(`${apiBase}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    // Check if response has content before parsing JSON
    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = 'Failed to send email';
      
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.message || errorMessage;
      } catch {
        // If response is not JSON, use the text content
        errorMessage = errorText || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;

  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to process form submission. Please try again.');
  }
}

export async function sendCareerEmail(formData: any) {
  console.log('Career application started:', {
    name: `${formData.firstName} ${formData.lastName}`,
    email: formData.email,
    position: formData.position
  });

  try {
    // Resolve API base URL for different environments (dev proxy vs. production)
    const apiBaseFromEnv = (import.meta as any)?.env?.VITE_API_BASE_URL as string | undefined;
    const apiBase = apiBaseFromEnv?.trim() ? apiBaseFromEnv.replace(/\/$/, '') : '';

    // Send request to backend server using the same contact endpoint
    // The backend will detect this is a career application based on the form structure
    const response = await fetch(`${apiBase}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        // Add a flag to indicate this is a career application
        formType: 'career',
        serviceRequired: formData.position,
        projectDetails: formData.coverLetter
      }),
    });

    // Check if response has content before parsing JSON
    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = 'Failed to submit application';
      
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.message || errorMessage;
      } catch {
        // If response is not JSON, use the text content
        errorMessage = errorText || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;

  } catch (error) {
    console.error('Career application error:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to submit application. Please try again.');
  }
}