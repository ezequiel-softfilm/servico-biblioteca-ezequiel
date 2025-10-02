import { Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { IBookRepository } from "../repository/book.repository";
import { Book } from "../entities/book.entity";

@Injectable()
export class FindByIdBookUseCase
{
    constructor(
        @Inject("IBookRepository")
        private bookRepository: IBookRepository
    ) {}

    execute(id: string): Promise<Book | null>
    {
        try
        {
            const book = this.bookRepository.findById(id)

            if(!book)
            {
                throw new NotFoundException("Livro não encontrado.")
            }

            return book
        }
        catch(error)
        {
            if(error instanceof NotFoundException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao encontrar livro.")
            }
        }
    }
}