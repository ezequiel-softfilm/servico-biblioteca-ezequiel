import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Book } from "../entities/book.entity";
import { Repository } from "typeorm";

export interface IBookRepository
{
    create(book: Book): Promise<Book>
    update(book: Book): Promise<Book>
    findAll(): Promise<Book[]>
    findById(id: string): Promise<Book | null>
    delete(id: string): Promise<void>
}

@Injectable()
export class BookRepository implements IBookRepository
{
    constructor(
        @InjectRepository(Book)
        private readonly repo: Repository<Book>
    ) {}

    async create(book: Book): Promise<Book>
    {
        const entity = this.repo.create(book)
        return await this.repo.save(entity)
    }

    async update(book: Book): Promise<Book>
    {
        await this.repo.save(book)
        return this.findById(book.id) as Promise<Book>
    }

    findAll(): Promise<Book[]>
    {
        return this.repo.find()
    }

    findById(id: string): Promise<Book | null>
    {
        return this.repo.findOne({ where: { id }})
    }

    async delete(id: string): Promise<void>
    {
        await this.repo.softDelete(id)
    }
}