import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';

@Controller('brands')
export class BrandsController {

  @Post()
  create() {
    return "aqui se van a crear las brands"
  }

  @Get()
  findAll() {
    return "aqui se van a consultar todas las brands";
  }

  //consultar un resource por ID
  //Una brand
  @Get(':id')
  findOne(@Param('id') id: string) {
    return `aqui consulta la brand cuyo id es: ${id}`
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    return "Aqui se actulizara " + "la brand con id: " + id
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return "return Aqui se borrara" +
    "la brand con id:" + id
  }
}
