// import { PartialType } from '@nestjs/mapped-types';
import { PartialType } from '@nestjs/swagger';
import { CreateNoteDto } from './create-note.dto.js';

// export class UpdateNoteDto extends PartialType(CreateNoteDto) {}
export class UpdateNoteDto extends PartialType(CreateNoteDto) {} // here PartialType imported from swagger because to show these dto property in swagger notes api docs
