function scrollToDiscplines() {
    const dances = document.getElementById('Disciplines');
    dances.scrollIntoView({ behavior: 'smooth' });
}



function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}


function scrollToContact() {
    const contact = document.getElementById('Contact');
    contact.scrollIntoView({ behavior: 'smooth' });
}

function toggleLangMenu(e) {
    e.stopPropagation(); // prevents immediate closing
    document.getElementById("langMenu").classList.toggle("show");
}

document.addEventListener("click", function () {
    document.getElementById("langMenu").classList.remove("show");
});