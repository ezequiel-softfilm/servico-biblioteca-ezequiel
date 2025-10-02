import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { CategoryBook } from "../entities/book.entity";

export class CreateBookDto
{
    @IsNotEmpty({"message": "O Campo Título é obrigatório"})
    @IsString()
    titulo: string

    @IsNotEmpty({"message": "O Campo Autor é obrigatório"})
    @IsString()
    autor: string

    @IsNotEmpty({"message": "O Campo Categoria é obrigatório"})
    @IsEnum(CategoryBook, {"message": "A Categoria informada não existe"})
    category: CategoryBook
}
