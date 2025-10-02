import { Inject, Injectable } from "@nestjs/common";
import type { IBookRepository } from "../repository/book.repository";
import { Book } from "../entities/book.entity";

@Injectable()
export class FindByAllBookUseCase
{
    constructor(
        @Inject("IBookRepository")
        private readonly bookRepository: IBookRepository
    ) {}

    execute(): Promise<Book[]>
    {
        return this.bookRepository.findAll()
    }
}