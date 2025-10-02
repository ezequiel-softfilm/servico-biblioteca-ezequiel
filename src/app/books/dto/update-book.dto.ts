import { PartialType } from '@nestjs/mapped-types';
import { CreateBookDto } from './create-book.dto';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateBookDto extends PartialType(CreateBookDto)
{
    @IsOptional()
    @IsBoolean({"message": "O Campo Disponível deve ser do tipo boolean"})
    available: boolean
}
