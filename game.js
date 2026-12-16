// The fishMaker class creates all the fish in game with different properties and does some of the logic in game
class fishMaker extends fish {
  
  constructor(x,y,speed,r,g,b,falseVar,size) {
  super(x,y,speed,r,g,b);
    
    this.caught = falseVar
    this.pulled = falseVar
    this.size = size
   
  }
  
  display(){
    
    if(this.pulled  == true){
      
      noStroke();
    fill(  this.r, this.g, this.b);
    ellipse(this.x, this.y, this.size-5, this.size+15);
    triangle(this.x, this.y+20, this.x-5, this.y+40, this.x+5, this.y+40); 
      fill(256)
   circle(this.x+5,this.y-5,10)
      fill(0)
   circle(this.x+5,this.y-5,5)
  noFill()
  rect(15,220,70,50)
      
      
    }
    
    else{
    noStroke();
    fill(  this.r, this.g, this.b);
    ellipse(this.x, this.y, this.size+20, this.size-5);
    triangle(this.x+12, this.y, this.x+42, this.y+10, this.x+42, this.y-10); 
    fill(256)
    circle(this.x-12,this.y-5,10)
      fill(0)
    circle(this.x-12,this.y-5,5)
      
      
    if(this.timer > 200){
       fill(  this.r, this.g, this.b);
       circle(this.x-12,this.y-5,10)
       }
    if(this.timer > 220){
       this.timer = 0
       }
      
      noFill()
      stroke(0)
      angleMode(DEGREES)
      beginShape()
      

      
      endShape(CLOSE)
    }
    
  }
  update(){
    this.x-=this.speed
    
    this.timer+=this.timerSpeed
    
    if(this.x < -60){
      
      this.x = 430
      this.y = random(0,370)
      this.size = random(25,55)
      this.r = random(50,256)
      this.b = random(50,256)
      this.g = random(50,256)
    }
    
    if( this.caught ==true){
      this.x = mouseX
      this.y = mouseY
   
    }
    
    if(this.caught ==true && this.x >=98 && this.x <=102   ){
      
      this.pulled = true
     
      
    }
    
    if(this.pulled ==true && coll == true){
      
      this.x = 500
      this.y = random(0,400)
      this.size = random(25,55)
      this.r = random(50,256)
      this.b = random(50,256)
      this.g = random(50,256)
      this.speed = random(1,3)
      this.pulled = false
      this.caught = false
      fishCaught = false
    }
      
  }
  
  get fishPulledInfo() {
    
    return this.pulled
  }
  get fishCaughtInfo() {
    
    return this.caught
  }
 
  intersect(other){
    if (dist(other.lineX,other.lineY,this.x,this.y)< 50){
      return true;
    }
    else{
      return false;
    }
    
  }
  
  toString(){
    return ("fish x-"+this.x+", fish y-"+this.y +",caught: " + this.caught )
  }
  
  reset(){
    coll = false
    fishCaught = false;
    fishPulled=false;
    
    this.pulled=false
    this.caught=false
   
    this.x = 430
      this.y = random(0,370)
      this.size = random(25,55)
      this.r = random(50,256)
      this.b = random(50,256)
      this.g = random(50,256)
  }
}

  
// the  messageClass creates instruction in the game
class messageClass {
  
  constructor() {
  this.message = ""
  }
  
  set messageSet(newMessage){
    this.message = newMessage
   
  }
  display(){
    noStroke()
    textSize(30)
    fill(256)
    textAlign(CENTER)
    text(this.message,200,25)
    textAlign(LEFT)
  }
  
}

//The class game creates GUI and the logic for the game
class game {

  constructor() {
    this.lineX = mouseX
    this.lineY = mouseY
    this.countQuiz = 0
    
    for(let i = 0;i < 4;i++){
      
      WaveIntroArray [i] = new wave();
    }
  }
  
  display(){
   textAlign(LEFT)
    this.lineX = mouseX
    this.lineY = mouseY
 
    background(66, 164, 245)
    
  let c1 = color(134, 221, 227);
  let c2 = color(66, 164, 245);
  
    
    for(let y=0; y<height; y++){
    let n = (map(y,0,height,0,1));
    let newc = lerpColor(c1,c2,n);
    stroke(newc);
    line(0,y,width, y);  
  }
  
    
 
    
    for(let i =0 ; i<bubbleArray.length; i++){
    
      bubbleArray[i].display()
      
      bubbleArray[i].update()
    
    }
    for(let i = 0;i < WaveIntroArray.length;i++){
      
      WaveIntroArray [i].waveDisplay();
      WaveIntroArray [i].update();
    }
    
  
  let topColor1 = color(237, 201, 175);    
  let bottomColor1 = color(194, 155, 93);  

  let gradientStart = height * 0.95; 
  let gradientEnd = height;         

  for (let y = gradientStart; y < gradientEnd; y++) {
    let inter = map(y, gradientStart, gradientEnd, 0, 1);  
    let gradientColor = lerpColor(topColor1, bottomColor1, inter);
    stroke(gradientColor);
    line(0, y, width, y);                                
  }
   
    
    noFill()
     stroke(240, 187, 232);
    arc(mouseX+10,mouseY+15,10,20,180,360)
  // fishing line
  stroke(0, 0,  0);//sienna
  strokeWeight(3);
 
  line(100, 0, this.lineX, this.lineY);
  fill(160, 82,  45);//sienna
  
    angleMode(DEGREES)
    noFill()
    arc(mouseX+5,mouseY,10,20,-5,180)
    
 
  //display and move the message
  stroke(160, 82,  45);//sienna
  text(message, messageX, messageY);
  
    noCursor()
 
  //move the fish
      for(let i =0 ; i<fishArray.length; i++){
        
         MessageArray.display()
        
    //console.log("this caught:"+fishArray[i].fishCaughtInfo)
   
        
      if(fishArray[i].fishCaughtInfo && fishArray[i].fishPulledInfo)  {
        textSize(30)
        fill(0)
      
        
        MessageArray.messageSet = "Place The Fish In Bucket!"
        //console.log("hi 1")
        
      }
      else if (fishArray[i].fishCaughtInfo){
        textSize(30)
        fill(0)
        //console.log("hi 5")
        MessageArray.messageSet = "Make Line straight!"
      }
        else{
          textSize(30)
        fill(0)
      
        MessageArray.messageSet = ""
        }
      
      fill(150);
  if ( mouseX>15 && mouseX < 85 && mouseY > 210 && mouseY <260 && fishPulled == true){
      fill(0)
    
    
    
      }
//bucket drawing
  beginShape();
  vertex(25, 260); 
  vertex(70, 260); 
  vertex(85, 210); 
  vertex(15, 210); 
  endShape(CLOSE);
    
      
     }
    
    //console.log(mouseX,mouseY)

  
  fill(256)
  textSize(70)
  text(count, 32,255)
  
  
    
    for(let i =0 ; i<fishArray.length; i++){
    
      fishArray[i].display()
      fishArray[i].update()
      
    }
    
   
    
    noFill()
    stroke("rgb(101,134,101)")
    strokeWeight(5)
    arc(150, 400, 30, 30, 180, 270);
    arc(120, 400, 30, 35,270, 360);
    
    arc(300, 400, 30, 30, 180, 270);
    arc(270, 400, 38, 50,274, 368);
    
    
    fill("rgb(101,134,101)")
    triangle(370, 400, 360, 350, 400, 400);
    
    noStroke()
    fill("rgb(91,90,90)")
    
    beginShape();
    curveVertex(200,400)
  vertex(200, 400); 
  vertex(230, 380); 
  vertex(270, 400); 
  vertex(260, 410); 
  
    
    curveVertex(100,400)
    vertex(50, 400); 
  vertex(60, 375); 
  vertex(90, 400); 
  vertex(70, 410); 
    
     curveVertex(370,400)
    vertex(360, 400); 
  vertex(387, 360); 
  vertex(400, 400); 
  vertex(450, 410); 
    
    endShape(CLOSE);
    
    
    
     noStroke()
    
    
    
    //fill(256)
    //textSize(70)
  
    //text((int)(timer1/30) + "s",0,50)
    fill("rgb(255,255,255)") 
    
    if ( mouseX>=355 && mouseX<=385 && mouseY>=365 && mouseY<=390 ) { 
        fill("rgb(187,187,170)"); // click color
    } 
    rect(370,370,30,5,2)
    rect(370,380,30,5,2)
    rect(370,390,30,5,2)
    
 
  
}
  intersect(other){
    if (other.x>15 && other.x < 85 && other.y > 210 && other.y <260 && other.pulled==true){
    return true
  }
    else{
      
      return false
    }
}
  
}

// the Bubble class create the bubbles seen in the game and quiz
class bubble{
  
  constructor() {
  this.y = 400
  this.x = random(0,400)
  this.rad = random(5,25)
  this.speed = random(1,3)
  this.c = color("rgb(109,219,235)")
    
  }
  
  display(){
     
  fill(this.c)
  this.c.setAlpha(dist(this.x,20,this.x,this.y+25));
  noStroke()
  ellipse(this.x ,this.y+25,this.rad,this.rad)  
  }
  
  update(){
    this.y-=this.speed;
    
    if(this.y < -40){
      this.x = random(0,400)
      this.rad = random(20,30)
   this.speed = random(1,3)
      this.y = 420
    }
  }
  
  
  
}


