import { Injectable } from '@nestjs/common';
import { AudioService } from 'src/audio/audio.service';
import { PhareService } from 'src/phare/phare.service';

@Injectable()
export class VehiculeService {

    constructor(
      private readonly phareService: PhareService,
      private readonly audioService: AudioService,
) {}
operateVehicule() {
this.phareService.turnOnPhare();
this.audioService.playMusic();
console.log('Véhicule en fonctionnement');
}
}
