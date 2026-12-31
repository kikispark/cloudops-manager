import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { UserEntity } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './generics/role.enum.js';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}

  async getAllUsers() {
    return await this.userRepo.find({
      select: { id: true, email: true, fullName: true, role: true },
      order: { id: 'ASC' },
    });
  }
  async getUserById(id: number) {
    const user = await this.userRepo.findOne({
      select: { id: true, email: true, fullName: true, role: true },
      where: { id: id },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }
  async updateProfile(id: number, fullName: string) {
    await this.userRepo.update({ id: id }, { fullName: fullName });
    return await this.getUserById(id);
  }
  async updateRole(id: number, role: Role, connectedUSerId: number) {
    if (id === connectedUSerId) {
      throw new ForbiddenException('You cannot change your own role');
    }
    await this.getUserById(id);
    await this.userRepo.update({ id: id }, { role: role });
    return await this.getUserById(id);
  }
}
