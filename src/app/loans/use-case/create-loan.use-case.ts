import { ConflictException, Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { ILoanRepository } from "../repository/loan.repository";
import { CreateLoanDto } from "../dto/create-loan.dto";
import { Loan, StatusLoan } from "../entities/loan.entity";
import type { IBookRepository } from "src/app/books/repository/book.repository";
import type { IUserRepository } from "src/app/users/repository/user.repository";
import axios from "axios";

@Injectable()
export class CreateLoanUseCase
{
    constructor(
        @Inject("ILoanRepository")
        private loanRepository: ILoanRepository,

        @Inject("IBookRepository")
        private bookRepository: IBookRepository,

        @Inject("IUserRepository")
        private userRepository: IUserRepository
    ) {}

    async execute(dto: CreateLoanDto): Promise<Loan>
    {
        try
        {
            const user = await this.userRepository.findById(dto.id_usuario)
            
            if(!user)
            {
                throw new NotFoundException("Usuário não encontrado.")
            }

            const book = await this.bookRepository.findById(dto.id_livro)

            if(!book || book.available === false)
            {
                throw new NotFoundException("Livro não encontrado ou já emprestado.")
            }

            const existingLoan = await this.loanRepository.findByBookId(dto.id_livro)

            if(existingLoan?.status === StatusLoan.Ativo)
            {
                throw new ConflictException("Não é possível emprestar este livro, ele já se encontra emprestado para outro usuário")
            }

            const loan = new Loan()
            loan.id_livro = dto.id_livro
            loan.id_usuario = dto.id_usuario

            book.available = false
            await this.bookRepository.update(book)

            try {
                await axios.post(
                    "http://localhost:3001/mail/send",
                    {
                        to: user.email,
                        subject: "Bem-vindo à plataforma!",
                        html: `<h1>Olá, ${user.nome}!</h1><p> o livro ${book.autor} foi emprestado com sucesso 🎉</p>`,
                        text: `Olá, ${user.nome}! o livro ${book.autor} foi emprestado com sucesso.`
                    }
                );
            } 
            catch (emailError)
            {
                console.error("Erro ao chamar a API de e-mail:", emailError.message);
            }

            return await this.loanRepository.create(loan)
        }
        catch(error)
        {
            if(error instanceof NotFoundException || error instanceof ConflictException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao emprestar o livro")
            }

        }
    }
}