// Projects appear on the page in this order.
//
// ready:       false keeps a project off the live site. It still shows while
//              running locally (npm start), marked "Draft", so it can be reviewed.
// writeupReady: optional. false keeps the popup write-up off the live site
//              while the card itself stays live. It still shows locally.
// description: the short text on the card.
// imageUrl:    still image for the card, or "" for the checkered placeholder.
// previewUrl:  short muted video that plays on hover, or "" for none.
// demoUrl / sourceUrl: leave as "" to hide the button.
// facts and sections: the popup write-up. A project with no sections has no
//              popup and its card behaves as a plain card.

const placeholderPreview = "assets/previews/placeholder.mp4";

export const projects = [
  {
    slug: "revenuetwin",
    ready: true,
    title: "RevenueTwin",
    description:
      "AI-powered revenue integrity platform built with Python, Streamlit, and Amazon Bedrock. LPL Financial hackathon award winner.",
    imageUrl: "assets/previews/revenuetwin.jpg",
    previewUrl: "assets/previews/revenuetwin.mp4",
    demoUrl: "https://revenuetwin.streamlit.app/",
    sourceUrl: "https://github.com/Andydchoo/Team-3-LPL",
    facts: [
      ["Event", "LPL Financial University Hackathon, October 2026"],
      ["Role", "Team and tech lead, five-person team"],
      ["Timeframe", "24 hours"],
      ["Recognition", "“Startup We’d Buy Tomorrow” award"],
      ["Built with", "Python, Streamlit, Amazon Bedrock, Amazon S3"],
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "RevenueTwin compares what a wealth management practice should bill with what it actually bills, across agreements, fee schedules, discounts and accounts. Every discrepancy goes to a person for review, with what was found, why, and where.",
        ],
      },
      {
        heading: "How it’s built",
        body: [
          "Python calculates each discrepancy, so the numbers are exact. Amazon Bedrock only explains the why and where. Synthetic evidence sits in a private Amazon S3 bucket behind a Streamlit app. The public demo shows sample AI results; the hackathon build called Amazon Bedrock live.",
        ],
      },
      {
        heading: "My role and result",
        body: [
          "I led a five-person team, set the plan and deadlines, and owned AWS, S3, integration and demo reliability. I presented to AWS engineers, LPL engineers and LPL executives. We won “Startup We’d Buy Tomorrow”.",
        ],
      },
    ],
  },
  {
    slug: "home-server",
    ready: true,
    writeupReady: false,
    title: "Home Lab",
    description:
      "Self-hosted Proxmox server running Jellyfin in a container, reachable only through a Tailscale VPN.",
    imageUrl: "assets/jellyfin.png",
    previewUrl: "",
    demoUrl: "",
    sourceUrl: "",
    facts: [
      ["Status", "Running on Proxmox; more services being set up"],
      ["Hardware", "Repurposed desktop, SSD boot drive, multiple terabytes of hard-drive storage"],
      ["Runs on", "Proxmox, Jellyfin container, Tailscale"],
      ["In progress", "Remaining services, Prometheus and Grafana, backups, Terraform on AWS EC2"],
      ["Source code", "Private (personal infrastructure)"],
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "A self-hosted server that streams music, TV and films for my household, replacing several subscriptions. Jellyfin runs today; Pi-hole, degoog (a self-hosted search aggregator) and a job-hunt tracker I built with AI tools are being moved over.",
        ],
      },
      {
        heading: "How it’s built",
        body: [
          "A repurposed desktop now running Proxmox, with Jellyfin in its own container and access from outside only through Tailscale. I practised the move on a ThinkPad first, where Prometheus and Grafana monitored every container and virtual machine.",
          "In progress: moving the remaining services over, monitoring with Prometheus and Grafana, backups for the containers and virtual machines, and a Terraform-built AWS EC2 version.",
        ],
      },
      {
        heading: "Problems I solved",
        body: [
          "When DNS failed, I isolated it to two services set to the same port in their YAML files. I’ve also traced playback faults to network congestion and missing device codecs, and got Grafana running by raising its memory from 1 GB to 2 GB.",
        ],
      },
    ],
  },
  {
    slug: "restaurant-orders",
    ready: true,
    title: "Restaurant Order System",
    description:
      "Online ordering system for a restaurant, built with Python, FastAPI, and JavaScript.",
    imageUrl: "assets/previews/restaurant-orders.jpg",
    previewUrl: "assets/previews/restaurant-orders.mp4",
    demoUrl: "https://restaurant-order-system-vwif.onrender.com/menu_template/menu.html",
    sourceUrl: "https://github.com/Andydchoo/Restaurant-Order-System",
    facts: [
      ["Course", "Software Engineering, Spring 2026"],
      ["Role", "Team lead and Scrum Master, five-person team"],
      ["Timeframe", "Four sprints"],
      ["Result", "A grade"],
      ["Built with", "Python, FastAPI, SQLAlchemy, SQL, HTML, CSS, JavaScript"],
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "An online ordering system for a restaurant, built for a Software Engineering course. Customers order faster, and staff manage orders, payments, inventory and feedback in one place.",
        ],
      },
      {
        heading: "How it’s built",
        body: [
          "An HTML, CSS and JavaScript front end with a Python back end in FastAPI and SQLAlchemy on a SQL database, exposing 37 REST endpoints. We wrote the backlog, user stories and requirements first, used AI tools to write most of the code from them, then reviewed, fixed and tested it.",
        ],
      },
      {
        heading: "My role and result",
        body: [
          "I was team lead and Scrum Master across four sprints, and built the back end’s models, schemas and routers with one teammate. When an unreviewed push put our code out of sync, I reverted it and helped my teammate bring his changes back in. We earned an A.",
        ],
      },
    ],
  },
  {
    slug: "sankyu-studio",
    ready: true,
    writeupReady: false,
    title: "SankyuStudio",
    description:
      "Full-stack ecommerce website built with Next.js, Vercel, Stripe, and Sanity.io",
    imageUrl: "assets/sankyu.webp",
    previewUrl: "",
    demoUrl: "https://sankyustudio.vercel.app/",
    sourceUrl: "",
    facts: [
      ["Client", "Toronto-based prop artist"],
      ["Role", "Sole developer"],
      ["Timeframe", "Started in 2023, built in stages"],
      ["Result", "Over $10,000 in sales for the owner"],
      ["Built with", "Next.js, Redux, Stripe, Sanity, Vercel"],
      ["Source code", "Private (client project)"],
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "An online store for a Toronto prop artist selling cosplay props and commissions. Customers browse catalogues, choose a tier and check out; the owner manages products in a headless CMS.",
        ],
      },
      {
        heading: "How it’s built",
        body: [
          "Next.js for the front and back end, Sanity for products and content, Stripe for checkout, Redux for the cart, and Vercel for hosting. Every part of the stack was new to me, and getting Sanity and Next.js to work together was the hardest part.",
        ],
      },
      {
        heading: "My role and result",
        body: [
          "I built the site alone from the owner’s designs. It has led to over $10,000 in sales for the owner; ordering is paused while he sets up his studio.",
        ],
      },
    ],
  },
  {
    slug: "jellyfin-music",
    ready: false,
    title: "FinMusic",
    description:
      "iOS music player for Jellyfin servers with downloads, widgets and its own audio engine. Built in Swift with AI assistance.",
    imageUrl: "",
    previewUrl: placeholderPreview,
    demoUrl: "",
    sourceUrl: "",
    facts: [
      ["Status", "Running on my iPhone, not yet on the App Store"],
      ["Platform", "iOS"],
      ["Built with", "Swift"],
      ["AI tools", "Claude Code, Codex"],
      ["Approach", "Spec-first, phase-gated AI development with my approval at each step"],
      ["Source code", "Private (App Store release planned)"],
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "An iOS music player for Jellyfin servers, built because existing apps had long-unfixed bugs and weak lyric support. It handles several servers and accounts, switches between home network and Tailscale on its own, downloads and caches music, and has home and lock screen widgets.",
        ],
      },
      {
        heading: "How I use AI",
        body: [
          "I treat AI as a fast collaborator, not the decision-maker. Codex interviewed me turn by turn to turn my goals into written specs. Claude Code reviewed those specs for flaws and security issues before any code was written, then built the app one phase at a time.",
          "Each phase starts with Claude asking me its open design questions and ends only with my written approval, after its test suite passes and I’ve tested by hand on simulators and my own iPhone. When the lyrics drifted out of sync, I had the AI explain its approach, found it was guessing timings instead of reading them from the lyrics data, and had it fixed.",
        ],
      },
      {
        heading: "How it’s built",
        body: [
          "Swift, with its own audio engine. The app confirms a server’s identity before sending credentials, keeps tokens in the iOS Keychain and out of URLs and logs, and allows plain HTTP only on private networks I approve.",
        ],
      },
      {
        heading: "Status",
        body: [
          "Running on my iPhone. I’m fixing edge cases and testing before an App Store release.",
        ],
      },
    ],
  },
  {
    slug: "ios-game",
    ready: false,
    title: "Hexagon Puzzle Game",
    description:
      "2048-style number puzzle on a hexagonal board for iOS. Built in Swift with AI assistance.",
    imageUrl: "",
    previewUrl: placeholderPreview,
    demoUrl: "",
    sourceUrl: "",
    facts: [
      ["Status", "Fully playable on my iPhone, not yet published"],
      ["Platform", "iOS"],
      ["Built with", "Swift"],
      ["Art and sound", "AI generated"],
      ["Approach", "Spec-first, phase-gated AI development with my approval at each step"],
      ["Source code", "Private (App Store release planned)"],
    ],
    sections: [
      {
        heading: "What it does",
        body: [
          "A number puzzle in the style of 2048, played on a hexagon. You swipe toward the corners to combine numbers, and more of the board unlocks as your numbers grow.",
        ],
      },
      {
        heading: "How I use AI",
        body: [
          "I built it in parallel with FinMusic using the same process: written specs first, design questions answered before each phase, my written approval to move on, and automated tests followed by my own testing on simulators and my iPhone. The art and sound are AI generated.",
        ],
      },
      {
        heading: "Hardest problem",
        body: [
          "Making it fun. The mechanics worked early; finding what made it feel good took many iterations and a lot of research.",
        ],
      },
      {
        heading: "Status",
        body: [
          "Fully playable on my iPhone. I’m polishing it before publishing.",
        ],
      },
    ],
  },
  // {
  //   slug: "vodu",
  //   ready: true,
  //   title: "VodU",
  //   description:
  //     "Full-stack web app to upload, view, and comment on clips from video games. Built with React.js, Express.js, and MongoDB.",
  //   imageUrl: "assets/vodu.webp",
  //   previewUrl: "",
  //   demoUrl: "https://vod-u-front.onrender.com/",
  //   sourceUrl: "https://github.com/Copernichris/Vodu",
  //   facts: [],
  //   sections: [],
  // },
  // {
  //   slug: "daily-bounty",
  //   ready: true,
  //   title: "The Daily Bounty(WIP)",
  //   description:
  //     "Web app for users to purchase leftover food for cheap. Built with React.js, and Express.js",
  //   imageUrl: "assets/tdb.webp",
  //   previewUrl: "",
  //   demoUrl: "https://thedailybounty.com",
  //   sourceUrl: "https://github.com/daily-bounty/daily-bounty",
  //   facts: [],
  //   sections: [],
  // },
];

const showDrafts = process.env.NODE_ENV !== "production";

export const visibleProjects = projects
  .filter((project) => project.ready || showDrafts)
  .map((project) =>
    showDrafts || project.writeupReady !== false
      ? project
      : { ...project, facts: [], sections: [] }
  );
