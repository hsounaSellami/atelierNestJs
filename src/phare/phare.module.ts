import { Module } from '@nestjs/common';
import { PhareService } from './phare.service';
import { GenerateurModule } from 'src/generateur/generateur.module';
import { PhareRepository } from './phare.repository';
import { PhareController } from './phare.controller';

@Module({
  imports: [GenerateurModule],
providers: [PhareService, PhareRepository],
exports: [PhareRepository,PhareService],
controllers: [PhareController],
})
export class PhareModule {}
