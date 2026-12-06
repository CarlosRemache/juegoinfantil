class TorresScene extends Phaser.Scene {

    constructor() {
        super("TorresScene");
    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        // FONDO
        this.cameras.main.setBackgroundColor("#E8F1D5");

        // VARIABLES
        this.figurasColocadas = [];

        // INICIAR DIRECTAMENTE LA EXPLORACIÓN
        this.mostrarExploracion();
    }

    preload() {
        this.load.image("fondoTorres", "assets/fondo_torres.jpg");

        // =========================
        // AUDIO AVATAR (NUEVO)
        // =========================
        this.load.audio("audio_torre_grande", "assets/audios/torres.mp3");
        this.load.audio("audio_torre_pequena", "assets/audios/torreblanca.mp3");
    }

    // ==========================================
    // EXPLORACIÓN LIBRE
    // ==========================================
    mostrarExploracion() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        this.figurasColocadas = [];

        // TÍTULO
        this.add.text(
            w / 2,
            25,
            "TORRES",
            {
                font: "30px Arial",
                color: "#315C38",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        // INSTRUCCIONES
        this.add.text(
            w / 2,
            55,
            "¡Arrastra los bloques y crea tus propias construcciones!",
            {
                font: "18px Arial",
                color: "#444444"
            }
        ).setOrigin(0.5);


        // =========================
        // BOTÓN TORRE GRANDE
        // =========================

        const botonGrandeX = w / 2 - 100;
        const botonGrandeY = 100;

        const fondoGrande = this.add.rectangle(
            botonGrandeX,
            botonGrandeY,
            200,
            55,
            0x3B82F6
        ).setInteractive({ useHandCursor: true }).setDepth(10);

        const textoGrande = this.add.text(
            botonGrandeX,
            botonGrandeY,
            "🏰 TORRE GRANDE",
            {
                font: "bold 16px Arial",
                color: "#FFFFFF"
            }
        ).setOrigin(0.5).setInteractive({ useHandCursor: true }).setDepth(11);


        // =========================
        // BOTÓN TORRE PEQUEÑA
        // =========================

        const botonPequenaX = w / 2 + 300;
        const botonPequenaY = 100;

        const fondoPequena = this.add.rectangle(
            botonPequenaX,
            botonPequenaY,
            200,
            55,
            0x16A34A
        ).setInteractive({ useHandCursor: true }).setDepth(10);

        const textoPequena = this.add.text(
            botonPequenaX,
            botonPequenaY,
            "🏰 TORRE PEQUEÑA",
            {
                font: "bold 16px Arial",
                color: "#FFFFFF"
            }
        ).setOrigin(0.5).setInteractive({ useHandCursor: true }).setDepth(11);


        // =========================
        // FUNCIÓN PARA REPRODUCIR AUDIO
        // =========================
        const reproducirAudio = (nombreAudio) => {

            if (this.sonidoAvatar) {
                this.sonidoAvatar.stop();
                this.sonidoAvatar.destroy();
            }

            this.sonidoAvatar = this.sound.add(nombreAudio);
            this.sonidoAvatar.play();

        };
        // =========================
        // EVENTOS DE LOS BOTONES
        // =========================
        fondoGrande.on("pointerdown", () => {
            reproducirAudio("audio_torre_grande");
        });

        textoGrande.on("pointerdown", () => {
            reproducirAudio("audio_torre_grande");
        });

        fondoPequena.on("pointerdown", () => {
            reproducirAudio("audio_torre_pequena");
        });

        textoPequena.on("pointerdown", () => {
            reproducirAudio("audio_torre_pequena");
        });



        // ======================================
        // PANEL DE FIGURAS
        // ======================================
        this.add.rectangle(
            120,
            330,
            210,
            390,
            0xD6E8B8
        ).setStrokeStyle(3, 0x83A96A);

        this.add.text(
            120,
            160,
            "FIGURAS",
            {
                font: "22px Arial",
                color: "#315C38",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        this.add.text(
            120,
            190,
            "Arrastra una figura",
            {
                font: "14px Arial",
                color: "#444444"
            }
        ).setOrigin(0.5);

        // FIGURAS DISPONIBLES
        this.crearFigura("cuadrado", 70, 260, 48, 0x4ECDC4, true);

        this.crearFigura("triangulo", 70, 365, 55, 0xB47AEA, true);

        this.crearFigura("cuadrado", 70, 465, 30, 0x3498DB, true);


        // NOMBRES DE FIGURAS
        this.add.text(70, 305, "Cuadrado", {
            font: "14px Arial",
            color: "#333333"
        }).setOrigin(0.5);


        this.add.text(70, 410, "Triángulo", {
            font: "14px Arial",
            color: "#333333"
        }).setOrigin(0.5);

        this.add.text(70, 510, "Pequeño", {
            font: "14px Arial",
            color: "#333333"
        }).setOrigin(0.5);


        // ======================================
        // ZONA DE CONSTRUCCIÓN
        // ======================================
        const zonaX = 260;
        const zonaY = 140;
        const zonaW = 720;
        const zonaH = 390;

        this.zonaConstruccion = new Phaser.Geom.Rectangle(
            zonaX,
            zonaY,
            zonaW,
            zonaH
        );

                // IMAGEN DE FONDO PARA LA ZONA DE CONSTRUCCIÓN
        this.add.image(
            zonaX + zonaW / 2,
            zonaY + zonaH / 2,
            "fondoTorres"
        ).setDisplaySize(zonaW, zonaH);

        // BORDE DE LA ZONA
        this.add.rectangle(
            zonaX + zonaW / 2,
            zonaY + zonaH / 2,
            zonaW,
            zonaH,
            0xFFFFFF,
            0
        ).setStrokeStyle(4, 0xA3B18A);

        
        this.add.text(
            zonaX + zonaW / 2+30,
            zonaY + 25,
            "ZONA DE CONSTRUCCIÓN",
            {
                font: "19px Arial",
                color: "#526B3E",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        // ======================================
        // CUADRÍCULA
        // ======================================
        const lineas = this.add.graphics();

        lineas.lineStyle(1, 0xD6DFC9, 0.7);

        for (let x = zonaX + 30; x < zonaX + zonaW; x += 40) {

            lineas.lineBetween(
                x,
                zonaY + 50,
                x,
                zonaY + zonaH - 10
            );
        }

        for (let y = zonaY + 50; y < zonaY + zonaH; y += 40) {

            lineas.lineBetween(
                zonaX + 10,
                y,
                zonaX + zonaW - 10,
                y
            );
        }

        // ======================================
        // BOTÓN LIMPIAR
        // ======================================
        const btnLimpiar = this.add.rectangle(
            400,
            585,
            170,
            45,
            0xE76F51
        ).setInteractive({ useHandCursor: true }).setDepth(20);

        const textoLimpiar = this.add.text(
            400,
            585,
            "Limpiar",
            {
                font: "18px Arial",
                color: "#FFFFFF",
                fontStyle: "bold"
            }
        ).setOrigin(0.5)
         .setInteractive({ useHandCursor: true })
         .setDepth(21);

        const limpiar = () => {

            this.figurasColocadas.forEach(figura => {
                figura.destroy();
            });

            this.figurasColocadas = [];
        };

        btnLimpiar.on("pointerdown", limpiar);
        textoLimpiar.on("pointerdown", limpiar);

        // ======================================
        // BOTÓN SIGUIENTE NIVEL
        // ======================================
        const btnNext = this.add.rectangle(
            800,
            585,
            210,
            45,
            0x28A745
        ).setInteractive({ useHandCursor: true }).setDepth(20);

        const textoNext = this.add.text(
            800,
            585,
            "Siguiente nivel ➜",
            {
                font: "18px Arial",
                color: "#FFFFFF",
                fontStyle: "bold"
            }
        ).setOrigin(0.5)
         .setInteractive({ useHandCursor: true })
         .setDepth(21);

        const siguienteNivel = () => {
            this.scene.start("CasitaScene");
        };

        btnNext.on("pointerdown", siguienteNivel);
        textoNext.on("pointerdown", siguienteNivel);
    }

    // ==========================================
    // CREAR FIGURAS GEOMÉTRICAS
    // ==========================================
    crearFigura(tipo, x, y, tamano, color, desdePaleta = false) {

        let figura;

        if (tipo === "cuadrado") {

            figura = this.add.rectangle(
                x, y,
                tamano,
                tamano,
                color
            ).setStrokeStyle(3, 0xFFFFFF);
        }

        if (tipo === "rectangulo") {

            figura = this.add.rectangle(
                x, y,
                tamano * 1.5,
                tamano * 0.8,
                color
            ).setStrokeStyle(3, 0xFFFFFF);
        }

        if (tipo === "triangulo") {

            figura = this.add.triangle(
                x, y,
                0, tamano,
                tamano, tamano,
                tamano / 2, 0, 
                color
            ).setStrokeStyle(3, 0xFFFFFF);
        }

        if (tipo === "circulo") {

            figura = this.add.circle(
                x, y,
                tamano / 2,
                color
            ).setStrokeStyle(3, 0xFFFFFF);
        }

        if (!figura) return null;

        // GUARDAR INFORMACIÓN
        figura.setData("tipo", tipo);
        figura.setData("tamano", tamano);
        figura.setData("color", color);
        figura.setData("desdePaleta", desdePaleta);
        figura.setData("origenX", x);
        figura.setData("origenY", y);

        figura.setDepth(desdePaleta ? 5 : 10);

        // HACER ARRASTRABLE
        figura.setInteractive({ useHandCursor: true });

        this.input.setDraggable(figura);

        // MOVIMIENTO
        figura.on("drag", (pointer, dragX, dragY) => {

            figura.x = dragX;
            figura.y = dragY;
        });

        // AL TERMINAR DE ARRASTRAR
        figura.on("dragend", () => {

            if (desdePaleta) {

                const dentro = Phaser.Geom.Rectangle.Contains(
                    this.zonaConstruccion,
                    figura.x,
                    figura.y
                );

                if (dentro) {

                    // CREAR COPIA EN LA ZONA
                    const nuevaFigura = this.crearFigura(
                        tipo,
                        figura.x,
                        figura.y,
                        tamano,
                        color,
                        false
                    );

                    this.figurasColocadas.push(nuevaFigura);
                }

                // REGRESAR FIGURA ORIGINAL A LA PALETA
                figura.x = figura.getData("origenX");
                figura.y = figura.getData("origenY");
            }
        });

        return figura;
    }
}
