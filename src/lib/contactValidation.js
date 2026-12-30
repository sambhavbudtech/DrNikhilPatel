const contactFields = ["name", "email", "phone", "message"];

export function validateContactField(field, value) {
  const trimmedValue = typeof value === "string" ? value.trim() : "";

  if (!trimmedValue) {
    return "This field is required.";
  }

  if (field === "name") {
    if (/[\u0000-\u001f\u007f]/.test(trimmedValue)) {
      return "Enter a valid name.";
    }
    if (trimmedValue.length < 2) {
      return "Enter your name using at least 2 characters.";
    }
    if (trimmedValue.length > 80) {
      return "Keep your name under 80 characters.";
    }
  }

  if (
    field === "email" &&
    (trimmedValue.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue))
  ) {
    return "Enter a valid email address.";
  }

  if (field === "phone") {
    if (trimmedValue.length > 24) {
      return "Keep your phone number under 24 characters.";
    }

    const compactNumber = trimmedValue.replace(/[\s().-]/g, "");
    const digits = compactNumber.replace(/\D/g, "");

    if (!/^\+?\d+$/.test(compactNumber) || digits.length < 7 || digits.length > 15) {
      return "Enter a valid phone number with 7 to 15 digits.";
    }
  }

  if (field === "message" && trimmedValue.length < 10) {
    return "Please enter at least 10 characters.";
  }

  if (field === "message" && trimmedValue.length > 1200) {
    return "Keep your message under 1,200 characters.";
  }

  return "";
}

export function validateContact(values) {
  return Object.fromEntries(
    contactFields
      .map((field) => [field, validateContactField(field, values[field])])
      .filter(([, error]) => error),
  );
}
