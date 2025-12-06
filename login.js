
document.querySelector(".auth-form").addEventListener("submit", function(e) {
    const emailInput = document.getElementById("email");
    const emailValue = emailInput.value;

    let oldError = document.querySelector(".email-error");
    if (oldError) oldError.remove();

    if (!emailValue.includes("@")) {
        e.preventDefault();
        const error = document.createElement("p");
        error.classList.add("email-error");
        error.style.color = "red";
        error.style.marginTop = "5px";
        error.textContent = "Please enter a valid email address.";
        emailInput.parentNode.appendChild(error);
    }
});

