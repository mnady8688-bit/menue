// Validate Email
export function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Show Message
export function showMessage(element, message, success) {
    element.textContent = message;
    element.style.color = success ? "green" : "red";
}