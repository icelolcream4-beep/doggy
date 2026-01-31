function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(50,150,256);
  noStroke();
  fill(0,256,0)
  rect(0,220,1000,1000)
    fill(150,75,0);
  square(100,100,70);
  rect(100,170,10,50);
  rect(105,170,10,50);
  rect(155,170,10,50);
  rect(160,170,10,50);
  fill(190,80,10)
  circle(100,90,50);
  ellipse(80,100,20,40)
  ellipse(120,100,20,40)
  fill(2000,2000,0)
  circle(400,0,200)
  
  fill(0,0,0);
  circle(85,80,10);
  circle(111,80,10);
    noFill();
  strokeWeight(3);
  stroke(0);
  curve(100, 0, 90, 100, 110, 100, 50, 60);
  stroke(150,75,0)
  curve(100, 0, 170, 160, 200, 130, 240, 60);
  
}
