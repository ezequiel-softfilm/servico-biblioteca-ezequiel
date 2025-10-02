import { Inject, Injectable, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import type { IAuthRepository } from "./repository/auth.repository";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy)
{
    constructor(
        @Inject("IAuthRepository")
        private authRepository: IAuthRepository
    )
    {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: String(process.env.JWT_SECRET)
        })
    }

    async validate(payload: {sub: string; role:string})
    {
        try
        {
            const user = await this.authRepository.validateUser(payload.sub)
            
            if(!user)
            {
                throw new UnauthorizedException("Usuário não encontrado")
            }

            return {
                id: user?.id,
                email: user?.email,
                role: user?.role
            }
        }
        catch(error)
        {
            if(error instanceof UnauthorizedException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao validar token.")
            }
        }
    }
}