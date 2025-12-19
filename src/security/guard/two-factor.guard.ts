import { AuthGuard } from "@nestjs/passport";

export class JwtTwoFactorGuard extends AuthGuard('jwt-2fa') {}
