import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { GenerateurModule } from 'src/generateur/generateur.module';
import { AudioRepository } from './audio.repository';

@Module({
  imports: [GenerateurModule],
  providers: [AudioService, AudioRepository],
  exports: [AudioRepository,AudioService],
})
export class AudioModule {}
