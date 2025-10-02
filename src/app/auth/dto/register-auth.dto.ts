import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from 'src/app/users/dto/create-user.dto';

export class RegisterAuthDto extends CreateUserDto {}
