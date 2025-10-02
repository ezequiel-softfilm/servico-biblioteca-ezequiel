import { IsEmail, IsEnum, IsNotEmpty, IsString, IsStrongPassword, MinLength } from "class-validator";
import { CursoUser } from "../entities/user.entity";

export class CreateUserDto
{
    @IsNotEmpty(
    {
        "message": "O Campo Nome é obrigatório."
    })
    @IsString()
    nome: string
    
    @IsNotEmpty(
    {
        "message": "O Campo E-mail é obrigatório."
    })
    @IsEmail({}, { message: "O e-mail informado não é válido." })
    email: string

    @IsStrongPassword()
    @MinLength(8,{ "message": "A senha deve ter pelo menos 6 caracteres." })
    password: string

    @IsNotEmpty(
    {
        "message": "O Campo Curso é obrigatório"
    })
    @IsEnum(CursoUser, { "message": "O Curso informado não existe" })
    curso: CursoUser
}
