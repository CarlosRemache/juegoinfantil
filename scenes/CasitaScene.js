
class CasitaScene extends Phaser.Scene {

    constructor() {
        super("CasitaScene");
    }

    preload() {

        // =========================
        // CASA PRINCIPAL
        // =========================

        this.load.image("casa_base", "assets/casa/casa1.png");

        // =========================
        // TECHOS
        // =========================

        this.load.image("techo1", "assets/techo/techo1.png");
        this.load.image("techo2", "assets/techo/techo2.png");

        // =========================
        // PUERTAS
        // =========================

        this.load.image("puerta1", "assets/puerta/puerta1.png");
        this.load.image("puerta2", "assets/puerta/puerta2.png");

        // =========================
        // VENTANAS
        // =========================

        this.load.image("ventana1", "assets/ventana/ventana1.png");
        this.load.image("ventana2", "assets/ventana/ventana2.png");

        // =========================
        // ARBOLES
        // =========================

        this.load.image("arbol1", "assets/arboles/arbol1.png");
        this.load.image("arbol2", "assets/arboles/arbol2.png");

        // =========================
        // PERROS
        // =========================

        this.load.image("perro1", "assets/perro/perro1.png");
        this.load.image("perro2", "assets/perro/perro2.png");
    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        // =========================
        // FONDO
        // =========================

        this.cameras.main.setBackgroundColor("#BDEBFF");

        // NUBES

        this.add.circle(100, 100, 35, 0xffffff, 0.8);
        this.add.circle(135, 95, 42, 0xffffff, 0.8);
        this.add.circle(170, 105, 30, 0xffffff, 0.8);

        this.add.circle(w - 400, 120, 35, 0xffffff, 0.8);
        this.add.circle(w - 365, 110, 45, 0xffffff, 0.8);
        this.add.circle(w - 330, 120, 30, 0xffffff, 0.8);

        // SUELO

        this.add.rectangle(
            w / 2,
            h - 15,
            w,
            60,
            0x82C95B
        ).setDepth(0);

        // =========================
        // TITULO
        // =========================

        this.add.text(w * 0.35, 35, "¡Construye tu casita!", {
            font: "30px Arial",
            color: "#174B72",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(w * 0.35, 72, "Arrastra los accesorios hasta la casa", {
            font: "17px Arial",
            color: "#315B72"
        }).setOrigin(0.5);

        // =========================
        // CASA PRINCIPAL
        // =========================

        this.casaX = w * 0.35;
        this.casaY = h * 0.57;

        this.casa = this.add.image(
            this.casaX,
            this.casaY,
            "casa_base"
        );

        this.ajustarImagen(
            this.casa,
            w * 0.48,
            h * 0.72
        );

        this.casa.setDepth(2);

        // =========================
        // PANEL DE ACCESORIOS
        // =========================

        const panelX = w - 145;

        this.add.rectangle(
            panelX,
            h / 2 + 5,
            260,
            h - 90,
            0xffffff,
            0.95
        ).setStrokeStyle(3, 0x6BA8C7).setDepth(4);

        this.add.text(
            panelX,
            90,
            "ACCESORIOS",
            {
                font: "21px Arial",
                color: "#174B72",
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setDepth(5);

        this.add.text(
            panelX,
            115,
            "Arrastra cada pieza",
            {
                font: "14px Arial",
                color: "#52758A"
            }
        ).setOrigin(0.5).setDepth(5);

        // =========================
        // LISTA DE ACCESORIOS
        // =========================

        this.piezas = [];

        const posiciones = [

            // FILA 1

            {
                key: "techo1",
                nombre: "Techo ",
                maxW: 100,
                maxH: 65
            },
            {
                key: "techo2",
                nombre: "Techo ",
                maxW: 100,
                maxH: 65
            },

            // FILA 2

            {
                key: "puerta1",
                nombre: "Puerta ",
                maxW: 75,
                maxH: 65
            },
            {
                key: "puerta2",
                nombre: "Puerta ",
                maxW: 75,
                maxH: 65
            },

            // FILA 3

            {
                key: "ventana1",
                nombre: "Ventana ",
                maxW: 75,
                maxH: 65
            },
            {
                key: "ventana2",
                nombre: "Ventana ",
                maxW: 75,
                maxH: 65
            },

            // FILA 4

            {
                key: "arbol1",
                nombre: "Árbol ",
                maxW: 70,
                maxH: 68
            },
            {
                key: "arbol2",
                nombre: "Árbol ",
                maxW: 70,
                maxH: 68
            },

            // FILA 5

            {
                key: "perro1",
                nombre: "Perro ",
                maxW: 75,
                maxH: 65
            },
            {
                key: "perro2",
                nombre: "Perro ",
                maxW: 75,
                maxH: 65
            }

        ];

        // =========================
        // CREAR TARJETAS
        // =========================

        posiciones.forEach((pieza, index) => {

            const columna = index % 2;
            const fila = Math.floor(index / 2);

            const x = panelX + (columna === 0 ? -62 : 62);
            const y = 175 + (fila * 85);

            // FONDO DE TARJETA

            this.add.rectangle(
                x,
                y,
                112,
                82,
                0xE8F5FC
            ).setStrokeStyle(2, 0xA7D3E8).setDepth(5);

            // IMAGEN

            const objeto = this.add.image(
                x,
                y - 8,
                pieza.key
            );

            this.ajustarImagen(
                objeto,
                pieza.maxW,
                pieza.maxH
            );

            objeto.setDepth(10);

            // NOMBRE DEL ACCESORIO

            this.add.text(
                x,
                y + 31,
                pieza.nombre,
                {
                    font: "13px Arial",
                    color: "#244C65",
                    fontStyle: "bold"
                }
            ).setOrigin(0.5).setDepth(11);

            // HACER ARRASTRABLE

            objeto.setInteractive({
                useHandCursor: true
            });

            this.input.setDraggable(objeto);

            // GUARDAR POSICIONES

            this.piezas.push({

                objeto: objeto,

                x: x,
                y: y - 8,

                profundidad: 10

            });

        });

        // =========================
        // MOVIMIENTO DE ACCESORIOS
        // =========================

        this.input.on("drag", (pointer, objeto, dragX, dragY) => {

            objeto.x = dragX;
            objeto.y = dragY;

            objeto.setDepth(20);

        });

        // =========================
        // BOTON REINICIAR
        // =========================

        this.crearBoton(
            w - 145,
            h - 140,
            "↻ Reiniciar",
            0xE67E22,
            () => this.reiniciarCasa()
        );


                // BOTON SIGUIENTE NIVEL
        this.crearBoton(
            w - 145,
            h - 75,
            "Siguiente ➜",
            0x239B56,
            () => this.scene.start("BuscarScene")
        );

    }

    // =========================
    // AJUSTAR TAMAÑO DE IMAGEN
    // =========================

    ajustarImagen(objeto, maxW, maxH) {

        const escala = Math.min(
            maxW / objeto.width,
            maxH / objeto.height
        );

        objeto.setScale(escala);

    }

    // =========================
    // CREAR BOTONES
    // =========================

    crearBoton(x, y, texto, color, accion) {

        const fondo = this.add.rectangle(
            x,
            y,
            150,
            45,
            color
        ).setInteractive({
            useHandCursor: true
        }).setDepth(30);

        const txt = this.add.text(
            x,
            y,
            texto,
            {
                font: "17px Arial",
                color: "#ffffff",
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setInteractive().setDepth(31);

        fondo.on("pointerdown", accion);
        txt.on("pointerdown", accion);

    }

    // =========================
    // REINICIAR CONSTRUCCION
    // =========================

    reiniciarCasa() {

        this.piezas.forEach(pieza => {

            pieza.objeto.setPosition(
                pieza.x,
                pieza.y
            );

            pieza.objeto.setDepth(
                pieza.profundidad
            );

        });

    }

}
