export interface IProject {
  title: string;
  slug?: string;
  category: string;
  client?: string;
  date?: string;
  website?: string;
  image: string;
  description: string;
  details?: string;
  createdAt?: Date;
  updatedAt?: Date;
}