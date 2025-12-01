export interface ContactFormData {
  firstName: string;
  familyName: string;
  phoneNumber: string;
  email?: string;
  bookForAnotherPerson: boolean;
  otherPersonFirstName?: string;
  otherPersonFamilyName?: string;
  otherPersonPhone?: string;
}