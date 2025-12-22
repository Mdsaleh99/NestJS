import { Body, Controller, Post } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('api')
export class AuthController {
  // authService: AuthService;
  // constructor(authService: AuthService) {
  //   this.authService = authService;
  // }
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() requestDto: RegisterDto) {
    return this.authService.register(requestDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
