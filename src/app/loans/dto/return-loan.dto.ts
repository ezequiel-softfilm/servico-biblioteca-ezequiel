import { IsNotEmpty, IsString } from "class-validator";

export class ReturnLoanDto
{
    @IsNotEmpty({ "message": "O Campo Id é obrigatório"})
    @IsString()
    id: string
}
