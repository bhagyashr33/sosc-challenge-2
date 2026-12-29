/* --------------------------------------------------------------
   1️⃣  DATA: the 8 GitHub terms
   -------------------------------------------------------------- */
const terms = [
  {
    name: "Repository",
    definition:
      "A folder on GitHub that stores all the files, history and discussions for a project.",
    example: "git init                // creates a new repository on your computer"
  },
  {
    name: "Fork",
    definition:
      "A personal copy of someone else’s repository that you can edit without affecting the original.",
    // <-- asterisks removed
    example: "Click the Fork button on a project page to get your own copy."
  },
  {
    name: "Clone",
    definition:
      "Download a remote repository to your local machine so you can work on it.",
    example: "git clone https://github.com/user/project.git"
  },
  {
    name: "Commit",
    definition:
      "A snapshot of your changes with a short message describing what you did.",
    example: "git commit -m \"Fix typo in README\""
  },
  {
    name: "Branch",
    definition:
      "A parallel line of development. You can work on a new feature without touching the main code.",
    example: "git checkout -b feature/login"
  },
  {
    name: "Pull Request",
    definition:
      "A request to merge your branch into another (usually the main) branch on GitHub.",
    example: "Open a PR on GitHub after pushing your feature branch."
  },
  {
    name: "Merge",
    definition:
      "Combine the changes from one branch into another.",
    example:
      "git merge feature/login   // brings the login feature into the current branch"
  },
  {
    name: "Issue",
    definition:
      "A place to report bugs, ask questions or suggest improvements.",
    // <-- asterisks removed
    example:
      "Click New issue on a repo to tell the maintainer about a bug."
  }
];

/* --------------------------------------------------------------
   2️⃣  Helper: create a single term‑card element
   -------------------------------------------------------------- */
function createCard(term) {
  const card = document.createElement("div");
  card.className = "term-card";

  const title = document.createElement("h2");
  title.textContent = term.name;
  card.appendChild(title);

  const def = document.createElement("p");
  def.textContent = term.definition;
  card.appendChild(def);

  const ex = document.createElement("pre");
  ex.className = "example";
  ex.textContent = term.example; // <pre> preserves spacing like code
  card.appendChild(ex);

  return card;
}

/* --------------------------------------------------------------
   3️⃣  Render the list (initially all terms)
   -------------------------------------------------------------- */
const container = document.getElementById("termsContainer");

// reusable render function
function render(list) {
  container.innerHTML = ""; // clear previous cards

  if (list.length === 0) {
    const msg = document.createElement("p");
    msg.textContent = "🔎 No matching term found.";
    msg.style.textAlign = "center";
    msg.style.fontSize = "1.2rem";
    container.appendChild(msg);
    return;
  }

  list.forEach(term => container.appendChild(createCard(term)));
}

// first render – show everything
render(terms);

/* --------------------------------------------------------------
   4️⃣  Search bar – live filter
   -------------------------------------------------------------- */
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  // keep terms whose name includes the typed text
  const filtered = terms.filter(t => t.name.toLowerCase().includes(query));

  render(filtered);
});