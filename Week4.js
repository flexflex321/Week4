function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value;
    if (text === "") return;
    let li = document.createElement("li");
    li.textContent = text;
    li.style.backgroundColor = getRandomColor();
    li.onclick = function() {
        li.remove();
    };
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
function getRandomColor() {
    let colors = ["lightcoral", "lightgreen", "lightblue", "lightyellow", "plum"];
    return colors[Math.floor(Math.random() * colors.length)];
}