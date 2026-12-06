const config = {
    type: Phaser.AUTO,
    width: 990,
    height: 770,
    backgroundColor: "#fff8e7",
    scene: [IntroScene,FigurasScene,TorresScene,CasitaScene,BuscarScene]   // Solo esta escena por ahora
};

const game = new Phaser.Game(config);

