import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Role } from '../auth/generics/role.enum.js';

@Injectable()
export class JwtDevopsGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const role = request.user.userRole;
    return role === Role.ADMIN || role === Role.DEVOPS;
  }
}
