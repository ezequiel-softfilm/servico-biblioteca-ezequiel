import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Loan } from "../entities/loan.entity";
import { Repository } from "typeorm";

export interface ILoanRepository
{
    create(loan: Loan): Promise<Loan>
    update(loan: Loan): Promise<Loan>
    findAll(): Promise<Loan[]>
    findById(id: string): Promise<Loan | null>
    findByBookId(id_livro: string): Promise<Loan | null>
    findByUserId(id_usuario: string): Promise<Loan | null>
    delete(id: string): Promise<void>
}

@Injectable()
export class LoanRepository implements ILoanRepository
{
    constructor(
        @InjectRepository(Loan)
        private readonly repo: Repository<Loan>
    ) {}

    async create(loan: Loan): Promise<Loan>
    {
        const entity = this.repo.create(loan)
        return await this.repo.save(entity)
    }

    async update(loan: Loan): Promise<Loan>
    {
        await this.repo.save(loan)
        return this.findById(loan.id) as Promise<Loan>
    }

    findAll(): Promise<Loan[]>
    {
        return this.repo.find()
    }

    findById(id: string): Promise<Loan | null>
    {
        return this.repo.findOne({ where: { id }})
    }

    findByBookId(id_livro: string): Promise<Loan | null>
    {
        return this.repo.findOne({ where: { id_livro }})
    }

    findByUserId(id_usuario: string): Promise<Loan | null>
    {
        return this.repo.findOne({ where: { id_usuario }})
    }

    async delete(id: string): Promise<void>
    {
        await this.repo.softDelete(id)
    }
}