// The howToPlay class create the GUI for the how to play section in the main menu

class howToPlay{
  
  constructor() {
  this.angle = 0
  }
  
  display(){
      textFont("Jersey 15")
    this.angle+=0.1
    background(66, 164, 245);
    fill("rgb(248,171,91)");
    textSize(70);
    textAlign(CENTER)
    text ("How To Play?", 200, 100);
    textSize(20);
    fill(255);
    text("Use the mouse to catch 7 fish with the fishing rod. Use the mouse to straighten the line. Then, drop the fish in the bucket. Afterward, you will answer a question. If you get it right, you catch the fish. If wrong, the fish escapes! Good luck!!!", 200, 150,350);
    
    textAlign(LEFT)
     
     fill("rgb(31, 112, 242)");
     if ( mouseX>=275 && mouseX<=415 && mouseY>=365&& mouseY<=395 ) { 
        fill("rgb(12,88,210)"); 
     }     
     rect(345, 380+sin(this.angle), 70, 30,5);  
     
      fill(256);
     textSize(20);
     text("Menu", 325, 385+sin(this.angle));
     
     
  }
}

