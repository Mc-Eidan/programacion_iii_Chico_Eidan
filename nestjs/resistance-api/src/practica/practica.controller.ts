import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Query,
  HttpCode,
  ParseIntPipe,
  Headers,
} from '@nestjs/common';

import { PracticaService } from './practica.service';

@Controller('practica')
export class PracticaController {
  constructor(private readonly practicaService: PracticaService) {}

  @Get('saludo/:nombre')
  saludo(@Param('nombre') nombre: string): any {
    return this.practicaService.saludar(nombre);
  }

  @Get('suma')
  suma(
    @Query('numero1') numero1: string,
    @Query('numero2') numero2: string,
  ): any {
    return this.practicaService.suma(numero1, numero2);
  }

  @Post('calculadora')
  calculadora(@Body() datos: any): any {
    return this.practicaService.calculadora(
      datos.numero1,
      datos.numero2,
      datos.operacion,
    );
  }

  @Get('tabla')
  tabla(@Query('numero') numero: string, @Query('hasta') hasta: string): any {
    return this.practicaService.tabla(Number(numero), Number(hasta));
  }

  @Post('promedio')
  promedio(@Body() datos: { numeros: number[] }): any {
    return this.practicaService.promedio(datos);
  }

  @Get('area')
  area(@Query('b') b: string, @Query('a') a: string): any {
    return this.practicaService.area_deL_trianguo(a, b);
  }

  @Post('promedio-estudiante')
  promedioEstudiante(
    @Body()
    body: {
      nota1: number;
      nota2: number;
      nota3: number;
      nombre: string;
      apellido: string;
      edad: number;
    },
  ): any {
    return this.practicaService.promedioEstudiantes(body);
  }

  @Post('promedio-estudiantes-notas')
  promedioEstudianteNotas(
    @Body()
    body: {
      nota1: number;
      nota2: number;
      nota3: number;
      nombre: string;
      apellido: string;
      edad: number;
    },
  ): any {
    return this.practicaService.promedioEstudiantesNotas(body);
  }

  @Post('estadisticas')
  @HttpCode(200)
  estadisticas(@Body('numeros') numeros: number[]) {
    return this.practicaService.estadisticas(numeros);
  }

  // GET /practica/fizzbuzz/20
  @Get('fizzbuzz/:hasta')
  fizzbuzz(@Param('hasta', ParseIntPipe) hasta: number) {
    return this.practicaService.fizzBuzz(hasta);
  }

  // POST /practica/palindromo
  @Post('palindromo')
  @HttpCode(200)
  palindromo(@Body('texto') texto: string) {
    return this.practicaService.esPalindromo(texto ?? '');
  }

  // GET /practica/cabecera
  @Get('cabecera')
  cabecera(@Headers('user-agent') userAgent: string) {
    return { userAgent: userAgent ?? 'desconocido' };
  }
}
