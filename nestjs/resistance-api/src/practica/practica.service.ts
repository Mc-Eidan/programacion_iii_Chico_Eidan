import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {
  saludar(nombre: string): any {
    return {
      mensaje: 'Consulta Exitosa',
      saludo: 'Hola estimado: ' + nombre,
    };
  }

  calculadora(numero1: number, numero2: number, operacion: string): any {
    let resultado: number;

    switch (operacion) {
      case 'suma':
        resultado = Number(numero1) + Number(numero2);
        break;

      case 'resta':
        resultado = Number(numero1) - Number(numero2);
        break;

      case 'multiplicacion':
        resultado = Number(numero1) * Number(numero2);
        break;

      case 'division':
        if (Number(numero2) === 0) {
          return {
            mensaje: 'Error',
            resultado: 'No se puede dividir para cero',
          };
        }
        resultado = Number(numero1) / Number(numero2);
        break;

      default:
        return {
          mensaje: 'Error',
          resultado: 'Operación no válida',
        };
    }

    return {
      mensaje: 'Calculadora Exitosa',
      datos: {
        numero1,
        numero2,
        operacion,
      },
      resultado: resultado,
    };
  }
  suma(numero1: string, numero2: string): any {
    return {
      mensaje: 'Suma Exitosa',
      datos: {
        numero1: Number(numero1),
        numero2: Number(numero2),
      },
      resultado: Number(numero1) + Number(numero2),
    };
  }

  tabla(numero: number, hasta: number): any {
    let resultados = [];

    for (let i = 1; i <= hasta; i++) {
      resultados.push({
        numero: numero,
        hasta: i,
        resultado: numero * i,
      });
    }

    return {
      mensaje: 'Tabla generada exitosamente',
      datos: resultados,
    };
  }
  promedio(datos: { numeros: number[] }): any {
    const suma = datos.numeros.reduce(
      (acumulador, numero) => acumulador + numero,
      0,
    );

    const promedio = suma / datos.numeros.length;

    return {
      mensaje: 'Promedio calculado exitosamente',
      datos: datos.numeros,
      suma: suma,
      promedio: promedio,
    };
  }
  area_deL_trianguo(b: string, a: string): any {
    const respuesta = (Number(b) * Number(a)) / 2;
    return {
      mensaje: 'La Area del triangulo es ',
      respuesta: respuesta,
    };
  }
  promedioEstudiantes(body: {
    nota1: number;
    nota2: number;
    nota3: number;
    nombre: string;
    apellido: string;
    edad: number;
  }): any {
    const promedio = (body.nota1 + body.nota2 + body.nota3) / 3;
    return {
      nomrbre: body.nombre,
      apellido: body.apellido,
      edad: body.edad,
      promedios: promedio,
    };
  }
  promedioEstudiantesNotas(body: {
    nota1: number;
    nota2: number;
    nota3: number;
    nombre: string;
    apellido: string;
    edad: number;
  }): any {
    const promedio = (body.nota1 + body.nota2 + body.nota3) / 3;

    let paso: string = promedio >= 9 ? 'PASO' : 'APLAZADO';

    return {
      nombre: body.nombre,
      apellido: body.apellido,
      edad: body.edad,
      nota1: body.nota1,
      nota2: body.nota2,
      nota3: body.nota3,
      promedio: Number(promedio.toFixed(2)),
      estado: paso,
    };
  }
   estadisticas(numeros: number[]) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
      throw new BadRequestException('Envía un arreglo "numeros" con al menos un valor');
    }
    if (numeros.some((n) => typeof n !== 'number' || Number.isNaN(n))) {
      throw new BadRequestException('Todos los elementos deben ser números');
    }

    const ordenados = [...numeros].sort((x, y) => x - y);
    const suma = numeros.reduce((acc, n) => acc + n, 0);
    const mitad = Math.floor(ordenados.length / 2);

    return {
      cantidad: numeros.length,
      suma,
      promedio: Number((suma / numeros.length).toFixed(2)),
      minimo: ordenados[0],
      maximo: ordenados[ordenados.length - 1],
      mediana: ordenados.length % 2 !== 0
        ? ordenados[mitad]
        : Number(((ordenados[mitad - 1] + ordenados[mitad]) / 2).toFixed(2)),
    };
  }

  // ── 6. FizzBuzz: lógica clásica, salida como arreglo ─────────────────
  fizzBuzz(hasta: number): string[] {
    if (hasta < 1 || hasta > 1000) {
      throw new BadRequestException('El límite debe estar entre 1 y 1000');
    }

    const salida: string[] = [];
    for (let i = 1; i <= hasta; i++) {
      if (i % 15 === 0)      salida.push('FizzBuzz');
      else if (i % 3 === 0)  salida.push('Fizz');
      else if (i % 5 === 0)  salida.push('Buzz');
      else                   salida.push(String(i));
    }
    return salida;
  }

  // ── 7. Palíndromo: normalización de texto ────────────────────────────
  esPalindromo(texto: string): { original: string; normalizado: string; esPalindromo: boolean } {
    const normalizado = texto
      .toLowerCase()
      .normalize('NFD')               // separa la letra de su tilde
      .replace(/[̀-ͯ]/g, '') // elimina las tildes
      .replace(/[^a-z0-9]/g, '');      // elimina espacios y signos

    const invertido = [...normalizado].reverse().join('');

    return { original: texto, normalizado, esPalindromo: normalizado === invertido };
  }
}
