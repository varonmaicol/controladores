import { Injectable } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import {PrismaService} from 'src/prisma/prisma.service'

@Injectable()
export class BrandsService {


  constructor(
    private prisma: PrismaService
  
    
    ){}



  create(createBrandDto: CreateBrandDto) {
 
  }
  

  findAll() {
    return this.prisma.brand.findMany()
  }

  findOne(id: number) {
    
  }

  update(id: number, updateBrandDto: UpdateBrandDto) {
    
  }

  remove(id: number) {
    
  }
}
