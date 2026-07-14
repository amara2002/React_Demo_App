export const validatePhoneNumber = (phone) => {
  // Remove any spaces or special characters except +
  const cleaned = phone.replace(/\s/g, '');
  
  // Check if phone number starts with +254 and has 12 digits after
  const phoneRegex = /^\+254\d{9}$/;
  
  if (!phone) {
    return { isValid: false, message: 'Phone number is required' };
  }
  
  if (!phoneRegex.test(cleaned)) {
    return { 
      isValid: false, 
      message: 'Phone number must start with +254 followed by 9 digits (e.g., +254712345678)' 
    };
  }
  
  return { isValid: true, message: '' };
};

export const isValidPhoneNumber = (phone) => {
  return validatePhoneNumber(phone).isValid;
};