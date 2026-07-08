function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    document.getElementById("clock").textContent = time;

}

updateClock();

setInterval(updateClock, 1000);

dragElement(document.getElementById("welcome"));

function dragElement(element) {
<<<<<<< HEAD
    const header = document.getElementById("welcomeheader");

    let startX = 0;
    let startY = 0;
    let mouseX = 0;
    let mouseY = 0;

    header.onmousedown = startDrag;

    function startDrag(event) {
        event.preventDefault();

        startX = mouseX - event.clientX;
        startY = mouseY - event.clientY;

        mouseX = event.clientX;
        mouseY = event.clientY;

        document.onmouseup = stopDrag;
        document.onmousemove = drag;
    }

    function drag(event) {
        event.preventDefault();

        startX = mouseX - event.clientX;
        startY = mouseY - event.clientY;

        mouseX = event.clientX;
        mouseY = event.clientY;

        element.style.top = (element.offsetTop - startY) + "px";
        element.style.left = (element.offsetLeft - startX) + "px";
    }

    function stopDrag() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
=======
    const header= element.querySelector("div");

    let startX= 0;
    let startY= 0;
    let mouseX= 0;
    let mouseY= 0;

    header.onmousedown= startDrag;

    function startDrag(event) {
        event.preventDefault()

        startX= mouseX - event.clientX
        startY= mouseY - event.clientY

        mouseX= event.clientX;
        mouseY= event.clientY;

        document.onmouseup= stopDrag;
        document.onmousemove= drag;
    }

    function drag(event) {
    event.preventDefault();

    startX = mouseX - event.clientX;
    startY = mouseY - event.clientY;

    mouseX = event.clientX;
    mouseY = event.clientY;

    element.style.top = (element.offsetTop - startY) + "px";
    element.style.left = (element.offsetLeft - startX) + "px";
    }

   function stopDrag() {
    document.onmouseup= null;
    document.onmousemove= null;
   }
}

   const missionLogIcon= document.getElementById("missionLogIcon");
   const missionLogWindow= document.getElementById("missionLogWindow");

   missionLogIcon.onclick=function(){
    missionLogWindow.style.display="block";
   };

   dragElement(missionLogWindow);

   const missionLogClose= document.getElementById("missionLogClose");

   missionLogClose.onclick= function() {
    missionLogWindow.style.display="none"
   };

const missionControlIcon = document.getElementById("missionControlIcon");
const missionControlWindow = document.getElementById("missionControlWindow");
const missionControlClose = document.getElementById("missionControlClose");

missionControlIcon.onclick = function () {
    missionControlWindow.style.display = "block";
};

missionControlClose.onclick = function () {
    missionControlWindow.style.display = "none";
};

dragElement(missionControlWindow);

const alienChaseIcon= document.getElementById("alienChaseIcon");
const alienChaseWindow= document.getElementById("alienChaseWindow");
const alienChaseClose= document.getElementById("alienChaseClose");

alienChaseIcon.onclick= function() {
    alienChaseWindow.style.display="block";
};

alienChaseClose.onclick=function() {
    alienChaseWindow.style.display="none";
};

dragElement(alienChaseWindow);
>>>>>>> 656e302 (Add Mission Control and Alien Chase window)
