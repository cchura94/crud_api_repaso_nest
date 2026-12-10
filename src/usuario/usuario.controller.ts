import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { UsuarioService } from "./usuario.service.js";

@Controller()
export class UsuarioController{

    constructor(private userService: UsuarioService){

    }

    @Get("/usuario")
    funListado(){
        return this.userService.listar();
    }

    @Post("/usuario")
    funGuardar(@Body() datos: any){
        return this.userService.guardar(datos)
    }

    @Get("/usuario/:id")
    funMostrar(@Param("id") id: number){
        return this.userService.mostrar(id)
    }

    @Put("/usuario/:id")
    funModificar(@Param("id") id: number, @Body() datos: any){
        return this.userService.modificar(id, datos);
    }

    @Delete("/usuario/:id")
    funEliminar(@Param("id") id: number){
        return this.userService.eliminar(id)
    }

}