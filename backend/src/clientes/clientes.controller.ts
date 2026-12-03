import { Controller, Get } from "@nestjs/common";
import { ClienteService } from "./clientes.service.js";
import { Body } from "@nestjs/common";
import { Post } from "@nestjs/common";
import { CreateClienteDto } from "./dto/create-cliente.dto.js";

@Controller('clientes')
export class ClientesController{
  constructor(private readonly clientesService: ClienteService){}


  @Get()
  listar(){
    return this.clientesService.listar();
  }

  @Post()
  Crear(@Body() datos: CreateClienteDto){
    return this.clientesService.crear(datos)
  }
}
