const BLOCKED_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "fastmail.com",
  "gmx.com",
  "gmx.net",
  "zoho.com",
  "yandex.com",
  "yandex.ru",
  "mail.com",
  "msn.com",
  "hey.com",
  "comcast.net",
  "verizon.net",
  "att.net",
  "sbcglobal.net",
  "rocketmail.com",
  "yahoo.co.uk",
  "yahoo.in",
  "outlook.in",
  "outlook.co",
  "live.co.uk",
  "hotmail.co.uk",
  "hotmail.com.br",
  "hotmail.fr",
  "icloud.co",
]);

export const getEmailError = (
  value: string,
  requiredMessage = "Email is required."
) => {
  const trimmed = value.trim();
  if (!trimmed) return requiredMessage;
  if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(trimmed))
    return "Enter a valid email address.";
  if (trimmed.includes("..")) return "Enter a valid email address.";
  const [localPart = "", domain = ""] = trimmed.split("@");
  if (hasConsecutiveAlphabetSequence(localPart, 3))
    return "Email address cannot contain 3 consecutive letters.";
  if (BLOCKED_DOMAINS.has(domain.toLowerCase()))
    return "Please use your work email.";
  if (
    domain.startsWith(".") ||
    domain.endsWith(".") ||
    domain.startsWith("-") ||
    domain.endsWith("-") ||
    domain.includes(".-") ||
    domain.includes("-.")
  )
    return "Enter a valid email address.";
  return "";
};

export const isEmailValid = (value: string) =>
  getEmailError(value, "Email is required.") === "";

const hasConsecutiveAlphabetSequence = (value: string, length = 3) => {
  const chars = value.toLowerCase();
  let run = 1;
  for (let i = 1; i < chars.length; i += 1) {
    const prev = chars.charCodeAt(i - 1);
    const curr = chars.charCodeAt(i);
    const isPrevLetter = prev >= 97 && prev <= 122;
    const isCurrLetter = curr >= 97 && curr <= 122;
    if (isPrevLetter && isCurrLetter && curr === prev + 1) {
      run += 1;
      if (run >= length) return true;
    } else {
      run = 1;
    }
  }
  return false;
};
