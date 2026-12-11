import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";

export class CreateUsuarioDto{

    @ApiProperty()
    @MinLength(3)
    @MaxLength(30)
    @IsNotEmpty({message: "El nombre es obligatorio"})
    nombre: string;

    @ApiProperty()
    @IsEmail()
    correo: string;

    @ApiProperty()
    @IsNotEmpty()
    clave: string;

}