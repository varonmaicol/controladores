import { Controller, Get } from '@nestjs/common';

@Controller('customers')
export class CustomerController {

        //endpoint: punto de entrada que 
    //otro proyecto va a utilizar
    //va a recobor request http de aquel
    //proyecto
    //se programa con una funcion
    //con sintaxis del lenguaje de 
    //programacion 
    @Get()
    consultarCustomers(){
    return "Aqui se mostraran todos los customers"
    }

}

