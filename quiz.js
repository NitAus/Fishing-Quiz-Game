
// The quiz class make the quiz screen with question and multiple-choice options and checks if wrong or right

class quiz {
  constructor(options){
    
  this.option = options;
  this.click = "none"
  this.timerText = 0
  this.AllowPressed = false
  this.angle = 0
    
  
    
  }
  
  //display all the GUI for the quiz
  display(){
    
    
    this.angle+=0.1
    textAlign(CENTER)
    rectMode(CORNER)
    background(66, 164, 245)
    
    for(let i =0 ; i<bubbleArray.length; i++){
    
      bubbleArray[i].display()
      
      bubbleArray[i].update()
    
    }
    textLeading()
    textSize(27)
    fill(255);
    text(this.option[8], 5, 10,390); 
    
    cursor()
    
    
   //console.log("this.click: " + this.click)
   // console.log("this.isPressed: " + this.AllowPressed)
      
      
    
 if( this.AllowPressed == false){
    rectMode(CENTER)
     
    textSize(20)
    textAlign(LEFT)
    rectMode(CORNER)
    text(this.option[7],15,132,390)
    rectMode(CENTER)
    textAlign(CENTER)
    
   
   fill ("rgb(31, 112, 242)");
     if ( mouseX>=10 && mouseX<=190 && mouseY>=265 && mouseY<=315 ) { 
        fill("rgb(12,88,210)"); 
     }      
     rect(100,290,180,50,5);    
     fill(255);
     textSize(22)

     textFont("Jersey 15")
     rectMode(CORNER)
     text(this.option[1], 100, 300); 
     rectMode(CENTER)
   
   
   
    fill ("rgb(31, 112, 242)");
     if ( mouseX>=10 && mouseX<=190 && mouseY>=325 && mouseY<=375 ) { 
      fill("rgb(12,88,210)"); 
     }      
     rect(100,350,180,50,5);    
     fill(255);
    
 rectMode(CORNER)
     textFont("Jersey 15")
     text(this.option[2], 100, 360); 
   rectMode(CENTER)
   
    
    
   fill ("rgb(31, 112, 242)");
     if ( mouseX>=210 && mouseX<=390 && mouseY>=265 && mouseY<=315 ) { 
       fill("rgb(12,88,210)"); 
     }      
     rect(300,290,180,50,5);    
     fill(255);
     
 rectMode(CORNER)
     textFont("Jersey 15")
  
     text(this.option[3], 300, 300); 
    
    rectMode(CENTER)
    //console.log(this.click)
   
   
   
   fill ("rgb(31, 112, 242)");
     if ( mouseX>=210 && mouseX<=390 && mouseY>=325 && mouseY<=375 ) { 
       fill("rgb(12,88,210)"); 
     }      
     rect(300,350,180,50,5);    
     fill(255);
     
 rectMode(CORNER)
     textFont("Jersey 15")
    
     text(this.option[4], 300, 360); 
    rectMode(CENTER)
  }
    
    
}
  // check if question are wrong or correct
  checker(){
    
    if(this.click == this.option[0] ){
       
      this.timerText++
      coll=false
      textSize(100)
      fill("rgb(25,222,25)")
      background("rgb(167,216,167)")
      text("CORRECT",200,200)
      
      if( this.timerText >70){
        
         count++
        quiz1[countQuiz].reset()
        
        if( countQuiz >=6){
           screen = "gameOver"
          } 
        else{
            countQuiz++
           screen = "game"
        }
        
       
        
       for(let i =0 ; i<fishArray.length; i++){
           fishArray[i].reset()
        }
        
      
  
      }
      
      
    }
    
    if(this.click != this.option[0] &&this.click != "none"){
      rectMode(CORNER)
      textSize(100)
      textAlign(CENTER)
      fill("#F44336")
      text("WRONG!",200,200)
      textSize(27)
      
      fill(256)
      text(this.option[6],5,280,390)
      
      
      fill ("rgb(31, 112, 242)");
     if ( mouseX>=112 && mouseX<=287 && mouseY>=230 && mouseY<=270 ) { 
        fill("rgb(12,88,210)"); 
     }    
      rectMode(CENTER)
     rect(200,250,175,40,5);    
     fill(255);
     
 
     textFont("Jersey 15")
    
    if(countQuiz == 6){
     
      text("Finish", 200, 260); 
      
    }
      else{
        
        text("Back To Game", 200, 260); 
      }
      
    }
    
    
    
  }
  //sends if button was pressed
  get buttonInfo(){
      
      return this.AllowPressed
    }
  
  
  // receives button pressed by using setter
  // allow the button to be pressed one time only
  set buttonInfo(click){
    
     
      if (this.AllowPressed == false) {
        
      this.AllowPressed = true; 
        
      this.click = click;
      
    } 
    
  }
  // reset all variable
  reset(){
    this.AllowPressed = false
    this.click = "none"
    this.timerText = 0
  }
  
}


