import { Inject, Injectable } from "@nestjs/common";
import type { ILoanRepository } from "../repository/loan.repository";
import { Loan } from "../entities/loan.entity";

@Injectable()
export class FindAllLoanUseCase
{
    constructor(
        @Inject("ILoanRepository")
        private readonly loanRepository: ILoanRepository
    ) {}

    execute(): Promise<Loan[]>
    {
        return this.loanRepository.findAll()
    }
}