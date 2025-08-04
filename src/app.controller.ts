import { Controller, 
        Get, 
        Post,
        Patch,
        Delete } from '@nestjs/common';
import { AppService } from './app.service';


@Controller('cars')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getSaludo(): string {
    const nombre: string = "DAMA";
    return `Este es el response para: ${ nombre}`
  }

    @Post()
    crearCustomer(){
      return "Aqui se va acrear un customer"
    }
}