import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { SigninDto } from './dto/signin.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() body: SignupDto) {
    const res = await this.authService.signUp(body);
    return { message: 'User created successfully', user: res };
  }
  @HttpCode(200)
  @Post('signin')
  async signin(@Body() body: SigninDto) {
    const token = await this.authService.signIn(body);
    return { message: 'User signed in successfully', access_token: token };
  }
}
