# Portfólio de Brennda Veronez

**Brennda Veronez, n.º 27200**  
CTeSP em Design Multimédia e Audiovisuais, Produção Multimédia, 2026/2027  
Universidade Politécnica de Portalegre

[Abrir o portfólio](https://27200-max.github.io/Portfolio_Brennda_Veronez/) · [Galeria](https://27200-max.github.io/Portfolio_Brennda_Veronez/Portfolio/Base%20Portfolio/index.html#trabalhos) · [Conceito e identidade visual](Portfolio/Base%20Portfolio/README.md)

O portfólio reúne ilustrações e projetos gráficos num caderno de recortes digital. Os dois selos ligam as páginas do site a uma experiência que o visitante pode ativar com a câmera.

## B. Envelope de Segredos

Abra o [selo dourado do portfólio](https://27200-max.github.io/Portfolio_Brennda_Veronez/Portfolio/Ar-%20digital/projeto.html#marcador-digital) no computador. No celular, leia o QR Code ou abra o [leitor digital](https://27200-max.github.io/Portfolio_Brennda_Veronez/Portfolio/Ar-%20digital/ar.html?v=65). Toque em **Iniciar experiência**, autorize a câmera e enquadre o selo na tela. Ative o som.

**O que o selo acrescenta?** O computador mantém a página aberta. Ao apontar o celular, o visitante abre o envelope e descobre a carta e os desenhos no segundo aparelho. A imagem acompanha o selo e a reprodução depende do enquadramento. Esse gesto dá ao visitante o controle da descoberta.

- [Projeto, processo e ficha técnica](https://27200-max.github.io/Portfolio_Brennda_Veronez/Portfolio/Ar-%20digital/projeto.html) e [decisões, testes e créditos](Portfolio/Ar-%20digital/README.md)
- [Demonstração de 24,5 s](Portfolio/Ar-%20digital/documentacao%20do%20processo/demonstracao-ar-digital.mp4) e [versão sem câmera](Portfolio/Ar-%20digital/documentacao%20do%20processo/sem-camara-digital.mp4)
- [Selo dourado original](Portfolio/Base%20Portfolio/imagens/target%20target%20digital.png) e [alvo compilado](Portfolio/Ar-%20digital/target%20selo.mind)

## A. Postal Encantado

No computador, abra o [leitor da webcam](https://27200-max.github.io/Portfolio_Brennda_Veronez/Portfolio/Ar-fisica/ar.html?v=81), clique em **Iniciar experiência** e permita o acesso à câmera. Mostre o selo floral no verso do [postal impresso](Portfolio/Ar-fisica/documentacao%20do%20processo/cartao%20ar%20fisica.pdf). Retire o postal e volte a apresentá-lo.

**O que o postal acrescenta?** Quem recebe o cartão pode guardá-lo e reativá-lo. Os contatos animados acompanham o cartão enquanto a webcam reconhece o selo. Ao retirar o papel, a animação desaparece. Um vídeo comum continuaria a tocar sem o objeto.

- [Projeto, processo e ficha técnica](https://27200-max.github.io/Portfolio_Brennda_Veronez/Portfolio/Ar-fisica/projeto.html) e [decisões, testes e créditos](Portfolio/Ar-fisica/README.md)
- [Demonstração de 35 s](Portfolio/Ar-fisica/documentacao%20do%20processo/demonstracao-ar-fisica.mp4) e [versão sem câmera](Portfolio/Ar-fisica/documentacao%20do%20processo/sem-camara-fisica.mp4)
- [Verso do cartão](Portfolio/Ar-fisica/documentacao%20do%20processo/cartao-verso.png), [selo floral original](Portfolio/Base%20Portfolio/imagens/Selo%20Vintage%20Floral%20de%20Quatro%20C%C3%AAntimos.png) e [alvo compilado](Portfolio/Ar-fisica/targets%20selo%20castanho.mind)

## Decisões e testes

Cada cena usa um marcador de imagem. O MindAR reconhece o selo e o A-Frame apresenta o vídeo sobre a imagem da câmera. Uma máscara de opacidade permite ver a imagem captada ao redor da animação. No postal, o ajuste de posição compensa o selo deslocado no verso. No envelope, a abertura e o fechamento formam um ciclo. Em ambas as experiências, a página só solicita a câmera depois de o visitante iniciar a experiência.

| Indicador | B. Envelope de Segredos | A. Postal Encantado |
|---|---|---|
| Equipamento de reprodução | Samsung A36, Android | Lenovo LOQ-E com webcam, Windows |
| Navegador | Google Chrome | Google Chrome |
| Taxa nominal do vídeo | 20 FPS | 25 FPS |
| Reprodução observada | 9,4 FPS | 23,6 e 24,8 FPS |
| Tempo até o primeiro quadro | 1,16 s | 1,11 s e 1,09 s |
| Recursos após ativação | 6,3 MB | 5,2 MB |
| Dados transferidos | 3,1 MB | 1,9 MB |

O tempo até o primeiro quadro inclui uma pausa programada de 1 segundo após o reconhecimento. Na experiência A, as medições utilizaram uma imagem do cartão exibida em tela. Um teste separado confirmou a leitura do postal impresso. Na B, o celular leu o selo do portfólio aberto no computador.

Os valores de carregamento das duas páginas correspondem aos testes de 13 de dezembro de 2026 no Chrome para Windows, sem cache e sem limitação artificial de rede. São medições de desenvolvimento. A versão de entrega contém cópias locais das bibliotecas. Os dois vídeos de demonstração mostram a utilização das experiências. As animações com som das versões sem câmera duram 13,25 s cada.

## Como abrir a cópia local

Extraia o arquivo e mantenha juntos o arquivo de entrada e a pasta Portfolio. No computador, abra a pasta raiz no VS Code e use o Live Server ou execute o comando abaixo em uma pasta com Python instalado.

```shell
python -m http.server 8000
```

Abra [a página local](http://localhost:8000/) no mesmo computador. Para testar no celular, use um endereço HTTPS acessível pelo aparelho. O QR Code abre a versão publicada no GitHub Pages.

## Créditos

- Brennda Veronez criou a identidade visual e as peças gráficas. Os projetos foram desenvolvidos em HTML, CSS e JavaScript.
- As fichas individuais detalham o trabalho no Illustrator e no After Effects e o uso de ChatGPT na animação do postal e em elementos gráficos.
- [A-Frame 1.6.0](https://aframe.io/releases/1.6.0/aframe.min.js) e [MindAR 1.2.5](https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js) estão em [Portfolio/lib](Portfolio/lib), com as respectivas licenças. A-Frame inclui [Three.js](https://threejs.org/).
- Tipografia do site em [Chomsky](https://www.dafont.com/chomsky.font) e [Elegant Typewriter](https://www.dafont.com/elegant-typewriter.font).
- Os créditos das imagens de fundo e das referências gráficas constam na documentação das respectivas páginas.
- A trilha das duas experiências utiliza [Fairy Dust Magical Chime](https://pixabay.com/sound-effects/musical-fairy-dust-magical-chime-576279/), de Emand_Edroff, sob a licença de conteúdo do Pixabay.
