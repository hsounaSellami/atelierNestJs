import { Module,Global } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookingController } from './booking/booking.controller';
import { BookingService } from './booking/booking.service';
import { BookingModule } from './booking/booking.module';
import { UsersModule } from './users/users.module';
import { MoteurModule } from './moteur/moteur.module';
import { GenerateurModule } from './generateur/generateur.module';
import { PhareModule } from './phare/phare.module';
import { AudioModule } from './audio/audio.module';
import { VehiculenestModule } from './generate/vehiculenest/vehiculenest.module';
import { VehiculeModule } from './vehicule/vehicule.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/User';
import { ProduitsModule } from './produits/produits.module';
import { Produits } from './produits/Produits';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRoot({
type: 'mongodb', // Déclare que c'est MongoDB
host: 'localhost', // L'adresse de ton serveur MongoDB
port: 27017, // Le port de MongoDB
database: 'atelier4', // Nom de la base de données
entities: [User,Produits], // Liste des entités
synchronize: true, // Synchroniser les entités avec la base de données
}),
    
    
    BookingModule, UsersModule, MoteurModule, GenerateurModule, PhareModule, AudioModule, VehiculenestModule, VehiculeModule, ProduitsModule],
  controllers: [AppController, BookingController],
  providers: [AppService, BookingService],
})
export class AppModule {}
