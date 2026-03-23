// Get input value
function getInput() {
    return document.getElementById("inputText").value;
}

// Set output value
function setOutput(result) {
    document.getElementById("outputText").innerText = result;
}

// Uppercase
function toUpper() {
    setOutput(getInput().toUpperCase());
}

// Lowercase
function toLower() {
    setOutput(getInput().toLowerCase());
}

// Reverse string
function reverseText() {
    let reversed = getInput().split("").reverse().join("");
    setOutput(reversed);
}

// Remove spaces
function removeSpaces() {
    let result = getInput().replace(/\s/g, "");
    setOutput(result);
}

// Character count
function charCount() {
    setOutput("Character Count: " + getInput().length);
}

// Word count
function wordCount() {
    let words = getInput().trim().split(/\s+/);
    let count = getInput().trim() === "" ? 0 : words.length;
    setOutput("Word Count: " + count);
}

// Palindrome checker
function checkPalindrome() {
    let text = getInput().replace(/\s/g, "").toLowerCase();
    let reversed = text.split("").reverse().join("");

    if (text === reversed && text !== "") {
        setOutput("✅ It is a Palindrome");
    } else {
        setOutput("❌ Not a Palindrome");
    }
}

// Remove duplicate characters
function removeDuplicates() {
    let text = getInput();
    let unique = [...new Set(text)].join("");
    setOutput(unique);
}

// Capitalize first letter of each word
function capitalizeWords() {
    let text = getInput()
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    setOutput(text);
}

// Find longest word
function longestWord() {
    let words = getInput().split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    setOutput("Longest Word: " + longest);
}

// Clear
function clearText() {
    document.getElementById("inputText").value = "";
    setOutput("");
}

// Copy output
function copyText() {
    let output = document.getElementById("outputText").innerText;
    if (output !== "") {
        navigator.clipboard.writeText(output);
        alert("Copied to clipboard!");
    }
}
