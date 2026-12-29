export interface IMessage {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status?: "new" | "read" | "replied";
}