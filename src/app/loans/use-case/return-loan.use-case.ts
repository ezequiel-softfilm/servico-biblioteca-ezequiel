import { ConflictException, Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { ILoanRepository } from "../repository/loan.repository";
import { ReturnLoanDto } from "../dto/return-loan.dto";
import { StatusLoan } from "../entities/loan.entity";
import type { IBookRepository } from "src/app/books/repository/book.repository";

@Injectable()
export class ReturnLoanUseCase
{
    constructor(
        @Inject("ILoanRepository")
        private loanRepository: ILoanRepository,

        @Inject("IBookRepository")
        private bookRepository: IBookRepository
    ) {}

    async execute(dto: ReturnLoanDto): Promise<void>
    {
        try
        {
            const loan = await this.loanRepository.findById(dto.id)

            if(!loan || loan.status === StatusLoan.Devolvido)
            {
                throw new ConflictException("Livro já devolvido ou não encontrado.")
            }

            const book = await this.bookRepository.findById(loan.id_livro);

            if(!book)
            {
                throw new NotFoundException("Livro associado ao empréstimo não encontrado.");
            }

            book.available = true

            await this.bookRepository.update(book)

            loan.status = StatusLoan.Devolvido

            await this.loanRepository.update(loan)

            await this.loanRepository.delete(loan.id)
        }
        catch(error)
        {
            if(error instanceof ConflictException || error instanceof NotFoundException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao devolver livro.")
            }
        }
    }
}