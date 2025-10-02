import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BookRepository } from './repository/book.repository';
import { Book } from './entities/book.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateBookUseCase } from './use-cases/create-book.use-case';
import { UpdateBookUseCase } from './use-cases/update-book.use-case';
import { FindByAllBookUseCase } from './use-cases/find-by-all.use-case';
import { FindByIdBookUseCase } from './use-cases/find-by-id.use-case';
import { DeleteBookUseCase } from './use-cases/delete-book.use-case';

@Module({
    imports:
    [
        TypeOrmModule.forFeature([Book])
    ],
    controllers: [BooksController],
    providers:
    [
        {
            provide: "IBookRepository",
            useClass: BookRepository
        },
        CreateBookUseCase,
        UpdateBookUseCase,
        FindByAllBookUseCase,
        FindByIdBookUseCase,
        DeleteBookUseCase,
    ],
    exports: ["IBookRepository"]
})
export class BooksModule {}
