import { Inject, Injectable } from "@nestjs/common";
import { User } from "src/app/users/entities/user.entity";
import type { IUserRepository } from "src/app/users/repository/user.repository";
import * as bcrypt from 'bcrypt'

export interface IAuthRepository
{
    loginUser(email: string, password: string): Promise<User | null>
    validateUser(id: string): Promise<User | null>
}

@Injectable()
export class AuthRepository implements IAuthRepository
{
    constructor(
        @Inject("IUserRepository")
        private readonly userRepository: IUserRepository
    ) {}

    async loginUser(email: string, password: string): Promise<User | null>
    {
        const user = await this.userRepository.findByEmail(email)
        if (!user) return null

        const passwordValid = await bcrypt.compare(password, user.password)
        if (!passwordValid) return null

        return user
    }

    async validateUser(id: string): Promise<User | null>
    {
        return await this.userRepository.findById(id)    
    }
}