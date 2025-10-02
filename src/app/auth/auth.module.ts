import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { LoginUseCase } from './use-cases/login.use-case';
import { AuthRepository } from './repository/auth.repository';
import { ValidateUserUseCase } from './use-cases/validate-user.use-case';
import { UserRepository } from '../users/repository/user.repository';
import { JwtStrategy } from './jwt.strategy';
import { RegisterUserUseCase } from './use-cases/register-user.use-case';
import { UsersModule } from '../users/users.module';
import { User } from '../users/entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
    imports:
    [
        PassportModule,
        ConfigModule,
        JwtModule.registerAsync({
            global: true,
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_SECRET'),
                signOptions: { expiresIn: '1h' },
            }),
        }),
        TypeOrmModule.forFeature([User]),
        UsersModule
    ],
    controllers: [AuthController],
    providers:
    [
        {
            provide: "IUserRepository",
            useClass: UserRepository
        },
        {
            provide: "IAuthRepository",
            useClass: AuthRepository,
        },
        JwtStrategy,
        LoginUseCase, 
        ValidateUserUseCase,
        RegisterUserUseCase
    ],
    exports: [LoginUseCase],
})
export class AuthModule {}
