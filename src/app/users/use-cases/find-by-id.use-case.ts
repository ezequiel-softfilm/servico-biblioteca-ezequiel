import { Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { IUserRepository } from "../repository/user.repository";
import { User } from "../entities/user.entity";

@Injectable()
export class FindByIdUserUseCase
{
    constructor(
        @Inject("IUserRepository")
        private userRepository: IUserRepository
    ) {}

    execute(id: string): Promise<User | null>
    {
        try
        {    
            const user = this.userRepository.findById(id)
            if(!user)
            {
                throw new NotFoundException("Usuário não encontrado.")
            }
            
            return user
        }
        catch(error)
        {
            if(error instanceof NotFoundException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao encontrar usuário.")
            }
        }
    }
}