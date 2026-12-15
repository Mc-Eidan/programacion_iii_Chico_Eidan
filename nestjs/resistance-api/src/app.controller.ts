import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { reportUnhandledError } from 'rxjs/internal/util/reportUnhandledError';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHearth(): any {
    return this.appService.getHealth();
  }
  @Post('registros/alumnos')
  getRegistroAlumnos() : any{
    return this.appService.getRegistroAlumnos();
  }
  @Get('usuario/:id')
  getUsuario(@Param('id')id : string) : any{
    return this.appService.getUsuario(id);
  }
  @Get('ordenes')
  getOrdenes(@Query('pagado')pagado : string
            ,@Query('estado')estado : string) : any{
    return this.appService.getOrdenes(estado,pagado);
  }
  @Post('crear/perfil')
  crearPerfil(@Body() body : string,nombre : string,apellido : string,edad : number) : any {
    return this.appService.crearPerfil(body);
  }
  @Put('modificar/perfil/:id')
  modificarPerfil(@Param('id') id: string,@Body() body: {nombre : string,apellido : string,edad :number}) : any{
    return this.appService.modficarPerfil(body,id)
  }
  @Patch('modficar-edad/perfil/:id')
  modficarEdadPerfil( 
    @Param('id') id : string,
    @Body () body : {edad : number} 
  ) : any{
    return this.appService.modificarEdad(body,id);
  }
  @Delete('borrar/perfil/:id')
  borrarPerfil(@Param('id') id : string):any{
    return this.appService.borrarPefil(id);
  }
}
