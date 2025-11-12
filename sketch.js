let gifguyload;

function preload() {
  gifguyload = loadImage("jeeb.gif");

  featureList = [];
  var imgCount = 12;
  for (var i = 0; i < imgCount; i++) {
    featureList[i] = loadImage("face" + (i + 1) + ".png");
  }
}

function setup() {
  createCanvas(2100, 2100);
  background(255);
  scaleCanvas(0.40);
  noLoop();
}

function draw() {
  var n = 10;
  setRandomFace = [];
  setRandomColor = [];
  
  for (var s = 0; s < 4; s++) {
    setRandomFace[s] = int(random(0,12))
  }
  for (var z = 0; z < 9; z++) {
    setRandomColor[z] = int(random(0,255))
  }
  
  if (isLooping() == true) {
    for (var i = 0; i < n; i++) {
      for (var j = 0; j < n; j++) {
        var feature = int(random(0, 12));
        var randomFeatureLoop = featureList[feature];
        tint(random(0, 255), random(0, 255), random(0, 255));
        image(randomFeatureLoop, i * (width / n), j * (height / n));
      }
    }
  } else {
      for (var l = 0; l < n; l++) {
        for (var t = 0; t < n; t++) {
        var symbol = int(random(0,4));
        var randomFeatureNoLoop = featureList[setRandomFace[symbol]];
        tint(setRandomColor[(int(random(0,2)))], setRandomColor[(int(random(3,5)))], setRandomColor[(int(random(6,8)))]);
        image(randomFeatureNoLoop, l * (width / n), t * (height / n));
      }
    }
  } 

  noTint();
  image(gifguyload, 840, 840, gifguyload.width, gifguyload.height);
}

function doubleClicked() {
  if (isLooping() === true) {
    noLoop();
  } else {
    loop();
  }
}

function scaleCanvas(displayScale) {
  canvas.style.setProperty('transform', 'scale('+displayScale+')');
  canvas.style.setProperty('transform-origin', 'left top');
}
