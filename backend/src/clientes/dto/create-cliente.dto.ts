import { IsEmail,  IsOptional, IsString, Matches, MaxLength } from "class-validator";

export class CreateClienteDto{
  @IsString()
  @Matches(/\S/, {message: 'El nombre no puede estar en blanco'})
  @MaxLength(255)
  nombre!: string;

  @IsString()
  @Matches(/\S/, {message: 'El apellido no puede estar en blanco'})
  @MaxLength(255)
  apellido!: string;

  @IsString()
  @Matches(/\S/, {message: 'El numero de telefono no puede estar en blanco'})
  @MaxLength(255)
  telefono!: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  correo?: string | null;
}
