
//the parent of the fish class
class fish{
  
  constructor(x,y,speed,r,g,b){
   this.x = x
    this.y = y 
    this.speed = speed
    this.r = r
    this.g = g
    this.b = b
    this.timer = 0 
    this.timerSpeed = random(1,3)
  }
  
  display(){
    
    noStroke();
    fill( this.r, this.g, this.b);//salmon
    ellipse(this.x, this.y, 50, 30);
    triangle(this.x+10, this.y, this.x+40, this.y+10, this.x+35, this.y-10); 
    fill(255)
    circle(this.x-12,this.y-5,10)
      fill(0)
    circle(this.x-12,this.y-5,5)
    
  }
  
}

//Other Children class in game.js

//fishSimple class makes the fish in the intro screen
//fishSimple is a child class of fish,the parent class

class fishSimple extends fish {

constructor(x,y,speed,r,g,b){
  super(x,y,speed,r,g,b)
  
  }
  

  display(){
    
 
    noStroke();
    fill( this.r, this.g, this.b);//salmon
    ellipse(this.x, this.y, 50, 30);
    triangle(this.x+10, this.y, this.x+40, this.y+10, this.x+35, this.y-10); 
    fill(255)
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
  }
  
  update(){
    
    this.x -=this.speed
     if(this.x < -40){
       this.speed = random(1,3)
       this.y = random(30,380)
       this.x = 420
       
     }
    this.timer+= this.timerSpeed;
    
    
  }
  

}

// wave class makes waves in the intro screen and game

class wave {
  
  constructor() {
  this.waveX = 450
  this.waveY = random(0,400)
  this.speed = random(1,3)
  }
  
  waveDisplay(){
    
  fill("rgb(40,151,243)");
    
  rect(this.waveX, this.waveY, 80, 7);
  
  
  }
  update(){
    this.waveX  -=this.speed
    if(this.waveX < -100){
      this.waveY = random(0,400)
      this.speed = random(1,3)
      this.waveX =450
    }
    
  }
}

let WaveIntroArray = []
let fishIntroArray = []


// The intro class create the GUI of the intro screen and instantiates all the animation.
class intro {
  
  constructor() {
 
   this.x =0
    for(let i = 0;i < 4;i++){
      
      fishIntroArray [i] = new      fishSimple(430,random(0,370),random(1,3),random(50,255),random(50,255),random(50,255));
      WaveIntroArray [i] = new wave();
    }
  
  }
  
  display(){
     textAlign(LEFT)
    this.x+=0.15
    noStroke()
    background(66, 164, 245)
    
  cursor()
    
    for(let i = 0;i < WaveIntroArray.length;i++){
      
      WaveIntroArray [i].waveDisplay();
      WaveIntroArray [i].update();
    }
    
    
    for(let i = 0;i < fishIntroArray.length;i++){
      
      fishIntroArray [i].display();
      fishIntroArray [i].update();
    }
  
    //play button
    rectMode(CENTER)
     fill (250, 10, 10);//red
     //the code below creates a nice roll over effect
     if ( mouseX>=125 && mouseX<=275 && mouseY>=350 && mouseY<=390 ) { 
        fill(139, 0, 0); // click color
     }      
     rect(200, 370+sin(this.x), 150, 40,5);  // the button    
     fill(255);
      textSize(30)

     textFont("Jersey 15")
     text("Play", 170, 380+sin(this.x));    
     
    triangle(220,385+sin(this.x),220,360+sin(this.x),240,372.5+sin(this.x))
   
   //console.log(mouseX,mouseY)
   
     fill ("rgb(31, 112, 242)");
    
     if ( mouseX>=125 && mouseX<=300 && mouseY>=300 && mouseY<=340 ) { 
        fill("rgb(12,88,210)"); 
     }    
     rect(200, 320+sin(this.x), 150, 40,5);      
    
     fill(255);
     text("How To Play", 135, 327+sin(this.x));    
    
     textSize(100)
    fill(255);
     text('Fishing',80 ,70+sin(this.x))
     text('Sim Quiz!', 55,145+sin(this.x))
    
  }
  
  
  
}