import { IsOptional, IsString, Max, MaxLength } from "class-validator";

export class buscarClienteDto{
  @IsOptional()
  @IsString()
  @MaxLength(255)
  nombre?:string;
}
