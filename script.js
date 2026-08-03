// ===============================
// Clock
// ===============================

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
}

updateClock();
setInterval(updateClock, 1000);

// ===============================
// XP System
// ===============================

let xp = Number(localStorage.getItem("xp")) || 0;

function updateXP(){

    document.getElementById("xpCounter").textContent =
    "⭐ XP: " + xp;

    localStorage.setItem("xp",xp);

}

updateXP();

function checkAchievements(){

    if(xp>=100){
        alert("🏅 Achievement Unlocked!\n\nCadet");
    }

    if(xp>=250){
        alert("🚀 Achievement Unlocked!\n\nRocket Scientist");
    }

    if(xp>=500){
        alert("👽 Achievement Unlocked!\n\nAlien Hunter");
    }

}

// ===============================
// Welcome Window Drag
// ===============================

dragElement(
    document.getElementById("welcome"),
    document.getElementById("welcomeheader")
);

dragElement(
document.getElementById("missionLogWindow"),
document.getElementById("missionLogHeader")
);

dragElement(
document.getElementById("missionControlWindow"),
document.getElementById("missionControlHeader")
);

dragElement(
document.getElementById("alienChaseWindow"),
document.querySelector("#alienChaseWindow h2").parentElement
);

dragElement(
document.getElementById("rocketWindow"),
document.querySelector("#rocketWindow h2").parentElement
);

dragElement(
document.getElementById("whackWindow"),
document.querySelector("#whackWindow h2").parentElement
);

dragElement(
document.getElementById("nasaWindow"),
document.querySelector("#nasaWindow h2").parentElement
);

dragElement(
document.getElementById("planetWindow"),
document.querySelector("#planetWindow h2").parentElement
);

dragElement(
document.getElementById("settingsWindow"),
document.querySelector("#settingsWindow h2").parentElement
);

dragElement(
document.getElementById("fileManagerWindow"),
document.querySelector("#fileManagerWindow h2").parentElement
);

dragElement(
document.getElementById("notesWindow"),
document.querySelector("#notesWindow h2").parentElement
);

function dragElement(element, header) {

    if (!element || !header) return;

    let x = 0;
    let y = 0;
    let mouseX = 0;
    let mouseY = 0;

    header.onmousedown = startDrag;

    function startDrag(e) {

        e.preventDefault();

        mouseX = e.clientX;
        mouseY = e.clientY;

        document.onmouseup = stopDrag;
        document.onmousemove = drag;
    }

    function drag(e) {

        e.preventDefault();

        x = mouseX - e.clientX;
        y = mouseY - e.clientY;

        mouseX = e.clientX;
        mouseY = e.clientY;

        element.style.top = (element.offsetTop - y) + "px";
        element.style.left = (element.offsetLeft - x) + "px";
    }

    function stopDrag() {

        document.onmouseup = null;
        document.onmousemove = null;

    }
}

// ===============================
// Helper Functions
// ===============================

function openWindow(iconId, windowId) {

    const icon = document.getElementById(iconId);
    const win = document.getElementById(windowId);

    if (!icon || !win) return;

    icon.onclick = function () {
        win.style.display = "block";
    };
}

function closeWindow(buttonId, windowId) {

    const btn = document.getElementById(buttonId);
    const win = document.getElementById(windowId);

    if (!btn || !win) return;

    btn.onclick = function () {
        win.style.display = "none";
    };
}

// ===============================
// Apps
// ===============================

openWindow("missionLogIcon","missionLogWindow");
closeWindow("missionLogClose","missionLogWindow");

openWindow("missionControlIcon","missionControlWindow");
closeWindow("missionControlClose","missionControlWindow");


document.getElementById("alienChaseClose").onclick = function () {
    gameRunning = false;
    document.getElementById("alienChaseWindow").style.display = "none";
};

openWindow("notesIcon","notesWindow");
closeWindow("notesClose","notesWindow");

openWindow("fileIcon","fileManagerWindow");
closeWindow("fileClose","fileManagerWindow");

openWindow("settingsIcon","settingsWindow");
closeWindow("settingsClose","settingsWindow");

// ===============================
// Rocket Launch Quiz
// ===============================

const rocketQuestions=[

{
question:"Which planet is known as the Red Planet?",
options:["Venus","Mars","Jupiter","Saturn"],
answer:1
},

{
question:"Which planet has rings?",
options:["Earth","Mars","Saturn","Mercury"],
answer:2
},

{
question:"How many planets are in our Solar System?",
options:["7","8","9","10"],
answer:1
},

{
question:"What is the largest planet?",
options:["Mars","Earth","Jupiter","Venus"],
answer:2
},

{
question:"Which star do we orbit?",
options:["Polaris","Sun","Sirius","Rigel"],
answer:1
}

];

let currentRocketQuestion;
let selectedAnswer=-1;

function loadRocketQuestion(){

currentRocketQuestion=
rocketQuestions[
Math.floor(Math.random()*rocketQuestions.length)
];

document.getElementById("rocketQuestion").textContent=
currentRocketQuestion.question;

const container=document.getElementById("rocketOptions");

container.innerHTML="";

selectedAnswer=-1;

currentRocketQuestion.options.forEach(function(option,index){

const btn=document.createElement("button");

btn.className="rocketOption";

btn.textContent=option;

btn.onclick=function(){

selectedAnswer=index;

document.querySelectorAll(".rocketOption").forEach(function(b){

b.classList.remove("selectedOption");

});

btn.classList.add("selectedOption");

};

container.appendChild(btn);

});

document.getElementById("rocketResult").innerHTML="";

}

const rocketWindow = document.getElementById("rocketWindow");

document.getElementById("rocketIcon").onclick = function () {

    rocketWindow.style.display = "block";

    loadRocketQuestion();

};

document.getElementById("rocketClose").onclick = function () {

    rocketWindow.style.display = "none";

};

document.getElementById("launchButton").onclick=function(){

if(selectedAnswer==-1){

alert("Choose an answer first!");

return;

}

const result=document.getElementById("rocketResult");

if(selectedAnswer===currentRocketQuestion.answer){

result.innerHTML="🚀 Launching...";

setTimeout(()=>{

result.innerHTML="3...";

},700);

setTimeout(()=>{

result.innerHTML="2...";

},1500);

setTimeout(()=>{

result.innerHTML="1...";

},2300);

setTimeout(()=>{

result.innerHTML="🚀 LIFTOFF!";

},3200);

setTimeout(()=>{

xp += 50;

updateXP();

checkAchievements();

result.innerHTML=
"🛰️ Mission Successful!<br><br>⭐ +50 XP";

},5000);

}else{

result.innerHTML="❌ Wrong Answer<br><br>Mission Aborted.";

}

};

// ===============================
// Alien Chase Game
// ===============================

let alienScore=0;
let timeLeft=30;
let gameRunning=false;

const alien=document.getElementById("alien");
const scoreText=document.getElementById("alienScore");
const timerText=document.getElementById("alienTimer");
const restartBtn=document.getElementById("alienRestart");
const alienArea=document.getElementById("alienArea");

function moveAlien(){
    if (!gameRunning) return;

    const maxX=alienArea.clientWidth - 70;
    const maxY=alienArea.clientHeight - 70;

    const x=Math.random()*maxX;
    const y=Math.random()*maxY;

    alien.style.left=x+"px";
    alien.style.top=y+"px";
}

alien.onclick = function () {

    if (!gameRunning) return;

    alienScore++;

    scoreText.textContent = "Score: " + alienScore;

    moveAlien();

};

function startAlienGame(){

    if(gameRunning){
    gameRunning = false;
}

    alienScore=0;
    scoreText.textContent = "Score: 0";
    timeLeft=30;
    gameRunning=true;

    scoreText.textContent="Score: 0";
    timerText.textContent="Time: 30";

    restartBtn.style.display="none";

    moveAlien();

    const moveInterval=setInterval(function(){
        if(!gameRunning){
            clearInterval(moveInterval);
            return;
        }
        moveAlien();
    },800);

    const timer=setInterval(function(){
        if (!gameRunning){
            clearInterval(timer);
            return;
        }

        timeLeft--;
        timerText.textContent="Time: "+timeLeft;
        if(timeLeft<=0){
            clearInterval(timer);
            gameRunning=false;
            timerText.textContent="Mission Complete!";
            restartBtn.style.display="inline-block";
            xp += alienScore * 5;

updateXP();

checkAchievements();

alert(
"Mission Complete!\n\n" +
"Final Score: " + alienScore +
"\n\n⭐ +" + (alienScore*5) + " XP"
);
        }
    },1000);
}

document.getElementById("alienChaseIcon").onclick=function(){
    document.getElementById("alienChaseWindow").style.display="block";
    startAlienGame();
}

restartBtn.onclick=function(){
    startAlienGame();
}

// ===============================
// Whack an Alien
// ===============================

let whackScore = 0;
let whackTime = 30;
let whackRunning = false;

const aliens = document.querySelectorAll("#whackBoard .alien");

const whackScoreText = document.getElementById("whackScore");
const whackTimeText = document.getElementById("whackTime");
const whackRestart = document.getElementById("whackRestart");

function randomAlien(){

    if(!whackRunning) return;

    aliens.forEach(alien=>{
        alien.classList.remove("show");
    });

    const index = Math.floor(Math.random()*aliens.length);

    aliens[index].classList.add("show");

    setTimeout(function(){

        aliens[index].classList.remove("show");

    },650);

}

aliens.forEach(alien=>{

    alien.onclick=function(){

        if(!whackRunning) return;

        if(!alien.classList.contains("show")) return;

        whackScore++;

        whackScoreText.textContent="Score: "+whackScore;

        alien.classList.remove("show");

        randomAlien();

    };

});

function startWhackGame(){

    whackRunning=true;

    whackScore=0;
    whackTime=30;

    whackScoreText.textContent="Score: 0";
    whackTimeText.textContent="Time: 30";

    whackRestart.style.display="none";

    randomAlien();

    const alienLoop=setInterval(function(){

        if(!whackRunning){

            clearInterval(alienLoop);

            return;

        }

        randomAlien();

    },900);

    const timer=setInterval(function(){

        if(!whackRunning){

            clearInterval(timer);

            return;

        }

        whackTime--;

        whackTimeText.textContent="Time: "+whackTime;

        if(whackTime<=0){

            clearInterval(timer);

            whackRunning=false;

            aliens.forEach(a=>a.classList.remove("show"));

            whackTimeText.textContent="Mission Complete!";

            whackRestart.style.display="inline-block";

            xp += whackScore * 5;
            updateXP();
            checkAchievements();

            alert(
                "Mission Complete!\n\nFinal Score: " +
                whackScore +
                "\n\n⭐ +" + (whackScore*5) + " XP"
            );

        }

    },1000);

}

document.getElementById("whackAlienIcon").onclick=function(){

    document.getElementById("whackWindow").style.display="block";

    startWhackGame();

};

document.getElementById("whackClose").onclick=function(){

    whackRunning=false;

    document.getElementById("whackWindow").style.display="none";

};

whackRestart.onclick=function(){

    startWhackGame();

};

// NASA Hub

openWindow("nasaIcon","nasaWindow");
closeWindow("nasaClose","nasaWindow");

document.getElementById("openNASA").onclick=function(){

window.open("https://www.nasa.gov","_blank");

};

document.getElementById("openAPOD").onclick=function(){

window.open("https://apod.nasa.gov/apod/astropix.html","_blank");

};

document.getElementById("openISS").onclick = function () {

    window.open("https://spotthestation.nasa.gov/", "_blank");

};

document.getElementById("openEarth").onclick=function(){

window.open("https://earthobservatory.nasa.gov","_blank");

};

// ===============================
// Planet Explorer
// ===============================

openWindow("planetIcon","planetWindow");
closeWindow("planetClose","planetWindow");

const planetData = {

Mercury:{
distance:"57.9 million km",
gravity:"3.7 m/s²",
moons:"0",
fact:"Mercury is the closest planet to the Sun."
},

Venus:{
distance:"108.2 million km",
gravity:"8.87 m/s²",
moons:"0",
fact:"Venus is the hottest planet in our Solar System."
},

Earth:{
distance:"149.6 million km",
gravity:"9.8 m/s²",
moons:"1",
fact:"Earth is the only known planet with life."
},

Mars:{
distance:"227.9 million km",
gravity:"3.71 m/s²",
moons:"2",
fact:"Mars has the largest volcano in the Solar System."
},

Jupiter:{
distance:"778.5 million km",
gravity:"24.79 m/s²",
moons:"95",
fact:"Jupiter is the largest planet."
},

Saturn:{
distance:"1.43 billion km",
gravity:"10.44 m/s²",
moons:"146",
fact:"Saturn is famous for its beautiful rings."
},

Uranus:{
distance:"2.87 billion km",
gravity:"8.69 m/s²",
moons:"28",
fact:"Uranus rotates on its side."
},

Neptune:{
distance:"4.5 billion km",
gravity:"11.15 m/s²",
moons:"16",
fact:"Neptune has the fastest winds in the Solar System."
}

};

const planetSelect = document.getElementById("planetSelect");
const planetInfo = document.getElementById("planetInfo");

planetSelect.onchange = function () {

    const selected = this.value;

    if (!selected) {
        planetInfo.innerHTML = "";
        return;
    }

    const p = planetData[selected];

    planetInfo.innerHTML = `
        <h2 style="color:cyan;text-align:center;">${selected}</h2>

        <p><b>🌞 Distance from Sun:</b> ${p.distance}</p>

        <p><b>🌍 Gravity:</b> ${p.gravity}</p>

        <p><b>🌕 Number of Moons:</b> ${p.moons}</p>

        <p><b>✨ Fun Fact:</b> ${p.fact}</p>
    `;
};

openWindow("fileIcon","fileManagerWindow");
closeWindow("fileClose","fileManagerWindow");

function openFile(file){

const content=document.getElementById("fileContent");

if(file==="mission"){

content.innerHTML=`
<h3>Mission Brief</h3>

<p>
Welcome Cadet!

Your objective is to explore Mission Possible OS,
complete astronaut challenges,
and learn amazing facts about space.
</p>
`;

}

else if(file==="crew"){

content.innerHTML=`
<h3>Crew Log</h3>

<p>
Commander: Ready<br>
Engineer: Ready<br>
Scientist: Ready<br>
Mission Status: ACTIVE
</p>
`;

}

else if(file==="earth"){

content.innerHTML=`
<h3>Earth Report</h3>

<p>
Earth is the third planet from the Sun and the
only known planet to support life.
</p>
`;

}

else if(file==="mars"){

content.innerHTML=`
<h3>Mars Report</h3>

<p>
Mars is known as the Red Planet because of the
iron oxide covering its surface.
</p>
`;

}

}

// ===============================
// Notes
// ===============================

openWindow("notesIcon","notesWindow");
closeWindow("notesClose","notesWindow");

const notes=document.getElementById("notesText");

if(localStorage.getItem("missionNotes")){

notes.value=localStorage.getItem("missionNotes");

}

document.getElementById("saveNotes").onclick=function(){

localStorage.setItem("missionNotes",notes.value);

alert("✅ Notes Saved!");

};

document.getElementById("clearNotes").onclick=function(){

notes.value="";

localStorage.removeItem("missionNotes");

};

openWindow("aboutIcon","aboutWindow");
closeWindow("aboutClose","aboutWindow");

dragElement(
document.getElementById("aboutWindow"),
document.querySelector("#aboutWindow h2").parentElement
);

document.getElementById("bg1").onclick = function () {
    document.body.style.backgroundImage = "url('space.png')";
};

document.getElementById("bg2").onclick = function () {
    document.body.style.backgroundImage = "url('earth.png')";
};

document.getElementById("bg3").onclick = function () {
    document.body.style.backgroundImage = "url('moon.png')";
};

document.getElementById("resetXP").onclick = function () {
    xp = 0;
    updateXP();
    alert("XP Reset!");
};