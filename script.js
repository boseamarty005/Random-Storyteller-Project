const characters = ["A wizard", "A robot", "A dragon", "An alien", "A detective", "A pirate", "A knight", "A scientist"];
const settings = ["in Paris", "on the Moon", "in a forest", "under the sea", "at a haunted castle", "in the desert", "inside a volcano"];
const actions = [
    "found a hidden treasure",
    "stole a magical crown",
    "fought a giant monster",
    "built a flying machine",
    "discovered a secret portal",
    "saved the entire world",
    "unlocked ancient powers"
];

let currentStory = ""; // store story for description

function generateStory() {
    const titleInput = document.getElementById("titleInput").value.trim();
    const storyTitle = titleInput ? titleInput : "Untitled Story";

    const character = characters[Math.floor(Math.random() * characters.length)];
    const setting = settings[Math.floor(Math.random() * settings.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];

    currentStory = `${character} ${setting} ${action}.`;

    document.getElementById("storyTitle").innerText = storyTitle;
    document.getElementById("storyText").innerText = currentStory + ` This is how the journey of "${storyTitle}" begins...`;
    document.getElementById("storyDescription").innerText = "";
}

function generateDescription() {
    if (!currentStory) {
        document.getElementById("storyDescription").innerText = "Please generate a story first!";
        return;
    }

    const descriptions = [
        "This story is about courage and adventure, showing how even the unexpected can change everything.",
        "A fun and magical journey that teaches about bravery and imagination.",
        "The story highlights friendship, discovery, and overcoming challenges.",
        "It’s a simple but exciting adventure that anyone can enjoy.",
        "A short tale full of mystery, fun, and unexpected surprises."
    ];

    const randomDesc = descriptions[Math.floor(Math.random() * descriptions.length)];
    document.getElementById("storyDescription").innerText = "Description: " + randomDesc;
}