// Select form elements
const nameInput = document.getElementById("userName");
const emailInput = document.getElementById("userEmail");
const commentsInput = document.getElementById("userComments");
const form = document.getElementById("contactForm");
const feedbackDisplay = document.getElementById("feedback-display");

// Character counter (live)
commentsInput.addEventListener("input", () => {
    const count = commentsInput.value.length;
    commentsInput.setAttribute("title", `Characters: ${count}`);
});

// Tooltip behavior for all fields
function attachTooltip(element, message) {
    element.addEventListener("mouseover", () => {
        element.setAttribute("title", message);
    });

    element.addEventListener("mouseout", () => {
        element.removeAttribute("title");
    });
}

attachTooltip(nameInput, "Enter your full name");
attachTooltip(emailInput, "Enter a valid email address");
attachTooltip(commentsInput, "Write your comments here");

// Form submission validation
form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop page reload

    let valid = true;

    if (nameInput.value.trim() === "") {
        alert("Name cannot be empty");
        valid = false;
    }

    if (emailInput.value.trim() === "") {
        alert("Email cannot be empty");
        valid = false;
    }

    if (commentsInput.value.trim() === "") {
        alert("Comments cannot be empty");
        valid = false;
    }

    if (!valid) return;

    // Append valid feedback entry
    const entry = document.createElement("div");
    entry.classList.add("feedback-entry");
    entry.textContent = `${nameInput.value} (${emailInput.value}): ${commentsInput.value}`;

    feedbackDisplay.appendChild(entry);

    // Clear fields
    nameInput.value = "";
    emailInput.value = "";
    commentsInput.value = "";
});

// Event delegation: listen on the form for all input/textarea events
document.getElementById("contactForm").addEventListener("input", (event) => {
    const target = event.target;

    // Character counting only for textarea
    if (target.id === "userComments") {
        const count = target.value.length;
        target.setAttribute("title", `Characters: ${count}`);
    }
});

// Delegated mouseover + mouseout for tooltips
document.getElementById("contactForm").addEventListener("mouseover", (event) => {
    const target = event.target;

    if (target.id === "userName") {
        target.setAttribute("title", "Enter your full name");
    } else if (target.id === "userEmail") {
        target.setAttribute("title", "Enter a valid email address");
    } else if (target.id === "userComments") {
        target.setAttribute("title", "Write your comments here");
    }
});

document.getElementById("contactForm").addEventListener("mouseout", (event) => {
    const target = event.target;

    if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        target.removeAttribute("title");
    }
});

// Background click listener
document.body.addEventListener("click", () => {
    console.log("Background clicked");
});

// Prevent form clicks from triggering background events
document.getElementById("contactForm").addEventListener("click", (event) => {
    event.stopPropagation();
});
