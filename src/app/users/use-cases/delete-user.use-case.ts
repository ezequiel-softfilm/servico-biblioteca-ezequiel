import { Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { IUserRepository } from "../repository/user.repository";
import { StatusUser } from "../entities/user.entity";

@Injectable()
export class DeleteUserUseCase
{
    constructor(
        @Inject("IUserRepository")
        private userRepository: IUserRepository
    ) {}

    async execute(id: string): Promise<void>
    {
        try
        {
            const user = await this.userRepository.findById(id)
            if(!user)
            {
                throw new NotFoundException("Usuário não encontrado.")
            }

            user.status = StatusUser.Inativo

            await this.userRepository.update(user)
            
            await this.userRepository.delete(id)
        }
        catch(error)
        {
            if(error instanceof NotFoundException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao excluir usuário")
            }
        }
    }
}