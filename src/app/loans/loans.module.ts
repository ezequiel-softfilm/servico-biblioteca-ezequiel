import { Module } from '@nestjs/common';
import { LoansController } from './loans.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Loan } from './entities/loan.entity';
import { LoanRepository } from './repository/loan.repository';
import { Book } from '../books/entities/book.entity';
import { User } from '../users/entities/user.entity';
import { UsersModule } from '../users/users.module';
import { BooksModule } from '../books/books.module';
import { CreateLoanUseCase } from './use-case/create-loan.use-case';
import { ReturnLoanUseCase } from './use-case/return-loan.use-case';
import { FindAllLoanUseCase } from './use-case/find-all.use-case';
import { FindByIdLoanUseCase } from './use-case/find-by-id.use-case';

@Module({
    imports:
    [
        TypeOrmModule.forFeature([Loan, Book, User]),
        UsersModule,
        BooksModule
    ],
    controllers: [LoansController],
    providers:
    [
        {
            provide: "ILoanRepository",
            useClass: LoanRepository
        },
        CreateLoanUseCase,
        ReturnLoanUseCase,
        FindAllLoanUseCase,
        FindByIdLoanUseCase
    ],
})

export class LoansModule {}
