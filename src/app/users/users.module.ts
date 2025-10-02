import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UserRepository } from './repository/user.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { CreateUserUseCase } from './use-cases/create-user.use-case';
import { UpdateUserUseCase } from './use-cases/update-user.use-case';
import { UpdateCursoUserUseCase } from './use-cases/update-curso-user.use-case';
import { FindAllUserUseCase } from './use-cases/find-all-user.use-case';
import { FindByIdUserUseCase } from './use-cases/find-by-id.use-case';
import { DeleteUserUseCase } from './use-cases/delete-user.use-case';

@Module({
    imports:
    [
        TypeOrmModule.forFeature([User])
    ],
    controllers: [UsersController],
    providers: [
        {
            provide: "IUserRepository",
            useClass: UserRepository
        },
        CreateUserUseCase,
        UpdateUserUseCase,
        UpdateCursoUserUseCase,
        FindAllUserUseCase,
        FindByIdUserUseCase,
        DeleteUserUseCase,
    ],
    exports: ["IUserRepository"]
})
export class UsersModule {}
