
//the gameOver class create GUI for endScreen when the game over prompting you to play again or go to the main menu 

class gameOver {
  
  constructor() {
    this.angle = 0
  }
  
  display(){
    
    this.angle+= 0.1
    cursor()
    rectMode(CENTER)
    textAlign(CENTER)
    background(66, 164, 245);
    noStroke()
     fill ("rgb(31, 112, 242)");
    if ( mouseX>=125 && mouseX<=275 && mouseY>=310 && mouseY<=350 ) { 
         fill("rgb(12,88,210)"); 
     }      
    noStroke()
     rect(200, 320+sin(this.angle), 150, 40,5);  
     fill(256);
    textSize(30)
     text("Play", 200, 330+sin(this.angle));     
    
    fill ("rgb(31, 112, 242)");
    if ( mouseX>=125 && mouseX<=275 && mouseY>=350 && mouseY<=390 ) { 
         fill("rgb(12,88,210)"); 
     }      
    
    timer = timer
     rect(200, 370+sin(this.angle), 150, 40,5);  
     fill(256);
    textSize(30)
     text("Menu",200 , 380+sin(this.angle));     
    
    fill(256)
    textSize(45)
    textFont("Jersey 15")
     textSize(65)
    fill("rgb(248,171,91)");
    if(count == 7){
      
      text('Perfect✓',200,170);
    }
    else if (count >5){
       text('Well Done!',200,170);
    }
    else if(count >3){
       push()
            textLeading(40)
            text('Need \nImprovements!',200,150);
      pop()
    }
    else{
    
      push()
      textLeading(50)
      text('Better Luck \nNext Time!',200,150);
      pop()
    }
   
   
    textSize(45)
    text("Caught: " + count + "/7 fish", 200, 260); 
    
   
 if(count >= highScore) {
   
   highScore = count
    
 }
  text("Highscore:  "  + highScore+ " fish", 200, 80); 
    
  }
  
}