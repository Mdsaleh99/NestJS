import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Role } from '../user.types';

// https://docs.nestjs.com/techniques/mongodb
export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
    @Prop({ required: true, trim: true })
    fname: string;

    @Prop({ required: true, trim: true })
    lname: string;

    @Prop({ required: true, unique: true, trim: true })
    email: string;

    @Prop({ required: true, trim: true })
    password: string;

    @Prop({ default: Role.Student })
    role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
