function changeBackground() {
    let mood = document.getElementById("mood").value;
    let colors = {
        happy: "pink",
        sad: "#607d8b",
        excited: "maroon",
        calm: "chocolate"
    };
    document.body.style.background = colors[mood];
}