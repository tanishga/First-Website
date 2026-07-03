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