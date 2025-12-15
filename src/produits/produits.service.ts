import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Produits } from './Produits';
import { ObjectId } from 'mongodb';
@Injectable()
export class ProduitsService {

    constructor(@InjectRepository(Produits) private ProduitsRepository: Repository<Produits>) {}

    async create(name: string, price: number,description:string,available :boolean): Promise<Produits> {
        try {
          const produits = this.ProduitsRepository.create({
            name,
            price,
            description,
            available,
          });
          await this.ProduitsRepository.save(produits);
          return produits;
        } catch (error) {
          console.error('Error during save operation:', error);
          throw new InternalServerErrorException('Failed to create the produit');
        }
    }
    async findAll(): Promise<Produits[]> {
        try {
          const produits = await this.ProduitsRepository.find();
          if (produits.length === 0) {
            throw new NotFoundException('No users found');
          }
          return produits;
        } catch (error) {
          console.error('Error during find operation:', error);
          throw new InternalServerErrorException('Failed to retrieve produits');
        }
    }

    async findOneById(id: string): Promise<Produits> {
  try {
    const objectId = new ObjectId(id);

    const produit = await this.ProduitsRepository.findOne({
      where: { _id: objectId },
    });

    if (!produit) {
      throw new NotFoundException(`Produit with id ${id} not found`);
    }

    return produit;
  } catch (error) {
    if (error instanceof NotFoundException) {
      throw error; // ✅ ne pas l’écraser
    }
    throw new InternalServerErrorException('Failed to retrieve the produit');
  }
}

    async remove(id: string): Promise<void> {
    try {
        const objectId = new ObjectId(id);
      const produits = await this.findOneById(id);
      if (!produits) {
        throw new NotFoundException(`User with id ${id} not found`);
      }
      await this.ProduitsRepository.delete(id);
    } catch (error) {
      console.error('Error during remove operation:', error);
      throw new InternalServerErrorException('Failed to remove the produits');
    }
  }


  async update(id: string, attrs: Partial<Produits>): Promise<Produits> {
      try {
        const produit = await this.findOneById(id);
        Object.assign(produit, attrs);
        await this.ProduitsRepository.save(produit);
        return produit;
      } catch (error) {
        console.error('Error during update operation:', error);
        throw new InternalServerErrorException('Failed to update the produit');
      }
    }

    async findDispo(): Promise<Produits[]> {
        try {
          const produits = await this.ProduitsRepository.find({ where: { available: true } });
          if (produits.length === 0) {
            throw new NotFoundException('No available produits found');
          }
          return produits;
        } catch (error) {
          console.error('Error during find operation:', error);
          throw new InternalServerErrorException('Failed to retrieve availebel produits');
        }
      }
}
