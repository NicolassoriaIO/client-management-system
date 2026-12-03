import { Controller, Get } from "@nestjs/common";
import { ClienteService } from "./clientes.service.js";

@Controller('clientes')
export class ClientesController{
  constructor(private readonly clientesService: ClienteService){}


  @Get()
  listar(){
    return this.clientesService.listar();
  }
}
