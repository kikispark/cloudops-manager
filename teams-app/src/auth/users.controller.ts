import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';
import { JwtAuthGuard } from '../jwt-auth-guard/jwt-auth-guard.guard.js';
import { JwtAdminGuard } from '../jwt-admin-guard/jwt-admin-guard.guard.js';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  async getProfile(@Req() req: any) {
    const res = await this.usersService.getUserById(req.user.userId);
    return { user: res };
  }

  @Put('profile')
  async updateProfile(@Req() req: any, @Body() body: UpdateProfileDto) {
    const res = await this.usersService.updateProfile(
      req.user.userId,
      body.fullName,
    );
    return { message: 'Profile updated successfully', user: res };
  }

  @UseGuards(JwtAdminGuard)
  @Get('all')
  async getAllUsers() {
    const res = await this.usersService.getAllUsers();
    return { users: res };
  }

  @UseGuards(JwtAdminGuard)
  @Put('role/:id')
  async updateRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateRoleDto,
    @Req() req: any,
  ) {
    const res = await this.usersService.updateRole(
      id,
      body.role,
      req.user.userId,
    );
    return { message: 'Role updated successfully', user: res };
  }
}