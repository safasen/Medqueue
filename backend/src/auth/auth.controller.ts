import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { Response } from 'express';
import { LoginDto, UserDto } from './dto/user.dto';
import { JwtAuthGuard } from './jwtAuth.guard';
import { ReqWithUser } from 'src/common/interfaces/req-with-user.interface';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService, private readonly usersService: UsersService) {}

    @Post('register')
    async register(@Body() body: UserDto, @Res({ passthrough: true }) res: Response) {
        const newUser = await this.authService.register(body);
        return { message: 'User created successfully', user: newUser } 
    }

    @Post('login')
    async login(@Body() body: LoginDto, @Res({ passthrough: true }) res: Response) {
        const user = await this.authService.validateUser(body.email, body.password);
        const token = await this.authService.login(user);
        res.cookie('auth-token', token.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 1000 * 60 * 60 * 24 * 30,
            sameSite: 'lax'
        });
        return { role: token.role}
    }

    @Post('logout')
    async logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('auth-token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });
        return { message: 'Logout successful' }
    }

    @Get('validate')
    @UseGuards(JwtAuthGuard)
    getUserRole(@Req() req: ReqWithUser) {
    return { role: req.user.role };
    }
}
