import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ProduitsService } from './produits.service';
import { Produits } from './Produits';

@Controller('produits')
export class ProduitsController {

    constructor(private produitsService:ProduitsService) {}

    @Post('/create')
      createProduit(@Body() body: any) {
        const { name, price,description,available } = body;
        return this.produitsService.create(name, price,description,available);
    }

    @Get('/find')
      findAllProduits() {
        return this.produitsService.findAll();
    }

    @Get('/find/:id')
      findProduitsById(@Param('id') id:string) {
        return this.produitsService.findOneById(id);
    }

    @Delete('/delete/:id')
      deleteProduitsById(@Param('id') id) {
        return this.produitsService.remove(id);
    }

    @Patch('/update/:id')
  updateProduit(
    @Param('id') id: string,
    @Body() attrs: Partial<Produits>
  ): Promise<Produits> {
    return this.produitsService.update(id, attrs);
  }

  @Get('/findAvailable')
      findProduitsAvailebel() {
        return this.produitsService.findDispo();
    }


}
