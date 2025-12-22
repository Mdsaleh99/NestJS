import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../auth/dto/register.dto.js';
import { PrismaService } from '../prisma.service.js';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}
  async getUserByEmail(email: string) {
    return await this.prismaService.user.findFirst({ where: { email } });
  }

  async createUser(registerDto: RegisterDto) {
    return await this.prismaService.user.create({
      data: registerDto,
    });
  }
}
