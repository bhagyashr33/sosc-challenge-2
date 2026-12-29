const terms = [
    {
        name: "Repository",
        definition: "A storage space where your project files and revision history live. It can be local on your computer or hosted on GitHub.",
        example: "git init\n\ngit clone https://github.com/username/my-repo.git"
    },
    {
        name: "Fork",
        definition: "A personal copy of someone else's repository on your GitHub account. Use it to experiment without affecting the original project.",
        example: "On GitHub click the Fork button, then clone your fork."
    },
    {
        name: "Clone",
        definition: "Download a remote repository to your computer so you can work on it locally.",
        example: "git clone https://github.com/username/project.git"
    },
    {
        name: "Commit",
        definition: "A snapshot of your changes. Each commit has a message describing what was changed.",
        example: "git add index.html\ngit commit -m \"Add homepage layout\""
    },
    {
        name: "Branch",
        definition: "A parallel line of development. Branches let you work on new features without disturbing the main code.",
        example: "git checkout -b feature/login-form"
    },
    {
        name: "Pull Request",
        definition: "A request to merge your branch into the original repository. Others can review and discuss it before it is merged.",
        example: "After pushing your branch, click New Pull Request on GitHub."
    },
    {
        name: "Merge",
        definition: "Combine the changes from one branch into another.",
        example: "git checkout main\ngit merge feature/login-form"
    },
    {
        name: "Issue",
        definition: "A way to track bugs, enhancements, or questions about a project. Issues can be labelled, assigned, and discussed.",
        example: "On GitHub click Issues, then New issue."
    }
];

const container = document.getElementById("termsContainer");
const searchInput = document.getElementById("searchInput");

function createCard(term) {
    const card = document.createElement("div");
    card.className = "term-card";

    const title = document.createElement("h2");
    title.textContent = term.name;

    const definition = document.createElement("p");
    definition.textContent = term.definition;

    const example = document.createElement("pre");
    example.className = "example";
    example.textContent = term.example;

    card.appendChild(title);
    card.appendChild(definition);
    card.appendChild(example);

    return card;
}

function render(list) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.textContent = "No matching term found.";
        return;
    }

    list.forEach(term => {
        container.appendChild(createCard(term));
    });
}

render(terms);

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    const filtered = terms.filter(term =>
        term.name.toLowerCase().includes(query)
    );

    render(filtered);
});