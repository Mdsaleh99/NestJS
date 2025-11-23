import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { LoginDto } from 'src/dto/loginUser.dto';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(registerUserDto: RegisterDto) {
        // If you want to customize any specific error, you should catch it at the point where it occurs, modify it there, and then throw it again.
        // For example, in the code below, we have customized the duplicate email error in the same place where it was caught.
        try {
            return await this.userModel.create({
                fname: registerUserDto.fname,
                lname: registerUserDto.lname,
                email: registerUserDto.email,
                password: registerUserDto.password,
            });
        } catch (error: unknown) {
            const e = error as { code?: number };
            const DUPLICATE_KEY_ERROR_CODE = 11000;
            if (e.code === DUPLICATE_KEY_ERROR_CODE) {
                throw new ConflictException('Email already exists');
            }

            throw error;
        }
    }

    async findUserByEmail(LoginDto: LoginDto) {
        try {
            return await this.userModel.findOne({
                email: LoginDto.email,
            }).select("-password");
        } catch (error: unknown) {
            const e = error as Error;
            throw e;
        }
    }

    async getUserById(id: string) {
        return await this.userModel.findById(id).select("-password")
    }
}
