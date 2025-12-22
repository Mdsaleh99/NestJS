import { Module } from '@nestjs/common';
import { NoteService } from './note.service.js';
import { NoteController } from './note.controller.js';
import { PrismaService } from '../prisma.service.js';

@Module({
  controllers: [NoteController],
  providers: [NoteService, PrismaService],
})
export class NoteModule {}
