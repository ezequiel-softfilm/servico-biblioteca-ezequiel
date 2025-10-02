import { Inject, Injectable } from "@nestjs/common";
import type { IUserRepository } from "src/app/users/repository/user.repository";

@Injectable()
export class ValidateUserUseCase
{
    constructor(
        @Inject("IUserRepository")
        private readonly userRepository: IUserRepository
    ) {}

    async execute(id: string)
    {
        return this.userRepository.findById(id)
    }
}