
AFRAME.registerComponent("animacao-postal", {

    init: function () {

        this.totalFrames = 100;
        this.fps = 20;
        this.frames = [];
        this.ativo = false;
        this.inicio = 0;

        this.canvas = document.createElement("canvas");
        this.canvas.width = 598;
        this.canvas.height = 417;

        this.ctx = this.canvas.getContext("2d");

        this.textura = new THREE.CanvasTexture(this.canvas);
        this.textura.colorSpace = THREE.SRGBColorSpace;

        this.material = new THREE.MeshBasicMaterial({
            map: this.textura,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide
        });

        const aplicarMaterial = () => {
            const mesh = this.el.getObject3D("mesh");

            if (mesh) {
                mesh.material = this.material;
            }
        };

        this.el.addEventListener("object3dset", aplicarMaterial);
        aplicarMaterial();

        for (let i = 1; i <= this.totalFrames; i++) {

            const imagem = new Image();

            const numero = String(i).padStart(4, "0");

            imagem.src = `./animacao-postal/frame_${numero}.png`;

            imagem.onerror = () => {
                console.error("Erro ao carregar:", imagem.src);
            };

            this.frames.push(imagem);
        }

        const target = this.el.parentEl;

        target.addEventListener("targetFound", () => {

            this.ativo = true;
            this.inicio = performance.now();

            document.getElementById("mensagem").style.display = "none";

        });

        target.addEventListener("targetLost", () => {

            this.ativo = false;

            document.getElementById("mensagem").style.display = "block";

        });

    },

    tick: function () {

        if (!this.ativo) return;

        const tempo = performance.now() - this.inicio;

        const indice = Math.floor(
            tempo / (1000 / this.fps)
        ) % this.totalFrames;

        const imagem = this.frames[indice];

        if (imagem && imagem.complete && imagem.naturalWidth > 0) {

            this.ctx.clearRect(
                0,
                0,
                this.canvas.width,
                this.canvas.height
            );

            this.ctx.drawImage(imagem, 0, 0);

            this.textura.needsUpdate = true;
        }
    }
});
