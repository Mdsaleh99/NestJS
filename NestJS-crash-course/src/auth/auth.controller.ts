import {
    Body,
    Controller,
    Get,
    Post,
    Request,
    UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from 'src/dto/registerUser.dto';
import { LoginDto } from 'src/dto/loginUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
    // authService: AuthService;
    // constructor(authService: AuthService) {
    //     this.authService = authService;
    // }
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService,
    ) {}
    @Post('register')
    async register(@Body() registerUserDto: RegisterDto) {
        // DTO: Data Transfer Object
        const token = await this.authService.registerUser(registerUserDto);
        return token;
    }

    @Post('login')
    async login(@Body() loginDto: LoginDto) {
        const token = await this.authService.loginUser(loginDto);
        return token;
    }

    @UseGuards(AuthGuard)
    @Get('/profile')
    async profile(@Request() req) {
        const userId = req.user.sub;
        const user = await this.userService.getUserById(userId)
        console.log(user);
        return user
    }
}
// DTO cycle: auth.controller -> auth.service -> user.service -> DB ->

// user.service -> auth.service -> auth.controller -> client
