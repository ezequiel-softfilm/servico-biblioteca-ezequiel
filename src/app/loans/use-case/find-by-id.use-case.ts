import { Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { ILoanRepository } from "../repository/loan.repository";
import { Loan } from "../entities/loan.entity";

@Injectable()
export class FindByIdLoanUseCase
{
    constructor(
        @Inject("ILoanRepository")
        private readonly loanRepository: ILoanRepository
    ) {}

    execute(id: string): Promise<Loan | null>
    {
        try
        {
            const loan = this.loanRepository.findById(id)

            if(!loan)
            {
                throw new NotFoundException("Empréstimo não encontrado.")
            }

            return loan
        }
        catch(error)
        {
            if(error instanceof NotFoundException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao procurar livro")
            }
        }
    }
}
