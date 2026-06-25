let milliseconds=0;
let seconds=0;
let minutes=0;
let hours=0;

let timer=null;

const display=document.getElementById("counter");
const startbtn=document.getElementById("start");
const stopbtn=document.getElementById("stop");
// const resetbtn=document.getElementById("reset");

function updateDisplay(){
    display.innerHTML=
    String(hours).padStart(2,'0')+":"+
    String(minutes).padStart(2,'0')+":"+
    String(seconds).padStart(2,'0');
}

function stopwatch(){
    milliseconds++;
     if(milliseconds==100){
        milliseconds = 0;
        seconds++;
    }
    if(seconds==60){
        seconds=0;
        minutes++;
    }
    if(minutes==60){
        minutes=0;
        hours++;
    }
    updateDisplay();
}

startbtn.addEventListener('click',() => {
    if(timer!==null) return;
    timer=setInterval(stopwatch,10);
});

stopbtn.addEventListener('click',()=>{
     clearInterval(timer);
     timer=null;
});

// resetbtn.addEventListener('click',()=>{
//      clearInterval(timer);
//      timer=null;
//      seconds=0;
//      minutes=0;
//      hours=0;
//     updateDisplay();
// })