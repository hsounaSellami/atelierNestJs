import { IsBoolean, IsNumber, IsString } from "class-validator";
import { ObjectId } from "mongodb";
import { Column, Entity, ObjectIdColumn } from "typeorm";

@Entity()
export class Produits {

    @ObjectIdColumn()
      _id: ObjectId;

    @Column()
    @IsString()
    name: string;

    @Column()
    @IsNumber()
    price: number;

    @Column()
    @IsString()
    description: string;

    @Column()
    @IsBoolean()
    available: boolean;
    

}