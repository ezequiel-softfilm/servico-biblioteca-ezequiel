import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../entities/user.entity";
import { Repository } from "typeorm";

export interface IUserRepository
{
    create(user: User): Promise<User>
    update(user: User): Promise<User>
    findAll(): Promise<User[]>
    findById(id: string): Promise<User | null>
    findByEmail(email: string): Promise<User | null>
    delete(id: string): Promise<void>
}

@Injectable()
export class UserRepository implements IUserRepository
{
    constructor
    (
        @InjectRepository(User)
        private readonly repo: Repository<User>
    ) {}

    async create(user: User): Promise<User>
    {
        const entity = this.repo.create(user)
        return await this.repo.save(entity)
    }

    async update(user: User): Promise<User>
    {
        await this.repo.save(user)
        return this.findById(user.id) as Promise<User>
    }

    findAll(): Promise<User[]>
    {
        return this.repo.find()
    }

    findById(id: string): Promise<User | null>
    {
        return this.repo.findOne({ where: { id } })
    }

    findByEmail(email: string): Promise<User | null>
    {
        return this.repo.findOne({ where: { email } })
    }

    async delete(id: string): Promise<void>
    {
        await this.repo.softDelete(id)
    }
}