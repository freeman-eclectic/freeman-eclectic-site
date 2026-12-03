const ADDRESS = "info@freeman-eclectic.com";

export const plainMail = `mailto:${ADDRESS}`;
export const EMAIL = ADDRESS;

function mailWithSubject(subject: string) {
  return `${plainMail}?subject=${encodeURIComponent(subject)}`;
}

export const productMail = mailWithSubject("Product inquiry");
export const productMailFor = (name: string) => mailWithSubject(`Product inquiry: ${name}`);
export const customMail = mailWithSubject("Custom work quote");
export const retailerMail = mailWithSubject("Retailer inquiry");
