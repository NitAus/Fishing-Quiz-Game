 
let quiz1= []
//array filled with all quiz questions
let question= [
  //0
  ["buttonUpLeft","0","null","undefined"," NaN",1,"0 is correct because Java initializes integer arrays with a default value of 0.","","What is the default value of elements in an integer array in Java?"],
  //1
 ["buttonBottomLeft","numbers[1]","numbers[0]","numbers.first","numbers[-1]",2,"Array indexing in Java starts at 0. numbers[0] is correct.","","How do you access the first element of an array named numbers in Java?"],
  //2
  ["buttonBottomLeft","9","10","11","Cannot determine",2,"10 is correct because the array was initialized with new int[10], so it has 10 elements.","","What is the length of the array int[] arr = new int[10];"],
  //3
  ["buttonBottomRight","array.size()",
"array.getLength()","array.length()","array.length",4,"The correct property for finding the length of an array in Java is array.length","","Which method can be used to find the length of an array in Java?"],
//4
  ["buttonUpLeft","A","B","C","D",1,"Arrays in Java have a fixed size and cannot grow or shrink so the answer is-the size of an array is fixed." ,"A. The size of an array is fixed once declared.\nB. Arrays can store multiple data types.\nC. Arrays can grow or shrink. \nD. Array's index starts from a negative number.","What is true about arrays in Java?"],
//5
["buttonBottomRight","2","6","8","4",4," The loop doubles each element. arr[1] was 2, so it becomes 4.","int[] arr = {1, 2, 3, 4};\nfor (int i = 0; i < arr.length; i++) {\n ‎ ‎ ‎ ‎ ‎ arr[i] *= 2;\n}\nSystem.out.println(arr[1]);","What is printed by the following code?"],
//6
["buttonBottomLeft","A","C","B","D",2," Accessing or assigning beyond the array size throws ArrayIndexOutOfBoundsException.","A. The array resizes to accommodate the value.\nB. The value is ignored.\nC. An ArrayIndexOutOfBoundsException is thrown.\nD. The program crashes without any error message.","What happens if you assign a value to an index greater than the array size in Java?"],
  
]


//let endLineX=140, endLineY=340;
let coll =false
let count = 0

let fishCaught=false, fishPulled=false;

let screen = "intro"

let  highScore = 0

let message="Move the mouse to catch the fish. When the fishing line is straight, pull the fish out. Release the fish by clicking the mouse.";
let messageX = 500, messageY = 394;

let timer = 0
    
let y1 = 200;

//let timer1 = 0

let fishArray = []
let bubbleArray = []
let MessageArray;

let countQuiz =0

function setup() {
  //shuffle question into random order
  question = shuffle(question)
  createCanvas(400, 400);
  
  introVar = new intro()
  HowToPlayVar = new howToPlay()
  GameOverVar = new gameOver()
  gameVar = new game()

  c1 = color(113, 157, 227);
  c2 = color(178, 201, 237);
  
MessageArray = new messageClass()
 
  for(let i = 0;i <5 ;i++){
    
    fishArray[i] = new fishMaker(500,random(0,370),random(1,3),random(50,256),random(50,256),random(50,256),false,random(25,55),);
  }
  
  for(let i = 0;i <5 ;i++){
    
    bubbleArray[i] = new bubble();
  }
  
  quiz1[0] = new quiz(question[0])
  quiz1[1] = new quiz(question[1])
  quiz1[2] = new quiz(question[2])
  quiz1[3] = new quiz(question[3])
  quiz1[4] = new quiz(question[4])
  quiz1[5] = new quiz(question[5])
  quiz1[6] = new quiz(question[6])
  
  
  
  
}



function draw() {
  
  //console.log("CountQuiz: "+ countQuiz)
   // console.log("Count: "+ count)
  //console.log("Screen: "+ screen)
  if(screen == "quiz"){
  
    quiz1[countQuiz].display()
    quiz1[countQuiz].checker()
    

  }
  if (screen == "intro"){
    introVar.display();
    
  }
  
   if (screen == "howToPlay"){
     HowToPlayVar.display();
  }
   
  if (screen == "gameOver"){
     GameOverVar.display();
  }

  if (screen == "game"){
   gameVar.display();
    
 
    for(let i = 0;i <5 ;i++){
      
      
      if(fishArray[i].intersect(gameVar)){
        if(fishCaught ==false ){
          fishArray[i].caught  = true
          fishCaught = true
        }
      }
      //console.log(fishArray[i].toString())
    }
    
  }
  
}
//check if mouse is pressed
function mouseClicked(){
  
  for(let i =0 ; i<fishArray.length; i++){
   
  if(gameVar.intersect(fishArray[i])){
        coll =true
   
  
    screen = "quiz"
    
        
      }
  
if (fishArray[i].caught && coll != true){
    //reset all the fish variables
    fishCaught = false;
    fishPulled=false;
  
    fishArray[i].pulled=false
    fishArray[i].caught=false
    fishArray[i].x=mouseX -50
    
}
  

      }
  

if (mouseX>=125 && mouseX<=275 && mouseY>=350 && mouseY<=390  && screen == "intro"){
  screen = "game";
  count = 0
  timer1 =0 
  question = shuffle(question)
  countQuiz = 0
}
  
else if (mouseX>=125 && mouseX<=275 && mouseY>=310 && mouseY<=350 && screen == "gameOver"){
  screen = "game";
  timer1 = 0
  count = 0
  countQuiz = 0
  question = shuffle(question)
  
  for(let i = 0;i < fishArray.length;i++){
    
    fishArray[i].reset()
  }
}
else if(mouseX>=125 && mouseX<=275 && mouseY>=350 && mouseY<=390 && screen == "gameOver"){
  timer1 = 0
  question = shuffle(question)
  screen = "intro"
    
  }
  
else if(mouseX>=355 && mouseX<=385 && mouseY>=365 && mouseY<=395 && screen == 'game'){
  
  screen = "intro"
}
  
else if(mouseX>=125 && mouseX<=300 && mouseY>=300 && mouseY<=340  && screen == 'intro' ){
  
  screen = "howToPlay"
}
else if ( mouseX>=275 && mouseX<=415 && mouseY>=365&& mouseY<=395 && screen == "howToPlay"){
  screen = "intro"
}

  
if(mouseX>=112 && mouseX<=287 && mouseY>=230 && mouseY<=270 && screen == "quiz" && quiz1[countQuiz].buttonInfo == true ){
   
   
   coll = false
  
  quiz1[countQuiz].reset()

  if( countQuiz >= 6){
     screen = "gameOver"
  } else{
       countQuiz++
    screen = "game"
  }
  
  for(let i =0 ; i<fishArray.length; i++){
    fishArray[i].reset()
  }
  
  
   }
  
  
 


  if ( mouseX>=10 && mouseX<=190 && mouseY>=325 && mouseY<=375 && screen == "quiz"){
  
   
    quiz1[countQuiz].buttonInfo = "buttonBottomLeft";
   
  
}
  else if ( mouseX>=10 && mouseX<=190 && mouseY>=265 && mouseY<=315 && screen == "quiz" ){
   
    
    quiz1[countQuiz].buttonInfo = "buttonUpLeft";
   
    
}
  else if ( mouseX>=210 && mouseX<=390 && mouseY>=325 && mouseY<=375 && screen == "quiz" ){
   
   
    quiz1[countQuiz].buttonInfo = "buttonBottomRight";
   

}
  else if ( mouseX>=210 && mouseX<=390 && mouseY>=265 && mouseY<=315  && screen == "quiz" ){
   
   
    quiz1[countQuiz].buttonInfo = "buttonUpRight";
    
      
    }
   

  
}











