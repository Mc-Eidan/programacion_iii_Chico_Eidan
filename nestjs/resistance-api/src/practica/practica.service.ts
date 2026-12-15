import { Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {

    saludar(nombre: string): any {
        return {
            mensaje: 'Consulta Exitosa',
            saludo: 'Hola estimado: ' + nombre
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
                        resultado: 'No se puede dividir para cero'
                    };
                }
                resultado = Number(numero1) / Number(numero2);
                break;

            default:
                return {
                    mensaje: 'Error',
                    resultado: 'Operación no válida'
                };
        }

        return {
            mensaje: 'Calculadora Exitosa',
            datos: {
                numero1,
                numero2,
                operacion
            },
            resultado: resultado
        };
    }
    suma(numero1: string, numero2: string): any {
    return {
        mensaje: 'Suma Exitosa',
        datos: {
            numero1: Number(numero1),
            numero2: Number(numero2)
        },
        resultado: Number(numero1) + Number(numero2)
    };
}

 tabla(numero: number, hasta: number): any {

        let resultados = [];

        for (let i = 1; i <= hasta; i++) {
            resultados.push({
                numero: numero,
                hasta: i,
                resultado: numero * i
            });
        }

        return {
            mensaje: 'Tabla generada exitosamente',
            datos: resultados
        };
    }
promedio(datos: { numeros: number[] }): any {

    const suma = datos.numeros.reduce(
        (acumulador, numero) => acumulador + numero, 0
    );

    const promedio = suma / datos.numeros.length;

    return {
        mensaje: 'Promedio calculado exitosamente',
        datos: datos.numeros,
        suma: suma,
        promedio: promedio
    };
}
area_deL_trianguo(b : string , a : string) : any {
    const respuesta   =  (Number(b) * Number(a))/2
    return{
        mensaje : 'La Area del triangulo es ',
        respuesta : respuesta 
        
        
    }
}
} 