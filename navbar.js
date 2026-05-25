fetch("navbar.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("menu_bar").innerHTML = data;
    });