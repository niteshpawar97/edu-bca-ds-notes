// Unit 1 - Stack, Queue & Data Structure Concepts
import dsConceptMd from './content/ds-concept.md?raw';
import adtMd from './content/adt.md?raw';
import arrayMd from './content/array.md?raw';
import stackIntroMd from './content/stack-intro.md?raw';
import stackOperationsMd from './content/stack-operations.md?raw';
import stackAppMd from './content/stack-app.md?raw';
import recursionMd from './content/recursion.md?raw';
import queueIntroMd from './content/queue-intro.md?raw';

// Unit 2 - Linked List
import llIntroMd from './content/ll-intro.md?raw';
import llOperationsMd from './content/ll-operations.md?raw';
import llStackQueueMd from './content/ll-stack-queue.md?raw';
import dllMd from './content/dll.md?raw';
import cllMd from './content/cll.md?raw';
import llAppsMd from './content/ll-apps.md?raw';

// Unit 3 - Trees
import treeIntroMd from './content/tree-intro.md?raw';
import treeTraversalMd from './content/tree-traversal.md?raw';
import treeAdvancedMd from './content/tree-advanced.md?raw';

// Unit 4 - Searching & Sorting
import bigoMd from './content/bigo.md?raw';
import searchingMd from './content/searching.md?raw';
import sortingBasicMd from './content/sorting-basic.md?raw';
import sortingAdvancedMd from './content/sorting-advanced.md?raw';

// Unit 5 - Graphs
import graphIntroMd from './content/graph-intro.md?raw';
import graphTraversalMd from './content/graph-traversal.md?raw';
import graphSpanningMd from './content/graph-spanning.md?raw';

export const teachingPlan = `
# Data Structures - 1 Month Teaching Plan
## डेटा स्ट्रक्चर्स - 1 महीने की शिक्षण योजना

**Subject:** 2BCA2 - Data Structures
**Duration:** 1 Month (4 Weeks) | **अवधि:** 1 महीना (4 सप्ताह)
**Days per week:** 6 (1 day off - Sunday) | **प्रति सप्ताह दिन:** 6 (1 दिन छुट्टी - रविवार)
**Total Teaching Days:** 24 days | **कुल शिक्षण दिन:** 24 दिन

---

## Weekly Schedule / साप्ताहिक अनुसूची

| Week | Days | Unit | Topics |
|------|------|------|--------|
| **Week 1** (Day 1-6) | Mon-Sat | Unit I | Data Structures, Arrays, Stack, Queue |
| **Week 2** (Day 7-12) | Mon-Sat | Unit II | Linked Lists (All Types) |
| **Week 3** (Day 13-18) | Mon-Sat | Unit III | Trees, Binary Trees, Traversals |
| **Week 4** (Day 19-24) | Mon-Sat | Unit IV & V | Searching, Sorting, Graphs |
`;

export const units = [
  {
    id: 1,
    title: "Unit I",
    subtitle: "Stack, Queue & Data Structure Concepts",
    subtitleHi: "स्टैक, क्यू और डेटा स्ट्रक्चर",
    icon: "📚",
    color: "#6366f1",
    days: "Week 1 (Day 1-6)",
    topics: [
      {
        id: "ds-concept",
        title: "Concept of Data Structure",
        titleHi: "डेटा स्ट्रक्चर की अवधारणा",
        day: "Day 1",
        content: dsConceptMd
      },
      {
        id: "adt",
        title: "Abstract Data Type (ADT)",
        titleHi: "एब्सट्रैक्ट डेटा टाइप",
        day: "Day 1",
        content: adtMd
      },
      {
        id: "array",
        title: "Arrays",
        titleHi: "ऐरे",
        day: "Day 1",
        content: arrayMd
      },
      {
        id: "stack-intro",
        title: "Introduction to Stack",
        titleHi: "स्टैक का परिचय",
        day: "Day 2",
        content: stackIntroMd
      },
      {
        id: "stack-operations",
        title: "Stack Operations (Push, Pop, Peek)",
        titleHi: "स्टैक ऑपरेशन",
        day: "Day 2",
        content: stackOperationsMd
      },
      {
        id: "stack-app",
        title: "Stack Applications — Infix, Postfix, Prefix",
        titleHi: "स्टैक के अनुप्रयोग — इन्फिक्स, पोस्टफिक्स, प्रीफिक्स",
        day: "Day 3",
        content: stackAppMd
      },
      {
        id: "recursion",
        title: "Recursion",
        titleHi: "रिकर्शन",
        day: "Day 4",
        content: recursionMd
      },
      {
        id: "queue-intro",
        title: "Queue, Circular Queue, Dequeue, Priority Queue",
        titleHi: "क्यू, सर्कुलर क्यू, डीक्यू, प्रायोरिटी क्यू",
        day: "Day 5-6",
        content: queueIntroMd
      }
    ]
  },
  {
    id: 2,
    title: "Unit II",
    subtitle: "Linked List",
    subtitleHi: "लिंक्ड लिस्ट",
    icon: "🔗",
    color: "#8b5cf6",
    days: "Week 2 (Day 7-12)",
    topics: [
      {
        id: "ll-intro",
        title: "Introduction to Linked List",
        titleHi: "लिंक्ड लिस्ट का परिचय",
        day: "Day 7",
        content: llIntroMd
      },
      {
        id: "ll-operations",
        title: "Operations on Linked List",
        titleHi: "लिंक्ड लिस्ट पर ऑपरेशन",
        day: "Day 8",
        content: llOperationsMd
      },
      {
        id: "ll-stack-queue",
        title: "Stack & Queue using Linked List",
        titleHi: "लिंक्ड लिस्ट से स्टैक और क्यू",
        day: "Day 9",
        content: llStackQueueMd
      },
      {
        id: "dll",
        title: "Doubly Linked List",
        titleHi: "डबली लिंक्ड लिस्ट",
        day: "Day 10",
        content: dllMd
      },
      {
        id: "cll",
        title: "Circular Linked List",
        titleHi: "सर्कुलर लिंक्ड लिस्ट",
        day: "Day 11",
        content: cllMd
      },
      {
        id: "ll-apps",
        title: "Applications of Linked List",
        titleHi: "लिंक्ड लिस्ट के अनुप्रयोग",
        day: "Day 12",
        content: llAppsMd
      }
    ]
  },
  {
    id: 3,
    title: "Unit III",
    subtitle: "Trees",
    subtitleHi: "ट्री (वृक्ष)",
    icon: "🌳",
    color: "#059669",
    days: "Week 3 (Day 13-18)",
    topics: [
      {
        id: "tree-intro",
        title: "Tree Terminology & Binary Tree",
        titleHi: "ट्री शब्दावली और बाइनरी ट्री",
        day: "Day 13-14",
        content: treeIntroMd
      },
      {
        id: "tree-traversal",
        title: "Binary Tree Traversals",
        titleHi: "बाइनरी ट्री ट्रैवर्सल",
        day: "Day 15",
        content: treeTraversalMd
      },
      {
        id: "tree-advanced",
        title: "Threaded BT, AVL Tree, B-Tree",
        titleHi: "थ्रेडेड BT, AVL ट्री, B-ट्री",
        day: "Day 16-18",
        content: treeAdvancedMd
      }
    ]
  },
  {
    id: 4,
    title: "Unit IV",
    subtitle: "Searching & Sorting",
    subtitleHi: "खोज और छंटाई",
    icon: "🔍",
    color: "#d97706",
    days: "Week 4 (Day 19-22)",
    topics: [
      {
        id: "bigo",
        title: "Algorithm Analysis & Big O",
        titleHi: "एल्गोरिदम विश्लेषण और Big O",
        day: "Day 19",
        content: bigoMd
      },
      {
        id: "searching",
        title: "Linear Search & Binary Search",
        titleHi: "रैखिक खोज और बाइनरी खोज",
        day: "Day 20",
        content: searchingMd
      },
      {
        id: "sorting-basic",
        title: "Bubble, Selection, Insertion Sort",
        titleHi: "बबल, सिलेक्शन, इंसर्शन सॉर्ट",
        day: "Day 21",
        content: sortingBasicMd
      },
      {
        id: "sorting-advanced",
        title: "Quick Sort & Heap Sort",
        titleHi: "क्विक सॉर्ट और हीप सॉर्ट",
        day: "Day 22",
        content: sortingAdvancedMd
      }
    ]
  },
  {
    id: 5,
    title: "Unit V",
    subtitle: "Graphs",
    subtitleHi: "ग्राफ",
    icon: "🕸️",
    color: "#dc2626",
    days: "Week 4 (Day 23-24)",
    topics: [
      {
        id: "graph-intro",
        title: "Graphs — Types & Representation",
        titleHi: "ग्राफ — प्रकार और प्रतिनिधित्व",
        day: "Day 23",
        content: graphIntroMd
      },
      {
        id: "graph-traversal",
        title: "BFS & DFS",
        titleHi: "BFS और DFS",
        day: "Day 23",
        content: graphTraversalMd
      },
      {
        id: "graph-spanning",
        title: "Spanning Tree, MST & Dijkstra",
        titleHi: "स्पैनिंग ट्री, MST और डिज्कस्ट्रा",
        day: "Day 24",
        content: graphSpanningMd
      }
    ]
  }
];
