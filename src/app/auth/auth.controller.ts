import { Body, Controller, Get, Inject, Injectable, Post, Req, UseGuards } from '@nestjs/common';
import { LoginAuthDto } from './dto/login.dto';
import { LoginUseCase } from './use-cases/login.use-case';
import { ValidateUserUseCase } from './use-cases/validate-user.use-case';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { RegisterUserUseCase } from './use-cases/register-user.use-case';
import { JwtAuthGuard } from './jwt-auth.guards';

@Controller('auth')
export class AuthController
{
    @Inject(LoginUseCase)
    private readonly loginUseCase: LoginUseCase

    @Inject(ValidateUserUseCase)
    private readonly validateUserUseCase: ValidateUserUseCase

    @Inject(RegisterUserUseCase)
    private readonly registerUserUseCase: RegisterUserUseCase

    @Post("register")
    register(@Body() dto: RegisterAuthDto)
    {
        return this.registerUserUseCase.execute(dto)
    }

    @Post("login")
    login(@Body() dto: LoginAuthDto)
    {
        return this.loginUseCase.execute(dto)
    }

    @UseGuards(JwtAuthGuard)
    @Get("me")
    me(@Req() req)
    {
        return req.user
    }

}
