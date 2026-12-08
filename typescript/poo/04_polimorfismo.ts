class RobotGuerrero {
    constructor(
        public nombre: string,
        protected energia: number = 100
    ) {}

    obtenerEnergia(): number {
        return this.energia;
    }

    recargar(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Recarga invalida");
        }
        this.energia += cantidad;
    }

    consumir(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Consumo invalido");
        }

        if (cantidad > this.energia) {
            throw new Error("Energia insuficiente para atacar");
        }

        this.energia -= cantidad;
    }

    atacar(): void {
        console.log(`${this.nombre} realiza un ataque basico`);
    }
}

// Herencia simple: Robot volador
class AfroditaA extends RobotGuerrero {
    constructor(
        nombre: string,
        energia: number,
        public misiles: number
    ) {
        super(nombre, energia);
    }

    atacar(): void {
        this.consumir(10);
        console.log(`${this.nombre} dispara sus misiles pectorales`);
    }
}

// Herencia con especializacion: Robot terrestre
class MazingerZ extends RobotGuerrero {
    constructor(
        nombre: string,
        energia: number,
        public blindaje: number
    ) {
        super(nombre, energia);
    }

    atacar(): void {
        this.consumir(20);
        console.log(`${this.nombre} utiliza su poderoso Rayo Fotónico`);
    }
}

// Creacion de robots
const afrodita = new AfroditaA("Afrodita A", 150, 20);

afrodita.atacar();
console.log("Energia de Afrodita:", afrodita.obtenerEnergia());

const mazinger = new MazingerZ("Mazinger Z", 200, 80);

mazinger.atacar();
console.log("Energia de Mazinger:", mazinger.obtenerEnergia());

// Polimorfismo: todos los robots pueden tratarse como RobotGuerrero.
function probarAtaque(robot: RobotGuerrero): void {
    console.log(`\n${robot.nombre} entra en combate:`);
    robot.atacar();
    console.log("Energia restante:", robot.obtenerEnergia());
}

// La llamada a atacar() ejecuta la version correspondiente a cada clase.
const robots: RobotGuerrero[] = [
    new AfroditaA("Afrodita A", 150, 20),
    new MazingerZ("Mazinger Z", 200, 80),
    new RobotGuerrero("Robot de entrenamiento", 100)
];

robots.forEach(probarAtaque);