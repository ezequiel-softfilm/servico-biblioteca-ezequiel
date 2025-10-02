import { IsEnum, IsNotEmpty } from "class-validator";
import { CursoUser } from "../entities/user.entity";

export class UpdateCursoUserDto
{
    @IsNotEmpty(
    {
        "message": "O Campo Curso é obrigatório"
    })
    @IsEnum(CursoUser, { "message": "O Curso informado não existe" })
    curso: CursoUser
}