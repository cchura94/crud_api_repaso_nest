import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("productos")
export class Producto{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;
    
    @Column()
    detalle: string;
    
    @Column()
    imagen: string;
}