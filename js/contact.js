/**
 * CONCERN NURSING CARE - CONTACT & WHATSAPP INTEGRATION
 * Handles contact form validation and pre-filled WhatsApp link redirection.
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('enquiryForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const phoneInput = document.getElementById('phone');
      const serviceInput = document.getElementById('service');
      const messageInput = document.getElementById('message');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const service = serviceInput ? serviceInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      // Validation
      if (!name) {
        alert('Please enter your full name.');
        if (nameInput) nameInput.focus();
        return;
      }

      if (!phone) {
        alert('Please enter your mobile number.');
        if (phoneInput) phoneInput.focus();
        return;
      }

      // Basic mobile validation (at least 10 digits)
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 10) {
        alert('Please enter a valid 10-digit mobile number.');
        if (phoneInput) phoneInput.focus();
        return;
      }

      if (!service) {
        alert('Please select a service or general enquiry.');
        if (serviceInput) serviceInput.focus();
        return;
      }

      // WhatsApp Business Number (Placeholder until client updates)
      const businessWhatsAppNumber = '919876543210';

      // Prefilled WhatsApp Message format as specified in requirements
      let whatsappMessage = `Hello Concern Nursing Care,\n`;
      whatsappMessage += `I would like to enquire about your nursing services.\n\n`;
      whatsappMessage += `Name: ${name}\n`;
      whatsappMessage += `Mobile: ${phone}\n`;
      whatsappMessage += `Required Service: ${service}\n`;
      if (message) {
        whatsappMessage += `Message: ${message}\n\n`;
      } else {
        whatsappMessage += `\n`;
      }
      whatsappMessage += `Please contact me regarding this enquiry.\nThank you.`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappURL = `https://wa.me/${businessWhatsAppNumber}?text=${encodedMessage}`;

      // Open WhatsApp in a new tab/window via direct user interaction
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    });
  }
});
