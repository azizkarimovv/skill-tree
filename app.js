// ============================================================
//  SKILL TREE — app.js
//  All roadmap data and application logic lives here.
//
//  BEGINNER TIP: To add a new node, copy one of the objects
//  inside a "nodes" array and change the text content.
// ============================================================


// ── ROADMAP DATA ─────────────────────────────────────────────
// Each path has: metadata + an array of nodes + bridge connections

const PATHS = {

  // ── BIOLOGY ──────────────────────────────────────────────
  biology: {
    id: "biology",
    title: "Biology",
    icon: "🧬",
    color: "#22c55e",
    colorBg: "rgba(34,197,94,0.07)",
    tagline: "The science of life — from atoms to ecosystems",
    description: "Start with a single cell. End up understanding how all life on Earth works.",
    nodes: [
      {
        id: "bio-1",
        title: "The Cell — Building Block of Life",
        level: "Starter Quest",
        emoji: "🔬",
        description: "Every living thing — from bacteria to blue whales — is made of cells. Learn what is inside a cell and how it stays alive.",
        keyIdeas: ["Prokaryotes vs Eukaryotes", "Cell membrane & nucleus", "Mitochondria — the powerhouse"],
        resources: [
          { name: "Kurzgesagt: What Is Life?", url: "https://www.youtube.com/watch?v=QOCaacO8wus", type: "video" },
          { name: "Khan Academy: Intro to Cells", url: "https://www.khanacademy.org/science/ap-biology/cell-structure-and-function", type: "lesson" },
          { name: "Learn.Genetics — Interactive Cell", url: "https://learn.genetics.utah.edu/content/cells/", type: "interactive" }
        ]
      },
      {
        id: "bio-2",
        title: "DNA & Genetics — The Code of Life",
        level: "Quest 2",
        emoji: "🧬",
        description: "DNA is a molecule that stores the instructions for building every living thing. It is literally a biological programming language — 4 letters (A, T, C, G) that write the manual for life.",
        keyIdeas: ["DNA double helix structure", "Genes and inherited traits", "Mendel's laws of inheritance"],
        resources: [
          { name: "Kurzgesagt: The DNA Story", url: "https://www.youtube.com/watch?v=zwibgNGe4aY", type: "video" },
          { name: "DNA from the Beginning (animated)", url: "http://www.dnaftb.org/", type: "interactive" },
          { name: "Khan Academy: Genetics", url: "https://www.khanacademy.org/science/ap-biology/heredity", type: "lesson" }
        ]
      },
      {
        id: "bio-3",
        title: "Ecology — Life in Networks",
        level: "Quest 3",
        emoji: "🌿",
        description: "No organism lives alone. Ecology studies how species interact with each other and their environment — food chains, symbiosis, and why ecosystems collapse.",
        keyIdeas: ["Food webs & energy flow", "Predator-prey cycles", "Carrying capacity (K)"],
        resources: [
          { name: "Crash Course Ecology (playlist)", url: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtNdTKZkV_GiIYXpV9w4WxbX", type: "video" },
          { name: "iNaturalist — Observe real nature", url: "https://www.inaturalist.org/", type: "tool" },
          { name: "Khan Academy: Ecology", url: "https://www.khanacademy.org/science/ap-biology/ecology-ap", type: "lesson" }
        ]
      },
      {
        id: "bio-4",
        title: "Microbiology — The Invisible World",
        level: "Quest 4",
        emoji: "🦠",
        description: "Bacteria, viruses, fungi — they outnumber every other living thing on Earth. This invisible world drives disease, fermentation, and the recycling of all nutrients in nature.",
        keyIdeas: ["Bacteria vs viruses", "How the immune system fights back", "Antibiotics and resistance"],
        resources: [
          { name: "Kurzgesagt: The Immune System", url: "https://www.youtube.com/watch?v=zQGOcOUBi6s", type: "video" },
          { name: "Khan Academy: Bacteria", url: "https://www.youtube.com/watch?v=TDoGrbpJJ14", type: "video" },
          { name: "HHMI BioInteractive", url: "https://www.biointeractive.org/classroom-resources", type: "lesson" }
        ]
      },
      {
        id: "bio-5",
        title: "Computational Biology — Where Bio Meets Code",
        level: "Boss Quest 🏆",
        emoji: "💻",
        description: "Bioinformatics uses programming to analyze DNA sequences, model evolution, and help discover new medicines. This is where your Biology and Programming paths merge into one.",
        keyIdeas: ["DNA as data (strings of A/T/C/G)", "Sequence alignment algorithms", "Protein structure prediction (AlphaFold)"],
        resources: [
          { name: "Rosalind — Solve biology problems with code", url: "https://rosalind.info/problems/list-view/", type: "interactive" },
          { name: "NCBI — Real bioinformatics database", url: "https://www.ncbi.nlm.nih.gov/", type: "tool" },
          { name: "AlphaFold by DeepMind", url: "https://alphafold.ebi.ac.uk/", type: "tool" }
        ]
      }
    ],
    bridges: [
      { to: "programming", label: "Use Python to analyze DNA and model ecosystems", icon: "💻" },
      { to: "finance",     label: "Biotech companies revolutionize medicine & markets", icon: "💰" }
    ]
  },

  // ── PROGRAMMING ──────────────────────────────────────────
  programming: {
    id: "programming",
    title: "Programming",
    icon: "💻",
    color: "#3b82f6",
    colorBg: "rgba(59,130,246,0.07)",
    tagline: "Build anything you can imagine",
    description: "Coding is the new literacy. Learn to speak to computers and automate the world around you.",
    nodes: [
      {
        id: "prog-1",
        title: "Visual Logic — Think Like a Computer",
        level: "Starter Quest",
        emoji: "🎮",
        description: "Before writing code, you need to think in sequences and decisions. Block-based coding lets you drag and drop logic without worrying about syntax.",
        keyIdeas: ["Sequences & loops", "If/else decisions", "Events & triggers"],
        resources: [
          { name: "Code.org: Hour of Code", url: "https://code.org/hourofcode", type: "interactive" },
          { name: "Scratch — Make games & animations", url: "https://scratch.mit.edu/", type: "tool" },
          { name: "CS Unplugged — No computer needed", url: "https://csunplugged.org/en/", type: "lesson" }
        ]
      },
      {
        id: "prog-2",
        title: "Python Basics — Your First Real Language",
        level: "Quest 2",
        emoji: "🐍",
        description: "Python reads almost like English, making it the best first language. Scientists, AI researchers, and web developers all use Python every single day.",
        keyIdeas: ["Variables & data types", "Functions & loops", "Reading error messages"],
        resources: [
          { name: "CS50P — Harvard Python course (free)", url: "https://cs50.harvard.edu/python/", type: "lesson" },
          { name: "freeCodeCamp: Python Full Course", url: "https://www.youtube.com/watch?v=rfscVS0vtbw", type: "video" },
          { name: "Python.org Beginner's Guide", url: "https://wiki.python.org/moin/BeginnersGuide", type: "lesson" }
        ]
      },
      {
        id: "prog-3",
        title: "Working with Data — Lists & Files",
        level: "Quest 3",
        emoji: "📊",
        description: "Programs become powerful when they handle data. Learn to work with lists, dictionaries, and files — the foundation of every useful program ever written.",
        keyIdeas: ["Lists & dictionaries", "Reading and writing files", "Looping over data sets"],
        resources: [
          { name: "Automate the Boring Stuff (free book)", url: "https://automatetheboringstuff.com/", type: "lesson" },
          { name: "Kaggle: Intro to Programming", url: "https://www.kaggle.com/learn/intro-to-programming", type: "interactive" },
          { name: "Real Python: Lists & Tuples", url: "https://realpython.com/python-lists-tuples/", type: "lesson" }
        ]
      },
      {
        id: "prog-4",
        title: "Web & APIs — Connect to the Internet",
        level: "Quest 4",
        emoji: "🌐",
        description: "APIs let your programs talk to the internet. Fetch live weather, stock prices, or even gene databases — with just a few lines of code.",
        keyIdeas: ["What is an API?", "HTTP requests (GET/POST)", "JSON data format"],
        resources: [
          { name: "Where the ISS At — Live ISS Tracker API", url: "https://wheretheiss.at/w/developer", type: "tool" },
          { name: "freeCodeCamp: APIs for beginners", url: "https://www.youtube.com/watch?v=GZvSYJDk-us", type: "video" },
          { name: "JSONPlaceholder — Free practice API", url: "https://jsonplaceholder.typicode.com/", type: "interactive" }
        ]
      },
      {
        id: "prog-5",
        title: "Build a Bio Tool — Bioinformatics",
        level: "Boss Quest 🏆",
        emoji: "🧬",
        description: "Apply your Python skills directly to biology: analyze DNA sequences, count codons, find mutations. This is your first real intersection of two disciplines.",
        keyIdeas: ["Strings as DNA sequences", "Counting nucleotides (A, T, C, G)", "Connecting to real gene databases"],
        resources: [
          { name: "Rosalind — Bio + Code challenges", url: "https://rosalind.info/problems/list-view/", type: "interactive" },
          { name: "Biopython — Biology library for Python", url: "https://biopython.org/", type: "tool" },
          { name: "NCBI API — Query gene databases", url: "https://www.ncbi.nlm.nih.gov/home/develop/api/", type: "tool" }
        ]
      }
    ],
    bridges: [
      { to: "biology", label: "Analyze DNA and model ecosystems with code", icon: "🧬" },
      { to: "finance", label: "Build trading bots and financial dashboards", icon: "💰" }
    ]
  },

  // ── FINANCE ──────────────────────────────────────────────
  finance: {
    id: "finance",
    title: "Finance",
    icon: "💰",
    color: "#f59e0b",
    colorBg: "rgba(245,158,11,0.07)",
    tagline: "Understand money, build wealth, fund ideas",
    description: "Finance is the skill that turns great science and great code into real-world impact.",
    nodes: [
      {
        id: "fin-1",
        title: "How Money Works — The Basics",
        level: "Starter Quest",
        emoji: "🪙",
        description: "Money is just a tool for exchanging value. Understanding inflation, interest, and compound growth gives you a lifelong advantage over most people.",
        keyIdeas: ["Income vs expenses", "Compound interest (Einstein's 8th wonder)", "Inflation — why prices rise over time"],
        resources: [
          { name: "Khan Academy: Personal Finance", url: "https://www.khanacademy.org/college-careers-more/personal-finance", type: "lesson" },
          { name: "TED-Ed: What gives money its value?", url: "https://www.youtube.com/watch?v=XNu5ppFZbHo", type: "video" },
          { name: "Investopedia: Compound Interest", url: "https://www.investopedia.com/terms/c/compoundinterest.asp", type: "lesson" }
        ]
      },
      {
        id: "fin-2",
        title: "The Stock Market — Owning Companies",
        level: "Quest 2",
        emoji: "📈",
        description: "When you buy a stock, you own a tiny piece of a real company. The price goes up when the company does well — and down when it struggles.",
        keyIdeas: ["Stocks vs bonds", "Bull markets & bear markets", "How stock prices are set by supply & demand"],
        resources: [
          { name: "Investopedia Stock Simulator (free)", url: "https://www.investopedia.com/simulator/", type: "tool" },
          { name: "TED-Ed: How does the stock market work?", url: "https://www.youtube.com/watch?v=p7HKvqRI_Bo", type: "video" },
          { name: "MarketWatch Virtual Stock Exchange", url: "https://www.marketwatch.com/game", type: "tool" }
        ]
      },
      {
        id: "fin-3",
        title: "Profit & Loss — Reading a Business",
        level: "Quest 3",
        emoji: "📊",
        description: "Every company has an income statement — a scorecard that shows if they are making money. Learning to read it is like learning to read a map of a business.",
        keyIdeas: ["Revenue vs profit", "Gross vs net profit margin", "Break-even point analysis"],
        resources: [
          { name: "Khan Academy: Accounting basics", url: "https://www.khanacademy.org/economics-finance-domain/core-finance/accounting-and-financial-stateme", type: "lesson" },
          { name: "Investopedia: Income Statement", url: "https://www.investopedia.com/terms/i/incomestatement.asp", type: "lesson" },
          { name: "Wall Street Survivor", url: "https://www.wallstreetsurvivor.com/", type: "interactive" }
        ]
      },
      {
        id: "fin-4",
        title: "Startups — Build a Business from Scratch",
        level: "Quest 4",
        emoji: "🚀",
        description: "Startups are small companies trying to grow fast by solving new problems. Understanding how they raise money and scale is essential for the biotech and tech industries.",
        keyIdeas: ["Business model canvas", "Venture capital & funding rounds", "MVP — Minimum Viable Product"],
        resources: [
          { name: "Y Combinator Startup School (free)", url: "https://www.startupschool.org/", type: "lesson" },
          { name: "How I Built This (NPR podcast)", url: "https://www.npr.org/series/490248027/how-i-built-this", type: "tool" },
          { name: "Khan Academy: Entrepreneurship", url: "https://www.khanacademy.org/economics-finance-domain/entrepreneurship2", type: "lesson" }
        ]
      },
      {
        id: "fin-5",
        title: "BioTech & FinTech — Where It All Merges",
        level: "Boss Quest 🏆",
        emoji: "🌐",
        description: "Biotech companies use science to create medicines worth billions. FinTech uses code to reinvent banking. Both are exploding industries that need biology, programming, AND finance.",
        keyIdeas: ["How drug companies raise money to fund research", "Decentralized Finance (DeFi) basics", "Algorithmic trading & quantitative finance"],
        resources: [
          { name: "Investopedia: What Is Biotechnology?", url: "https://www.investopedia.com/terms/b/biotechnology.asp", type: "lesson" },
          { name: "Investopedia: What Is FinTech?", url: "https://www.investopedia.com/terms/f/fintech.asp", type: "lesson" },
          { name: "Coursera: FinTech Foundations (free audit)", url: "https://www.coursera.org/specializations/wharton-fintech", type: "lesson" }
        ]
      }
    ],
    bridges: [
      { to: "biology",     label: "Fund and build the next biotech breakthrough", icon: "🧬" },
      { to: "programming", label: "Automate trading strategies with algorithms", icon: "💻" }
    ]
  }
};


// ── APPLICATION STATE ─────────────────────────────────────────
// currentPath: which path is currently open (null = home screen)
// expandedNode: which node card is currently open
// completedNodes: array of node IDs saved in localStorage

let currentPath  = null;
let expandedNode = null;
let completedNodes = JSON.parse(localStorage.getItem("completedNodes") || "[]");


// ── HELPER: resource type → icon ──────────────────────────────
function typeIcon(type) {
  const icons = { video: "▶", lesson: "📖", interactive: "🎮", tool: "🔧" };
  return icons[type] || "🔗";
}


// ── RENDER: home path cards ───────────────────────────────────
function renderHome() {
  const grid = document.getElementById("path-grid");

  grid.innerHTML = Object.values(PATHS).map(path => {
    // Calculate progress for this path
    const total = path.nodes.length;
    const done  = path.nodes.filter(n => completedNodes.includes(n.id)).length;
    const pct   = Math.round((done / total) * 100);

    return `
      <div class="path-card" onclick="openPath('${path.id}')"
           style="--c: ${path.color}; --bg: ${path.colorBg}">
        <div class="path-card-top">
          <span class="path-icon">${path.icon}</span>
          <div class="path-meta">
            <h3>${path.title}</h3>
            <p>${path.tagline}</p>
          </div>
        </div>
        <div class="path-progress">
          <div class="progress-label">
            <span>${done} / ${total} quests</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%; background:${path.color}"></div>
          </div>
        </div>
        <div class="path-card-footer">
          Explore Path <span class="arrow">→</span>
        </div>
      </div>
    `;
  }).join("");
}


// ── OPEN PATH: switch to roadmap screen ──────────────────────
function openPath(pathId) {
  currentPath = pathId;
  const path  = PATHS[pathId];

  // Update topbar content
  document.getElementById("roadmap-icon").textContent        = path.icon;
  document.getElementById("roadmap-title").textContent       = path.title;
  document.getElementById("roadmap-description").textContent = path.description;
  document.getElementById("roadmap-topbar").style.setProperty("--c", path.color);

  // Render nodes and bridges
  renderNodes(path);
  renderBridges(path);

  // Switch screens
  document.getElementById("screen-home").classList.remove("active");
  document.getElementById("screen-roadmap").classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}


// ── RENDER: roadmap nodes ─────────────────────────────────────
function renderNodes(path) {
  const container = document.getElementById("roadmap-nodes");

  container.innerHTML = path.nodes.map((node, index) => {
    const done       = completedNodes.includes(node.id);
    const isOpen     = expandedNode === node.id;
    const isBoss     = node.level.includes("🏆");

    return `
      <div class="node ${done ? "node--done" : ""} ${isBoss ? "node--boss" : ""}"
           id="node-${node.id}">

        <!-- Clickable header row -->
        <div class="node-header" onclick="toggleNode('${node.id}')">
          <div class="node-num" style="
            border-color: ${path.color};
            background:   ${done ? path.color : "transparent"};
            color:        ${done ? "#000" : path.color};
          ">
            ${done ? "✓" : index + 1}
          </div>
          <div class="node-header-text">
            <span class="node-level" style="color:${path.color}">${node.level}</span>
            <span class="node-title">${node.emoji} ${node.title}</span>
          </div>
          <span class="chevron">${isOpen ? "▲" : "▼"}</span>
        </div>

        <!-- Expandable body -->
        <div class="node-body" style="display:${isOpen ? "block" : "none"}">
          <p class="node-desc">${node.description}</p>

          <div class="key-ideas">
            <strong>Key Ideas</strong>
            <ul>
              ${node.keyIdeas.map(idea => `<li>${idea}</li>`).join("")}
            </ul>
          </div>

          <div class="resources">
            <strong>Resources & Links</strong>
            <div class="resource-list">
              ${node.resources.map(r => `
                <a href="${r.url}" target="_blank" rel="noopener noreferrer"
                   class="resource-link type-${r.type}">
                  <span class="res-icon">${typeIcon(r.type)}</span>
                  <span>${r.name}</span>
                  <span class="res-badge">${r.type}</span>
                </a>
              `).join("")}
            </div>
          </div>

          <button class="complete-btn ${done ? "complete-btn--done" : ""}"
                  style="--c: ${path.color}"
                  onclick="toggleComplete('${node.id}', event)">
            ${done ? "✓ Completed!" : "Mark as Complete"}
          </button>
        </div>

      </div>
    `;
  }).join("");
}


// ── TOGGLE: expand / collapse a node ─────────────────────────
function toggleNode(nodeId) {
  // If the same node is clicked again, close it; otherwise open the new one
  expandedNode = (expandedNode === nodeId) ? null : nodeId;
  renderNodes(PATHS[currentPath]);

  // Scroll the opened node into view smoothly
  if (expandedNode) {
    setTimeout(() => {
      const el = document.getElementById("node-" + expandedNode);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 50);
  }
}


// ── TOGGLE: mark a node complete / incomplete ─────────────────
function toggleComplete(nodeId, event) {
  event.stopPropagation(); // don't collapse the node when clicking the button

  if (completedNodes.includes(nodeId)) {
    completedNodes = completedNodes.filter(id => id !== nodeId);
  } else {
    completedNodes.push(nodeId);
  }

  // Persist to localStorage so progress survives page refresh
  localStorage.setItem("completedNodes", JSON.stringify(completedNodes));

  renderNodes(PATHS[currentPath]);
}


// ── RENDER: bridge cards at bottom of roadmap ─────────────────
function renderBridges(path) {
  const section = document.getElementById("bridge-section");

  section.innerHTML = `
    <h3 class="bridge-heading">🌉 This path connects to...</h3>
    <div class="bridge-cards">
      ${path.bridges.map(b => `
        <div class="bridge-card" onclick="openPath('${b.to}')"
             style="--bc: ${PATHS[b.to].color}">
          <span class="bridge-emoji">${b.icon}</span>
          <div class="bridge-text">
            <strong>${PATHS[b.to].title}</strong>
            <p>${b.label}</p>
          </div>
          <span class="bridge-arrow">→</span>
        </div>
      `).join("")}
    </div>
  `;
}


// ── NAVIGATION: go back to home ───────────────────────────────
function goHome() {
  expandedNode = null;
  document.getElementById("screen-roadmap").classList.remove("active");
  document.getElementById("screen-home").classList.add("active");
  renderHome(); // re-render to update progress bars
  window.scrollTo({ top: 0, behavior: "smooth" });
}


// ── INIT ──────────────────────────────────────────────────────
renderHome();
