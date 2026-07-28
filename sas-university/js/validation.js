// Check for common XSS patterns
function containsXSS(input) {
    const pattern = /<[^>]*>|javascript:|on\w+\s*=|script|iframe|object|embed/i;
    return pattern.test(input);
}

// Validate all form inputs
function validateForm(form) {
    const inputs = form.querySelectorAll("input, textarea");

    for (const input of inputs) {
        const value = input.value.trim();

        if (containsXSS(value)) {
            alert(`Invalid input detected in "${input.name || input.id}"`);
            input.focus();
            return false;
        }
    }

    return true;
}
