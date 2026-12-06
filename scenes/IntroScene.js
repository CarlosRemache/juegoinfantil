
class IntroScene extends Phaser.Scene {
    constructor() {
        super("IntroScene");
    }

    preload() {
        // Cargar imagen del capibara
        this.load.image("capibara", "assets/juego.jpeg");
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        this.cameras.main.setBackgroundColor("#E8F1D5");

        // IMAGEN DEL CAPIBARA
        const imagen = this.add.image(
            width / 2,
            height * 0.40,
            "capibara"
        );

        imagen.setDisplaySize(550, 600);


        // BOTÓN SIGUIENTE NIVEL
        const btnNext_x = width / 2;
        const btnNext_y = height * 0.88;

        const btnFondo = this.add.rectangle(
            btnNext_x,
            btnNext_y,
            230,
            65,
            0x28a745
        ).setInteractive({ useHandCursor: true });

        const btnTexto = this.add.text(
            btnNext_x,
            btnNext_y,
            "Siguiente nivel ➜",
            {
                font: "22px Arial",
                color: "#ffffff",
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setInteractive({ useHandCursor: true });

        // AVANZAR A LA SIGUIENTE ESCENA
        const siguienteNivel = () => {
            this.scene.start("FigurasScene");
        };

        btnFondo.on("pointerdown", siguienteNivel);
        btnTexto.on("pointerdown", siguienteNivel);
    }
}
