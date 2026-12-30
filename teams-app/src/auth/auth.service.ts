import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UserEntity } from './entities/user.entity.js';
import { Role } from './generics/role.enum.js';
import { SignupDto } from './dto/signup.dto.js';
import { JwtService } from '@nestjs/jwt';
import { SigninDto } from './dto/signin.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly jwtService: JwtService,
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


    async signIn(credentials: SigninDto) {
    const user = await this.userRepo.findOne({
      where: { email: credentials.email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(credentials.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.jwtService.sign({ id: user.id });
  }
}
