import { Module } from "@nestjs/common";
import { UsuarioController } from "./usuario.controller.js";
import { UsuarioService } from "./usuario.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Usuario } from "./entities/usuario.entity.js";

@Module({
    imports: [TypeOrmModule.forFeature([Usuario])], // modulos
    controllers: [UsuarioController], // controladores
    providers: [UsuarioService] // servicios
})
export class UsuarioModule{

}