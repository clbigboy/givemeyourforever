const lyrics = [
    "I want you to know",
    "I love you the most",
    "I'll always be there right by your side",
    "'Cause baby, you're always in my mind",
    "Just give me your forever (give me your forever)",
    "I want you to know",
    "That you'll be the one",
    "And I'll be the guy who'll be on his knees",
    "To say I love you",
    "And I need you",
    "And say I'd die for you (just give me your forever)",
];

let currentLine = 0;

function showNextLine() {
    const lyricsDiv = document.getElementById('lyrics');
    if (currentLine < lyrics.length) {
        const line = document.createElement('p');
        line.textContent = lyrics[currentLine];
        line.classList.add('lyrics');
        lyricsDiv.appendChild(line);
        currentLine++;
        if (currentLine === lyrics.length) {
            document.querySelector('button').textContent = "I Love You ♥";
        }
    }
}