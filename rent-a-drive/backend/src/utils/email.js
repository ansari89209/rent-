// File: /backend/src/utils/email.js
// Email utility (stub for console logging)

import nodemailer from 'nodemailer';

// Mock email transporter that logs to console
const createTransporter = () => {
  // In development, just log to console
  return {
    sendMail: async (mailOptions) => {
      console.log('\n📧 EMAIL NOTIFICATION (Mock):');
      console.log('━'.repeat(50));
      console.log(`To: ${mailOptions.to}`);
      console.log(`Subject: ${mailOptions.subject}`);
      console.log(`Body:\n${mailOptions.text || mailOptions.html}`);
      console.log('━'.repeat(50));
      console.log('✅ Email would be sent in production\n');
      
      return { messageId: 'mock-message-id' };
    }
  };
};

const transporter = createTransporter();

// Send booking confirmation email
export const sendBookingConfirmation = async (userEmail, bookingDetails) => {
  const mailOptions = {
    to: userEmail,
    subject: 'Booking Confirmation - Rent-A-Drive',
    text: `
      Dear Customer,
      
      Your booking has been confirmed!
      
      Booking Details:
      - Vehicle: ${bookingDetails.vehicleName}
      - Start Date: ${bookingDetails.startDate}
      - End Date: ${bookingDetails.endDate}
      - Total Amount: ₹${bookingDetails.totalPrice}
      
      Thank you for choosing Rent-A-Drive!
      
      Best regards,
      Rent-A-Drive Team
    `
  };

  await transporter.sendMail(mailOptions);
};

// Send vendor approval email
export const sendVendorApproval = async (vendorEmail, businessName) => {
  const mailOptions = {
    to: vendorEmail,
    subject: 'Vendor Account Approved - Rent-A-Drive',
    text: `
      Dear ${businessName},
      
      Congratulations! Your vendor account has been approved.
      
      You can now login and start adding your vehicles to our platform.
      
      Best regards,
      Rent-A-Drive Team
    `
  };

  await transporter.sendMail(mailOptions);
};

// Send booking cancellation email
export const sendCancellationEmail = async (userEmail, bookingDetails) => {
  const mailOptions = {
    to: userEmail,
    subject: 'Booking Cancelled - Rent-A-Drive',
    text: `
      Dear Customer,
      
      Your booking has been cancelled.
      
      Booking Details:
      - Vehicle: ${bookingDetails.vehicleName}
      - Booking ID: ${bookingDetails.bookingId}
      
      If you have any questions, please contact support.
      
      Best regards,
      Rent-A-Drive Team
    `
  };

  await transporter.sendMail(mailOptions);
};

export default transporter;
