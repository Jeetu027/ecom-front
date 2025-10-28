export type UserRole = "user" | "admin";

export interface UserType {
  id: string;
  name: string;
  email: string;
  password: string;
  created_at?: Date;
  contact_no?: string;
  role: UserRole;
  profile_img?: string;
}
