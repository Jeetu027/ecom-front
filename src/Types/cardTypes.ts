import type { UserRole } from "../API/User/user.types";

export interface CardType {
  name: string;
  imgsrc: string;
  price: number;
  role?: UserRole;
}
