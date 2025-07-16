import { IsArray, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateCaseDto {
    
    @IsString()
    @IsNotEmpty()
    title: string

    @IsNumber()
    @IsNotEmpty()
    age: number

    @IsString()
    @IsNotEmpty()
    gender: string
    
    @IsString()
    @IsNotEmpty()
    symptoms: string;

    @IsArray()
    @IsNotEmpty()
    symArr: string[];

    @IsString()
    @IsNotEmpty()
    phone: string;

}