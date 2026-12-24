export type ServiceSubject =
  | "Web Development"
  | "Mobile App Development"
  | "UI/UX Design"
  | "Digital Marketing"
  | "SEO & Analytics"
  | "Cloud & DevOps"
  | "Cybersecurity";

export interface IService {
  subject: ServiceSubject;
  title: string;
  icon: string;
  image: string;
  description: string;
  details?: string;
}
