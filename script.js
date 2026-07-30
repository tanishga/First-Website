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
// Welcome Window Drag
// ===============================

dragElement(
    document.getElementById("welcome"),
    document.getElementById("welcomeheader")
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

openWindow("alienChaseIcon","alienChaseWindow");
closeWindow("alienChaseClose","alienChaseWindow");

openWindow("rocketIcon","rocketWindow");
closeWindow("rocketClose","rocketWindow");

openWindow("notesIcon","notesWindow");
closeWindow("notesClose","notesWindow");

openWindow("fileIcon","fileManagerWindow");
closeWindow("fileClose","fileManagerWindow");

// ===============================
// Notes
// ===============================

const notes = document.getElementById("notesText");

if (notes) {

    notes.value = localStorage.getItem("notes") || "";

    notes.oninput = function () {

        localStorage.setItem("notes", notes.value);

    };
}

// ===============================
// Rocket Launch
// ===============================

const launchButton = document.getElementById("launchButton");

if (launchButton) {

    launchButton.onclick = function () {

        const text = document.getElementById("launchText");
        const rocket = document.getElementById("rocketEmoji");

        rocket.style.transition = "none";
        rocket.style.transform = "translateY(0px)";

        text.textContent = "3...";

        setTimeout(() => text.textContent = "2...",1000);

        setTimeout(() => text.textContent = "1...",2000);

        setTimeout(() => {

            text.textContent = "🚀 Liftoff!";

            rocket.style.transition = "transform 3s ease-in";
            rocket.style.transform = "translateY(-650px)";

        },3000);

        setTimeout(() => {

            text.textContent = "🛰️ Mission Successful!";

        },6000);

    };
}