import { Module } from '@nestjs/common';
import { ProduitsService } from './produits.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produits } from './Produits';
import { ProduitsController } from './produits.controller';

@Module({
  imports: [
      TypeOrmModule.forFeature([Produits]) // ✅ TRÈS IMPORTANT
    ],
  providers: [ProduitsService],
  controllers: [ProduitsController]
})
export class ProduitsModule {}
