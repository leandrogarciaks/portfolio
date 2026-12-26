export type ContactField = "name" | "email" | "message";

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export type ContactValidationErrors = Partial<Record<ContactField, string>>;

export interface ContactValidationResult {
  valid: boolean;
  values: ContactFormValues;
  errors: ContactValidationErrors;
}

export const CONTACT_FIELD_LIMITS = {
  name: 80,
  email: 254,
  message: 2000,
} as const;

const REQUIRED_MESSAGES: Record<ContactField, string> = {
  name: "Ingresá tu nombre.",
  email: "Ingresá tu email.",
  message: "Escribí tu mensaje.",
};

const LENGTH_MESSAGES: Record<ContactField, string> = {
  name: "El nombre no puede superar los 80 caracteres.",
  email: "El email no puede superar los 254 caracteres.",
  message: "El mensaje no puede superar los 2000 caracteres.",
};

const DISALLOWED_ANGLE_BRACKETS_MESSAGE = "No uses los caracteres < o >.";
const DISALLOWED_CONTROL_CHARACTERS_MESSAGE =
  "El texto contiene caracteres no permitidos.";
const DISALLOWED_SCHEMES_MESSAGE =
  "No se permiten enlaces con esquemas como javascript:, data: o vbscript:.";
const INVALID_EMAIL_MESSAGE = "Ingresá un email válido.";

const ANGLE_BRACKETS_PATTERN = /[<>]/;
const DISALLOWED_SCHEMES_PATTERN = /(?:javascript|data|vbscript)\s*:/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function hasControlCharacters(value: string, allowNewline: boolean): boolean {
  for (const character of value) {
    if (allowNewline && character === "\n") continue;
    const code = character.charCodeAt(0);
    if (code <= 0x1f || code === 0x7f) return true;
  }
  return false;
}

function validateDisallowedContent(
  value: string,
  allowNewline: boolean,
): string | undefined {
  if (ANGLE_BRACKETS_PATTERN.test(value)) {
    return DISALLOWED_ANGLE_BRACKETS_MESSAGE;
  }

  if (hasControlCharacters(value, allowNewline)) {
    return DISALLOWED_CONTROL_CHARACTERS_MESSAGE;
  }

  if (DISALLOWED_SCHEMES_PATTERN.test(value)) {
    return DISALLOWED_SCHEMES_MESSAGE;
  }

  return undefined;
}

function validateField(
  field: ContactField,
  value: string,
): string | undefined {
  if (value.length === 0) {
    return REQUIRED_MESSAGES[field];
  }

  if (value.length > CONTACT_FIELD_LIMITS[field]) {
    return LENGTH_MESSAGES[field];
  }

  const contentError = validateDisallowedContent(value, field === "message");
  if (contentError) {
    return contentError;
  }

  if (field === "email" && !EMAIL_PATTERN.test(value)) {
    return INVALID_EMAIL_MESSAGE;
  }

  return undefined;
}

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationResult {
  const trimmedValues: ContactFormValues = {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };

  const errors: ContactValidationErrors = {};

  for (const field of Object.keys(trimmedValues) as ContactField[]) {
    const error = validateField(field, trimmedValues[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: trimmedValues,
    errors,
  };
}
