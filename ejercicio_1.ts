interface Equipo {
    nombre: string;
    tipo: string;
    estado: string;
}

class Inventario {
    private equipos: Equipo[] = [];
    private static instancia: Inventario;

    private constructor() {
    }

    public static obtenerInstancia(): Inventario {
        if (!Inventario.instancia) {
            Inventario.instancia = new Inventario();
        }

        return Inventario.instancia;
    }
}

const inventario1 = Inventario.obtenerInstancia();
const inventario2 = Inventario.obtenerInstancia();

console.log(inventario1 === inventario2);