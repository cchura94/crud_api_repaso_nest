import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Usuario } from "./entities/usuario.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class UsuarioService{

    constructor(
        @InjectRepository(Usuario)
        private userRepo: Repository<Usuario>
    ){

    }

    listar(){
        return this.userRepo.find()
    }

    async guardar(datos: any){
        const user = this.userRepo.create(datos);

        return await this.userRepo.save(user)
    }

    mostrar(id: number){
        return this.userRepo.findOne({where: {id: id}})
    }

    modificar(id: number, datos: any){
        
    }

    eliminar(id: number){
        
    }

}