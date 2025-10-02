import { Inject, Injectable } from "@nestjs/common";
import type { IUserRepository } from "../repository/user.repository";
import { User } from "../entities/user.entity";

@Injectable()
export class FindAllUserUseCase
{
    constructor(
        @Inject("IUserRepository")
        private userRepository: IUserRepository
    ){}

    execute(): Promise<User[]>
    {
        return this.userRepository.findAll()
    }
}