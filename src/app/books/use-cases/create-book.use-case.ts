import { Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import type { IBookRepository } from "../repository/book.repository";
import { CreateBookDto } from "../dto/create-book.dto";
import { Book } from "../entities/book.entity";

@Injectable()
export class CreateBookUseCase
{
    constructor(
        @Inject("IBookRepository")
        private bookRepository: IBookRepository
    ) {}

    async execute(dto: CreateBookDto): Promise<Book>
    {
        try
        {
            const book = new Book()

            book.titulo = dto.titulo
            book.category = dto.category
            book.autor = dto.autor

            return await this.bookRepository.create(book)
        }
        catch(error)
        {
            throw new InternalServerErrorException("Erro ao criar livro." + error)
        }
    }
}