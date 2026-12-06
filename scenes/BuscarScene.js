class BuscarScene extends Phaser.Scene {

    constructor() {
        super("BuscarScene");
    }

    preload() {

        this.load.image("fondo_buscar", "assets/fondo_buscar.jpeg");

        // =========================
        // AUDIOS DE DIRECCIONES
        // =========================

        this.load.audio("audio_arriba", "assets/audios/arriba.mp3");
        this.load.audio("audio_abajo", "assets/audios/abajo.mp3");
        this.load.audio("audio_izquierda", "assets/audios/izquierda.mp3");
        this.load.audio("audio_derecha", "assets/audios/derecha.mp3");
        this.load.audio("audio_al_lado", "assets/audios/allado.mp3");

    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        this.cuadros = [];

        // =========================
        // FONDO GENERAL
        // =========================

        this.cameras.main.setBackgroundColor("#EAF3F7");


        // =========================
        // ZONAS DE RESPUESTA
        // =========================
        this.zonasRespuesta = [

            {
                nombre: "ARRIBA",
                direccionCorrecta: "ARRIBA",
                x: 650,
                y: 200,
                ancho: 200,
                alto: 100,
                completada: false
            },

            {
                nombre: "ABAJO",
                direccionCorrecta: "ABAJO",
                x: 650,
                y: 500,
                ancho: 200,
                alto: 100,
                completada: false
            },

            {
                nombre: "IZQUIERDA",
                direccionCorrecta: "IZQUIERDA",
                x: 420,
                y: 350,
                ancho: 180,
                alto: 120,
                completada: false
            },

            {
                nombre: "DERECHA",
                direccionCorrecta: "DERECHA",
                x: 890,
                y: 350,
                ancho: 150,
                alto: 180,
                completada: false
            },

            {
                nombre: "AL LADO",
                direccionCorrecta: "AL LADO",
                x: 625,
                y: 350,
                ancho: 150,
                alto: 150,
                completada: false
            }



        ];


                // =========================
        // VISUALIZAR ZONAS DE RESPUESTA
        // =========================

        //this.zonasRespuesta.forEach(zona => {

        //    this.add.rectangle(
        //        zona.x,
        //        zona.y,
        //        zona.ancho,
        //        zona.alto
        //    )
        //    .setStrokeStyle(3, 0xFF0000)
        //    .setFillStyle(0xFF0000, 0.20)
        //    .setDepth(10);

        // });

        
        // =========================
        // MENSAJE DE RESULTADO
        // =========================

        this.mensajeResultado = this.add.text(
            650,
            620,
            "",
            {
                font: "25px Arial",
                color: "#174B72",
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setDepth(40);

        // =========================
        // TITULO
        // =========================

        this.add.text(
            w / 2,
            35,
            "¡Aprendamos las direcciones!",
            {
                font: "30px Arial",
                color: "#174B72",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        // =========================
        // PANEL IZQUIERDO
        // =========================

        const panelX = 150;
        const panelY = 350;
        const panelW = 260;
        const panelH = 590;

        const panel = this.add.rectangle(
            panelX,
            panelY,
            panelW,
            panelH,
            0xFFFFFF
        );

        panel.setStrokeStyle(3, 0xB8DCE8);
        panel.setDepth(1);

        this.add.text(
            panelX,
            125,
            "DIRECCIONES",
            {
                font: "22px Arial",
                color: "#174B72",
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setDepth(2);

        this.add.text(
            panelX,
            155,
            "Selecciona y arrastra",
            {
                font: "15px Arial",
                color: "#64808D"
            }
        ).setOrigin(0.5).setDepth(2);

        // =========================
        // ZONA DERECHA
        // =========================

        const zonaX = 650;
        const zonaY = 350;
        const zonaW = 650;
        const zonaH = 490;

        const zona = this.add.rectangle(
            zonaX,
            zonaY,
            zonaW,
            zonaH,
            0xFFFFFF
        );

        zona.setStrokeStyle(4, 0x8BC4D8);
        zona.setDepth(1);

        const imagen = this.add.image(
            zonaX,
            zonaY,
            "fondo_buscar"
        );

        imagen.setDisplaySize(
            zonaW - 20,
            zonaH - 20
        );

        imagen.setDepth(2);

        // =========================
        // CUADROS DE DIRECCIONES
        // =========================

        const direcciones = [

            {
                texto: "ARRIBA",
                color: 0x3498DB,
                audio: "audio_arriba"
            },

            {
                texto: "ABAJO",
                color: 0xE67E22,
                audio: "audio_abajo"
            },

            {
                texto: "IZQUIERDA",
                color: 0x27AE60,
                audio: "audio_izquierda"
            },

            {
                texto: "DERECHA",
                color: 0x9B59B6,
                audio: "audio_derecha"
            },

            {
                texto: "AL LADO",
                color: 0xF1C40F,
                audio: "audio_al_lado"
            }

        ];

        direcciones.forEach((direccion, index) => {

            const x = panelX;
            const y = 210 + (index * 75);

            const cuadro = this.add.rectangle(
                x,
                y,
                170,
                45,
                direccion.color
            );

            cuadro.setStrokeStyle(3, 0xFFFFFF);
            cuadro.setDepth(5);

            const texto = this.add.text(
                x,
                y,
                direccion.texto,
                {
                    font: "20px Arial",
                    color: "#FFFFFF",
                    fontStyle: "bold"
                }
            ).setOrigin(0.5).setDepth(6);

            cuadro.setInteractive({
                useHandCursor: true
            });

            this.input.setDraggable(cuadro);

            // =========================
            // GUARDAR INFORMACIÓN
            // =========================

            this.cuadros.push({

                cuadro: cuadro,
                texto: texto,

                xInicial: x,
                yInicial: y,

                audio: direccion.audio

            });

            // =========================
            // REPRODUCIR AUDIO INDIVIDUAL
            // =========================

            cuadro.on("pointerdown", () => {

                this.reproducirAudio(direccion.audio);

            });

        });

        // =========================
        // ARRASTRAR CUADROS
        // =========================

        this.input.on("drag", (pointer, objeto, dragX, dragY) => {

            objeto.x = dragX;
            objeto.y = dragY;

            const elemento = this.cuadros.find(
                item => item.cuadro === objeto
            );

            if (elemento) {

                elemento.texto.setPosition(
                    dragX,
                    dragY
                );

                objeto.setDepth(20);
                elemento.texto.setDepth(21);

            }

        });

        // =========================
        // FINALIZAR ARRASTRE Y VALIDAR
        // =========================
        this.input.on("dragend", (pointer, objeto) => {

            const elemento = this.cuadros.find(
                item => item.cuadro === objeto
            );

            if (!elemento) return;

            objeto.setDepth(5);
            elemento.texto.setDepth(6);

            const zonaEncontrada = this.zonasRespuesta.find(zona => {

                return (
                    Phaser.Geom.Rectangle.Contains(
                        new Phaser.Geom.Rectangle(
                            zona.x - zona.ancho / 2,
                            zona.y - zona.alto / 2,
                            zona.ancho,
                            zona.alto
                        ),
                        objeto.x,
                        objeto.y
                    )
                    && !zona.completada
                );

            });

            if (zonaEncontrada) {

                if (elemento.texto.text === zonaEncontrada.direccionCorrecta) {

                    this.mensajeResultado.setText(
                        "¡Muy bien! Respuesta correcta"
                    );

                    this.mensajeResultado.setColor("#27AE60");

                    zonaEncontrada.completada = true;

                    elemento.cuadro.disableInteractive();

                    elemento.cuadro.setAlpha(0.5);
                    elemento.texto.setAlpha(0.5);

                    elemento.completado = true;

                    const todasCompletadas = this.zonasRespuesta.every(
                        zona => zona.completada
                    );

                    if (todasCompletadas) {

                        this.mensajeResultado.setText(
                            "¡Excelente! Completaste todas las direcciones"
                        );

                    }

                } else {

                    this.mensajeResultado.setText(
                        "¡Inténtalo nuevamente!"
                    );

                    this.mensajeResultado.setColor("#E74C3C");

                    this.regresarCuadro(elemento);

                }

            } else {

                this.regresarCuadro(elemento);

            }

        });

        // =========================
        // BOTON REINICIAR
        // =========================

        this.crearBoton(
            panelX,
            600,
            "↻ REINICIAR",
            0xE67E22,
            () => this.reiniciarCuadros()
        );


                // =========================
        // BOTON VOLVER A OTRA PAGINA
        // =========================

        this.crearBoton(
             w / 2,
            700,
            "VOLVER A INICIO",
            0x174B72,
            () => {
                this.scene.start("IntroScene");
            }
        );

    }




    // =========================
    // REPRODUCIR AUDIO
    // =========================

    reproducirAudio(nombreAudio) {

        if (this.sonidoDireccion) {

            this.sonidoDireccion.stop();
            this.sonidoDireccion.destroy();

        }

        this.sonidoDireccion = this.sound.add(nombreAudio);

        this.sonidoDireccion.play();

    }
    // =========================
    // REGRESAR CUADRO
    // =========================

    regresarCuadro(elemento) {

        elemento.cuadro.setPosition(
            elemento.xInicial,
            elemento.yInicial
        );

        elemento.texto.setPosition(
            elemento.xInicial,
            elemento.yInicial
        );

    }



    // =========================
    // CREAR BOTON
    // =========================

    crearBoton(x, y, texto, color, accion) {

        const fondo = this.add.rectangle(
            x,
            y,
            180,
            48,
            color
        ).setInteractive({
            useHandCursor: true
        }).setDepth(30);

        fondo.setStrokeStyle(2, 0xFFFFFF);

        const txt = this.add.text(
            x,
            y,
            texto,
            {
                font: "18px Arial",
                color: "#FFFFFF",
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setDepth(31);

        fondo.on("pointerdown", accion);
        txt.setInteractive().on("pointerdown", accion);

    }

    // =========================
    // REINICIAR CUADROS
    // =========================
    reiniciarCuadros() {

        // REINICIAR TODOS LOS CUADROS

        this.cuadros.forEach(elemento => {

            elemento.cuadro.setPosition(
                elemento.xInicial,
                elemento.yInicial
            );

            elemento.texto.setPosition(
                elemento.xInicial,
                elemento.yInicial
            );

            elemento.cuadro.setDepth(5);
            elemento.texto.setDepth(6);

            elemento.cuadro.setAlpha(1);
            elemento.texto.setAlpha(1);

            elemento.cuadro.setInteractive({
                useHandCursor: true
            });

            elemento.completado = false;

        });

        // REINICIAR ZONAS

        this.zonasRespuesta.forEach(zona => {

            zona.completada = false;

        });

        // LIMPIAR MENSAJE

        this.mensajeResultado.setText("");

        // DETENER AUDIO

        if (this.sonidoDireccion) {

            this.sonidoDireccion.stop();
            this.sonidoDireccion.destroy();

            this.sonidoDireccion = null;

        }

    }

}
