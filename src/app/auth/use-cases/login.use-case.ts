import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import type { IAuthRepository } from "../repository/auth.repository";
import { JwtService } from "@nestjs/jwt";
import { LoginAuthDto } from "../dto/login.dto";
import { User } from "src/app/users/entities/user.entity";

@Injectable()
export class LoginUseCase
{
    constructor(
        @Inject("IAuthRepository")
        private readonly authRepository: IAuthRepository,
        private readonly jwtService: JwtService
    ) {}

    async execute(dto: LoginAuthDto): Promise<{ accessToken: string }>
    {
        const user: User | null = await this.authRepository.loginUser(dto.email, dto.password)

        if(!user)
        {
            throw new UnauthorizedException("E-mail ou senha inválidos")
        }

        const payload = {sub: user.id, email: user.email}
        const accessToken = await this.jwtService.signAsync(payload)

        return { accessToken }
    }
}