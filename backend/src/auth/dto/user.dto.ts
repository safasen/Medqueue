import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class UserDto {
    @IsEmail()
    @IsNotEmpty({ message: 'Email is required' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'Name is required' })
    name: string;

    @IsString()
    @IsNotEmpty({ message: 'Password is required' })
    password: string;

    @IsString()
    @IsNotEmpty({ message: 'Role is not optional' })
    @IsIn(['PATIENT', 'DOCTOR'], { message: 'Role must be either PATIENT or DOCTOR' })
    role: string;

    @IsString()
    @IsNotEmpty({message: "Specialty is required"})
    specialty: string;
}

export class LoginDto {
    @IsEmail()
    @IsNotEmpty({ message: 'Email is required' })
    email: string;

    @IsString({ message: 'Password must be a string' })
    @IsNotEmpty({ message: 'Password is required' })
    password: string;
}