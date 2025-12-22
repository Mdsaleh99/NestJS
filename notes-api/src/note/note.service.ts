import {
  Body,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto.js';
import { PrismaService } from '../prisma.service.js';
import { PrismaClientKnownRequestError } from '../../generated/prisma/internal/prismaNamespace.js';
import { UpdateNoteDto } from './dto/update-note.dto.js';

@Injectable()
export class NoteService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(@Body() createNoteDto: CreateNoteDto, userId: number) {
    return await this.prismaService.note.create({
      data: {
        title: createNoteDto.title,
        body: createNoteDto.body,
        userId,
      },
    });
  }

  async findAll(
    { skip, take }: { skip: number; take: number },
    userId: number,
  ) {
    const notes = await this.prismaService.note.findMany({
      skip, // skip is part of this findMany() function, which we get the value from query parameter
      take, // take is part of this findMany() function, which we get the value from query parameter
      where: {
        userId,
      },
    });
    return notes;
  }

  async findOne(id: number, userId: number) {
    const note = await this.prismaService.note.findFirst({ where: { id } });

    if (!note) {
      throw new NotFoundException('Not found.');
    }

    if (note?.userId !== userId) {
      throw new ForbiddenException('Not allowed!');
    }

    return note;
  }

  async update(id: number, updateNoteDto: UpdateNoteDto, userId: number) {
    const note = await this.prismaService.note.findFirst({
      where: { id },
    });

    if (!note) {
      throw new NotFoundException('Not found.');
    }

    if (note?.userId !== userId) {
      throw new ForbiddenException('Not allowed!');
    }

    const updated = await this.prismaService.note.update({
      where: {
        id,
      },
      data: updateNoteDto,
    });

    return updated;
  }

  async remove(id: number, userId: number) {
    try {
      return await this.prismaService.note.delete({ where: { id, userId } });
    } catch (err: unknown) {
      if (err instanceof PrismaClientKnownRequestError) {
        if (err.code === 'P2025') {
          throw new ForbiddenException();
        }
      }

      throw err;
    }
  }
}
