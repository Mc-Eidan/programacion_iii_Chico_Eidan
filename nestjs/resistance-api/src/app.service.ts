import { Injectable } from '@nestjs/common';
import { AnyTlsaRecord } from 'dns';
import { get } from 'http';
import { version } from 'os';
import { nodeModuleNameResolver } from 'typescript';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hola Eidan Chico !';
  }

  getHealth(): any {
    return {
      service: 'resistence-api',
      autor: 'Eidan Chico',
      version: '0.0.1'
    };
  }
  getRegistroAlumnos() : any {
    return{
      nombre : 'Koyi',
      apellido : 'Eidan Chico',
      carrera : 'Piloto'
    }
    };
  getUsuario (id:string) : any {
    return{
      id: id,
      nombre : 'Koyi con ID',
      apellido : 'Kabuto',
      carrera : 'Piloto'
    }
  }
  getOrdenes(estado : string , pagado : string) : any{
    return{
      estado : estado,
      pagado : pagado
    }
  } 
  crearPerfil(data : any) : any{
    return{
      mensaje : 'Regsitro Incluido',
      nombre : data.nombre,
      apellido : data.apellido,
      edad : data.edad
    }
  }
  modficarPerfil(data : any , id : string ) : any{
    return{
      mensaje : 'Registro Modificado',
      id : id,
      nombre : data.nombre,
      apellido : data.apellido,
      edad : data.edad
    }
  }
  modificarEdad(data : any , id : string){
    return{
      mensaje : 'Se modifico la edad',
      id : id,
      nombre : 'Eidan',
      apellido : 'Chico',
      edad : data.edad

    }
  }
  borrarPefil(id : string){
    return{
      mensaje : 'Registro Elimindo Sadisfactoriamente',
      id : id,
      nombre : 'Eidan',
      apellido : 'Chico',
      edad : 88,
    }
  }
}

