# DS Notes — Data Structures Interactive Notes App

A beautiful, bilingual (Hindi + English) interactive notes app for **BCA 2nd Semester — Data Structures** syllabus. Built with React + Vite.

## Features

- **22 Topics** covering all 5 units of the Data Structures syllabus
- **Bilingual Content** — Hindi + English (Hinglish style, easy to understand)
- **1-Month Teaching Plan** — Day-wise schedule (24 teaching days, 6 days/week)
- **PDF Download** — Download notes day-wise or topic-wise as styled A4 PDFs
- **Syntax Highlighted Code** — C code blocks with proper highlighting
- **Callout Boxes** — Yaad Rakho, Socho Aise, Tips, Examples for better learning
- **Responsive UI** — Works on desktop, tablet, and mobile
- **Collapsible Sidebar** — Easy navigation with hide/show toggle

## Syllabus Covered

| Unit | Topics | Week |
|------|--------|------|
| **Unit I** | Data Structures, Arrays, Stack, Queue, Recursion | Week 1 |
| **Unit II** | Linked List — Singly, Doubly, Circular | Week 2 |
| **Unit III** | Trees — Binary Tree, AVL, B-Tree, Traversals | Week 3 |
| **Unit IV** | Searching (Linear, Binary), Sorting (Bubble, Selection, Insertion, Quick, Heap) | Week 4 |
| **Unit V** | Graphs — BFS, DFS, Spanning Tree, Dijkstra's Algorithm | Week 4 |

## Tech Stack

- **React 19** + **Vite 8**
- **react-markdown** + **remark-gfm** — Markdown rendering
- **react-syntax-highlighter** — Code highlighting
- **html2pdf.js** — PDF generation

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

This app is deployed on **Vercel**. Any push to `main` branch auto-deploys.

## Project Structure

```
notes-app/
├── src/
│   ├── components/       # React components
│   │   ├── Sidebar.jsx   # Navigation sidebar
│   │   ├── Content.jsx   # Topic content renderer
│   │   ├── TeachingPlan.jsx
│   │   └── Downloads.jsx # PDF download page
│   ├── data/
│   │   ├── units.js      # Unit & topic metadata
│   │   └── content/      # 22 Markdown topic files
│   ├── utils/
│   │   └── pdfGenerator.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── vite.config.js
```

## License

Open source for educational purposes.
