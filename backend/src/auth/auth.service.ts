import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private readonly jwtService: JwtService, private readonly usersService: UsersService) {}
    
    async register(body: any) {
        const user = await this.usersService.findByEmail(body.email);
        if (user) {
            throw new BadRequestException('User already exists');
        }
        const hashed = await bcrypt.hash(body.password, 10);
        return this.usersService.create({
            email: body.email,
            name: body.name,
            password: hashed,
            role: body.role || 'PATIENT',
            speciality: body.specialty

        })
    }

    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            throw new BadRequestException('User not found');
        }
        if (!await bcrypt.compare(password, user.password)) {
            throw new BadRequestException('Invalid credentials');
        }
        const { password: _, ...result } = user;
        return result;
    }

    async login(user: any) {
        const payload = { sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            role: payload.role
        };
    }
}
