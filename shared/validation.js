export function validate(input) {
  function text(key) {
    const value = input?.[key];
    return typeof value === 'string' ? value.trim() : '';
  }

  const data = {
    role: text('role'),
    fullName: text('fullName'),
    email: text('email').toLowerCase(),
    phone: text('phone'),
    group: text('group'),
  };
  const errors = {};
  const { role, fullName, email, phone, group } = data;
  const controlCharacters = /\p{Cc}/u;
  const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
  const phonePattern = /^\+?[\d ().-]+$/;
  const phoneLength = phone.replace(/\D/g, '').length;

  if (role !== 'student' && role !== 'teacher') {
    errors.role = 'Choose Student or Teacher.';
  }
  if (fullName.length < 2 || fullName.length > 80 ||
      !/\p{L}/u.test(fullName) || controlCharacters.test(fullName)) {
    errors.fullName = 'Enter a name with 2–80 characters and at least one letter.';
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (phone && (phone.length > 25 || !phonePattern.test(phone) ||
      phoneLength < 7 || phoneLength > 15)) {
    errors.phone = 'Enter a phone number with 7–15 digits.';
  }
  if (!group || group.length > 80 || controlCharacters.test(group)) {
    const fieldName = role === 'teacher' ? 'department' : 'class';
    errors.group = 'Enter a ' + fieldName + ' (1–80 characters).';
  }
  return { data, errors };
}
