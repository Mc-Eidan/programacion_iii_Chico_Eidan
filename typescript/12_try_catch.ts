console.log('Iniciado sistema fotonico ...');
try{
    const lectura = '{"Energia":}';
    const datos = JSON.parse(lectura);
    console.log('Datos leidos correctament : ',datos);
}
catch(error)
{
    console.error('Error al leer los datos :',error);
}
finally{
    console.log('Finalizado sistema fotonico ....')
}
console.log('Sistema fotonico finalizado');

function calcularEnergiaRestante(energia:number,consumo : number,reserva : number):number{
    if(consumo > energia){
        throw new Error('El consumo no es puede ser mayor que la energia disponible');
    }
    return energia - consumo - reserva;
}

try{
    const energiaRestante = calcularEnergiaRestante(7000,13000,1000);
    console.log('Energia restante : ${energiaRestante} KWh');
}catch(error){
    console.error('Error al calcular la energia restante :' ,error);
}

