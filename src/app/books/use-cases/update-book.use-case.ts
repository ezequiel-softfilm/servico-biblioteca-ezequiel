import { ConflictException, Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { IBookRepository } from "../repository/book.repository";
import { UpdateBookDto } from "../dto/update-book.dto";
import { Book } from "../entities/book.entity";

@Injectable()
export class UpdateBookUseCase
{
    constructor(
        @Inject("IBookRepository")
        private bookRepository: IBookRepository
    ) {}

    async execute(id: string, dto: UpdateBookDto): Promise<Book>
    {
        try
        {
            const book = await this.bookRepository.findById(id)

            if(!book)
            {
                throw new NotFoundException("Livro não encontrado.")
            }

            if (dto.titulo !== undefined) book.titulo = dto.titulo;
            if (dto.autor !== undefined) book.autor = dto.autor;

            if (dto.category !== undefined)
            {
                if(book.category == dto.category)
                {
                    throw new ConflictException("Não é possível alterar o livro para a mesma categoria.")
                }
                book.category = dto.category;
            }
            if (dto.available !== undefined) book.available = dto.available;


            return await this.bookRepository.update(book)
        }
        catch(error)
        {
            if(error instanceof ConflictException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro atualizar o livro")
            }
        }
    }
}