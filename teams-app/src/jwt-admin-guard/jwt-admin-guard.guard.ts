import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Role } from '../auth/generics/role.enum.js';

@Injectable()
export class JwtAdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    return request.user.userRole === Role.ADMIN;
  }
}