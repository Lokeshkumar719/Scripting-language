const questions=[
{
question:"Which language runs in browser?",
options:["Java","C","JavaScript","Python"],
answer:"JavaScript"
},
{
question:"Which is backend runtime?",
options:["Node.js","HTML","CSS","Bootstrap"],
answer:"Node.js"
},
{
question:"Which is used for styling?",
options:["HTML","CSS","JS","C++"],
answer:"CSS"
},
{
question:"Which is not a programming language?",
options:["Python","Java","HTML","C++"],
answer:"HTML"
}
];

let currentQuestion=0;
let score=0;
let timeLeft=10;
let timer;

const questionEl=document.getElementById("question");
const optionsEl=document.getElementById("options");
const nextBtn=document.getElementById("next-btn");
const resultEl=document.getElementById("result");
const progressBar=document.getElementById("progress-bar");
const timerEl=document.getElementById("timer");
const progressText=document.getElementById("progress-text");

function loadQuestion(){
resetTimer();
const q=questions[currentQuestion];
questionEl.textContent=q.question;
optionsEl.innerHTML="";

q.options.forEach(option=>{
const btn=document.createElement("button");
btn.textContent=option;
btn.onclick=()=>selectAnswer(btn,q.answer);
optionsEl.appendChild(btn);
});

progressText.textContent=`Question ${currentQuestion+1}/${questions.length}`;
updateProgress();
}

function selectAnswer(button,correctAnswer){
clearInterval(timer);

const buttons=document.querySelectorAll("#options button");
buttons.forEach(btn=>{
btn.disabled=true;

if(btn.textContent===correctAnswer){
btn.classList.add("correct");
}else if(btn===button){
btn.classList.add("wrong");
}
});

if(button.textContent===correctAnswer){
score++;
}
}

nextBtn.addEventListener("click",()=>{
currentQuestion++;

if(currentQuestion<questions.length){
loadQuestion();
}else{
showResult();
}
});

function showResult(){
document.getElementById("quiz").classList.add("hidden");
nextBtn.classList.add("hidden");

resultEl.classList.remove("hidden");
resultEl.innerHTML=`🎉 Your Score: ${score}/${questions.length}`;
}

function updateProgress(){
const progress=(currentQuestion/questions.length)*100;
progressBar.style.width=progress+"%";
}

function resetTimer(){
clearInterval(timer);
timeLeft=10;
timerEl.textContent="⏳ "+timeLeft+"s";

timer=setInterval(()=>{
timeLeft--;
timerEl.textContent="⏳ "+timeLeft+"s";

if(timeLeft===0){
clearInterval(timer);
autoNext();
}
},1000);
}

function autoNext(){
const buttons=document.querySelectorAll("#options button");
buttons.forEach(btn=>btn.disabled=true);
nextBtn.click();
}

// Start quiz
loadQuestion();