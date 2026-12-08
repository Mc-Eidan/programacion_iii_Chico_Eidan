// Ejemplo de abstracción con temática de Mazinger Z

abstract class RobotMazinger {
  constructor(protected nombre: string) {}

  abstract atacar(): void;
  abstract transformar(): void;

  presentarse(): void {
    console.log(`Soy ${this.nombre}, defensor del mundo contra el Dr. Hell.`);
  }
}

class MazingerZ extends RobotMazinger {
  constructor() {
    super("Mazinger Z");
  }

  atacar(): void {
    console.log("¡Mazinger Z usa Puños de Fuego!");
  }

  transformar(): void {
    console.log("El Pilder se acopla al Mazinger Z.");
  }
}

class GranMazinger extends RobotMazinger {
  constructor() {
    super("Gran Mazinger");
  }

  atacar(): void {
    console.log("¡Gran Mazinger utiliza Rayos Termo-Nucleares!");
  }

  transformar(): void {
    console.log("Tetsuya activa la transformación del Gran Mazinger.");
  }
}

const mazingerZ: RobotMazinger = new MazingerZ();
mazingerZ.presentarse();
mazingerZ.transformar();
mazingerZ.atacar();

const granMazinger: RobotMazinger = new GranMazinger();
granMazinger.presentarse();
granMazinger.transformar();
granMazinger.atacar();
