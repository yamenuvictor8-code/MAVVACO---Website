if (window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")) {
    alert("Welcome to MAVVACO Trade and Consultancy Services!");
}


const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function() {
        alert("Thank you for contacting MAVVACO!");
    });
}