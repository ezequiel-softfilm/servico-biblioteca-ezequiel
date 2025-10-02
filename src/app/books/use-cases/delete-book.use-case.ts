import { Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { IBookRepository } from "../repository/book.repository";

@Injectable()
export class DeleteBookUseCase
{
    constructor(
        @Inject("IBookRepository")
        private bookRepository: IBookRepository
    ) {}

    async execute(id: string): Promise<void>
    {
        try
        {
            const book = await this.bookRepository.findById(id)

            if(!book)
            {
                throw new NotFoundException("Livro não encontrado.")
            }

            await this.bookRepository.delete(id)
        }
        catch(error)
        {
            if(error instanceof NotFoundException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao excluir livro.")
            }
        }
    }
}