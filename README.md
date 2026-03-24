# EDU_BCA — Data Structures Course Material

Complete teaching material for **BCA 2nd Semester — Data Structures (2BCA2)** including an interactive web app, markdown notes, and a 1-month teaching plan.

## What's Inside

### Interactive Notes App (`/notes-app`)

A React web application with bilingual (Hindi + English) notes — deployed on Vercel.

**Features:**
- 22 topic pages covering all 5 units
- Day-wise PDF download for sharing with students
- Syntax-highlighted C code examples
- Real-life analogies and easy Hinglish explanations
- Responsive design (desktop + mobile)
- Teaching plan with day-wise schedule

### Markdown Notes (Root)

Plain markdown notes for offline reference:

| File | Content |
|------|---------|
| `Unit-wise Syllabus.md` | Official syllabus |
| `Teaching-Plan-1-Month.md` | 4-week day-wise schedule |
| `Unit-1-Notes.md` | Stack, Queue, Array, Recursion |
| `Unit-2-Notes.md` | Linked List (Singly, Doubly, Circular) |
| `Unit-3-Notes.md` | Trees (Binary Tree, AVL, B-Tree) |
| `Unit-4-Notes.md` | Searching & Sorting Algorithms |
| `Unit-5-Notes.md` | Graphs (BFS, DFS, Dijkstra) |

## 1-Month Teaching Schedule

| Week | Unit | Days | Topics |
|------|------|------|--------|
| Week 1 | Unit I | Day 1-6 | Data Structures, Arrays, Stack, Queue |
| Week 2 | Unit II | Day 7-12 | Linked Lists (All Types) |
| Week 3 | Unit III | Day 13-18 | Trees, Traversals, AVL, B-Tree |
| Week 4 | Unit IV & V | Day 19-24 | Searching, Sorting, Graphs |

## Development

```bash
cd notes-app
npm install
npm run dev
```

## Deployment (Vercel)

The app is configured for Vercel deployment:
- **Framework:** Vite
- **Root Directory:** `notes-app`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Push to `main` branch to auto-deploy.

## License

Open source for educational purposes.
