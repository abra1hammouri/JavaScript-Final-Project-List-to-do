const input = document.getElementById("input");
const listbox = document.getElementById("list-box");
let currentFilter = "all";

function addTask() {
    if (input.value.trim() == "") {
        return;
    }
    let li = document.createElement("li");
    li.innerHTML = input.value + "<span>\u00d7</span>";
    listbox.appendChild(li);
    input.value = "";
    save();
    showTask(currentFilter);
}

listbox.addEventListener("click", function(e) {
    if (e.target.tagName == "LI") {
        e.target.classList.toggle("checked");
        save();
        showTask(currentFilter);
    } 
    else if (e.target.tagName == "SPAN") {
        e.target.parentElement.remove();
        save();
        showTask(currentFilter);
    }
});

function save() {
    localStorage.setItem("data", listbox.innerHTML);
}

function showTask(filter = "all") {
    listbox.innerHTML = localStorage.getItem("data") || "";

    Array.from(listbox.children).forEach(li => {
        let isChecked = li.classList.contains("checked");

        if (
            filter == "completed" && !isChecked ||
            filter == "incomplete" && isChecked
        ) {
            li.style.display = "none";
        } else {
            li.style.display = "flex";
        }
    });
}

document.querySelectorAll("#filters button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector("#filters .active").classList.remove("active");
        button.classList.add("active");
        currentFilter = button.getAttribute("data-filter");
        showTask(currentFilter);
    });
});

window.onload = () => {
    showTask();
};