import { UserRole } from "src/users/dto";

export class JwtPayload {
  sub: number;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
}
