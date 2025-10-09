// utils/auth.utils.ts
export const validateUserInputs = (
  firstName: string,
  lastName: string,
  email: string,
  password: string
): string[] => {
  const errors: string[] = [];

  if (!firstName.trim()) errors.push("First name is required.");
  if (!lastName.trim()) errors.push("Last name is required.");

  if (!email) {
    errors.push("Email is required.");
  } else {
    if (email.length > 100) errors.push("Email cannot exceed 100 characters.");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) errors.push("Invalid email format.");

    const allowedDomains = ["neudesic.com", "gmail.com"];
    const emailDomain = email.split("@")[1];
    if (!allowedDomains.includes(emailDomain))
      errors.push("Email must be neudesic.com or gmail.com");
  }

  if (!password) {
    errors.push("Password is required.");
  } else {
    if (password.length < 6)
      errors.push("Password must be at least 6 characters long.");

    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
    if (!specialCharRegex.test(password))
      errors.push("Password must contain at least one special character.");
  }

  return errors; // MUST return an array
};
