window.onload = function () {
    const savedName = localStorage.getItem("username");
    if (savedName) {
        document.getElementById("username").value = savedName;
    }
};

function saveName() {
    const username = document.getElementById("username");
    localStorage.setItem("username", username.value);
    alert("Name saved: " + username.value);
}

function clearName() {
    localStorage.removeItem("username");
    document.getElementById("username").value = "";
    alert("Name cleared from storage.");
}
