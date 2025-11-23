import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { RegisterDto } from 'src/dto/registerUser.dto';
import { UserService } from 'src/user/user.service';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from 'src/dto/loginUser.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ) {}
    async registerUser(registerUserDto: RegisterDto) {
        // console.log(registerUserDto);
        const saltRounds = 10;
        const hash = await bcrypt.hash(registerUserDto.password, saltRounds);
        const user = await this.userService.createUser({
            ...registerUserDto,
            password: hash,
        });

        const payload = { sub: user._id, role: user.role };
        const token = await this.jwtService.signAsync(payload);

        return { access_token: token };
    }

    async loginUser(loginUserDto: LoginDto) {
        const user = await this.userService.findUserByEmail(loginUserDto);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        const isPasswordValid = await bcrypt.compare(
            loginUserDto.password,
            user.password,
        );

        if (!isPasswordValid) {
            throw new BadRequestException('Email or password is incorrect');
        }

        const payload = { sub: user._id, role: user.role };
        const token = await this.jwtService.signAsync(payload);

        return { access_token: token };
    }
}
