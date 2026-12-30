import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UserEntity } from './entities/user.entity.js';
import { Role } from './generics/role.enum.js';
import { SignupDto } from './dto/signup.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}

  async signUp(newUser: SignupDto) {
    const existing = await this.userRepo.findOne({
      where: { email: newUser.email },
      withDeleted: true,
    });
    if (existing) {
      throw new ConflictException(`Email "${newUser.email}" is already used`);
    }

    const count = await this.userRepo.count();
    const role = count === 0 ? Role.ADMIN : Role.VIEWER;

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(newUser.password, salt);

    const user = this.userRepo.create({
      ...newUser,
      password: hashedPassword,
      salt: salt,
      role: role,
    });
    const saved = await this.userRepo.save(user);

    return {
      id: saved.id,
      email: saved.email,
      fullName: saved.fullName,
      role: saved.role,
    };
  }
}
