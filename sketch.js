function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}

let cobraTamanho = 50;
let posicaoX = 400 - cobraTamanho/2;
let posicaoY = 250 - cobraTamanho/2;
let direcao = 'direita';
let comidaX;
let comidaY;
let larguraTela = 1920;
let alturaTela = 919;
let cobraX = [];
let cobraY = [];
let pontos = 4;
let frameRateJogo = 10;

function setup() {
  createCanvas(larguraTela, alturaTela);
  atualizarPosicaoComida();
  for(let i = 0; i < pontos; i++) {
    cobraX.push(posicaoX - i * cobraTamanho);
    cobraY.push(posicaoY);
  }
}

function draw() {
 frameRate(frameRateJogo);

  background (247, 203, 230); // rosinha

  fill(5, 5, 4);
  textSize(32);
text("pontos de anna: " + (pontos - 4), 30, 50);



  if (encostouNasBordasDaTela()) {
    noLoop();
  }


fill (245, 240, 243)


  desenharCobra();
  desenharComida(comidaX, comidaY, 20);
  mudarDirecao();
  movimentarCobra();
  cobraComeuComida();

  if(cobraComeuComida()) {
    pontos++;
    cobraX.push(cobraX[cobraX.length - 1]);
    cobraY.push(cobraY[cobraY.length - 1]);
    atualizarPosicaoComida();
  }
}

function movimentarCobra() {
  /*if (direcao == 'direita') {
    posicaoX = posicaoX + 5;
  }
  if(direcao == 'esquerda') {
    posicaoX = posicaoX - 5;
  }
  if(direcao == 'cima') {
    posicaoY = posicaoY - 5;
  }
  if(direcao == 'baixo') {
    posicaoY = posicaoY + 5;

  if(direcao == 'parar') {
  posicaoZ = posicaoZ + 0;
  }
  }*/

  let cabecaX = cobraX[0];
  let cabecaY = cobraY[0];

  if(direcao == 'direita'){
  cabecaX = cabecaX + cobraTamanho;
} else if ( direcao == 'esquerda'){
  cabecaX = cabecaX - cobraTamanho;
} else if (direcao == 'cima'){
  cabecaY = cabecaY - cobraTamanho;
  } else if(direcao == 'baixo'){
    cabecaY = cabecaY + cobraTamanho;
  }



cobraX.unshift(cabecaX);
cobraY.unshift(cabecaY);






//Remove último valor da lista
cobraX.pop();
cobraY.pop();
}


function mudarDirecao() {
  if (keyIsDown(RIGHT_ARROW)) {
    direcao = 'direita';
  }
  if (keyIsDown(LEFT_ARROW)) {
    direcao =  'esquerda';
  }
  if (keyIsDown(UP_ARROW)) {
    direcao =  'cima';
  }
  if (keyIsDown(DOWN_ARROW)) {
    direcao =  'baixo';
  }
  if(keyIsDown(SHIFT)){
    direcao = 'parar'
  }
}

function atualizarPosicaoComida() {
  comidaX = floor(random(0, 1720));
  comidaY = floor(random(0, 719));
}

function desenharComida(posicaoX, posicaoY, tamanho) {
  rect(posicaoX, posicaoY, tamanho, tamanho);
}

function encostouNasBordasDaTela() {
let cabecaX = cobraX[0];
let cabecaY = cobraY[0];


  if (cabecaX < 0 || cabecaX > larguraTela - cobraTamanho || cabecaY < 0 || cabecaY > alturaTela - cobraTamanho) {
    return true;
  }
  return false;
}

function desenharCobra() {
  for (let i = 0; i < cobraX.length; i++) {
    rect(cobraX[i], cobraY[i], cobraTamanho, cobraTamanho);
  }
}  


function cobraComeuComida() {
let cabecaX = cobraX[0];
let cabecaY = cobraY[0];

  return(
    cabecaX < comidaX + 20 &&
    cabecaX + cobraTamanho > comidaX &&
    cabecaY < comidaY + 20 &&
    cabecaY + cobraTamanho > comidaY
  );
}
