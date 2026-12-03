// Expected validation / confirmation texts (regex so small wording changes do not break tests)
export const MSG = {
  blank: /may not be blank/i,
  nameBlank: /Name may not be blank/i,
  phoneBlank: /Phone may not be blank/i,
  subjectBlank: /Subject may not be blank/i,
  messageBlank: /Message may not be blank/i,
  emailInvalid: /well-formed email address/i,
  phoneLength: /Phone must be between 11 and 21 characters/i,
  subjectLength: /Subject must be between 5 and 100 characters/i,
  messageLength: /Message must be between 20 and 2000 characters/i,
  contactSuccess: /Thanks for getting in touch/i,
};
