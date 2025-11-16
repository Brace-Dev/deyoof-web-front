export interface AuthFormProps {
  type: "login" | "otp" | "reset" | "forget";
  setType: (type: "login" | "otp" | "reset" | "forget") => void;
}
