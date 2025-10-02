import { IsEmail, IsNotEmpty, IsStrongPassword, MinLength } from "class-validator";

export class LoginAuthDto
{
    @IsNotEmpty({ message: "E-mail é obrigatório" })
    @IsEmail({}, { message: "Email inválido"})
    email:string

    @IsStrongPassword()
    @MinLength(8,{ "message": "A senha deve ter pelo menos 6 caracteres." })
    @IsNotEmpty({ message: "Senha é obrigatório" })
    password: string
}
