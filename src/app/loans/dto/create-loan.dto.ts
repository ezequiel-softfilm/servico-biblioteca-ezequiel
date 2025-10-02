import { IsNotEmpty, IsString } from "class-validator";

export class CreateLoanDto
{
    @IsNotEmpty({ "message": "O Campo Livro é obrigatório"})
    @IsString()
    id_livro: string

    @IsNotEmpty({ "message": "O Campo Usuário é obrigatório"})
    @IsString()
    id_usuario: string
}
