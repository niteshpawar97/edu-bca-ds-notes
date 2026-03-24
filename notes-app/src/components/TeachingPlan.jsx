import './TeachingPlan.css';

const weeks = [
  {
    week: 1,
    title: "Week 1: Stack, Queue & Data Structures",
    titleHi: "सप्ताह 1: स्टैक, क्यू और डेटा स्ट्रक्चर",
    color: "#6366f1",
    days: [
      { day: "Day 1", en: "Concept of Data Structure, Abstract Data Type, Arrays", hi: "डेटा स्ट्रक्चर, ADT, ऐरे" },
      { day: "Day 2", en: "Introduction to Stack, Stack as ADT, Push/Pop Operations", hi: "स्टैक का परिचय, Push/Pop ऑपरेशन" },
      { day: "Day 3", en: "Stack Applications — Infix, Postfix, Prefix Conversion", hi: "स्टैक अनुप्रयोग — Infix, Postfix, Prefix" },
      { day: "Day 4", en: "Recursion using Stack", hi: "रिकर्शन (स्टैक उपयोग)" },
      { day: "Day 5", en: "Introduction to Queue, Queue Operations, Circular Queue", hi: "क्यू का परिचय, सर्कुलर क्यू" },
      { day: "Day 6", en: "Dequeue, Priority Queue, Applications + Revision", hi: "Dequeue, प्रायोरिटी क्यू + रिवीजन" },
    ]
  },
  {
    week: 2,
    title: "Week 2: Linked Lists",
    titleHi: "सप्ताह 2: लिंक्ड लिस्ट",
    color: "#8b5cf6",
    days: [
      { day: "Day 7", en: "Introduction to Linked List, Memory Representation", hi: "लिंक्ड लिस्ट परिचय, मेमोरी प्रतिनिधित्व" },
      { day: "Day 8", en: "Operations: Insert, Delete, Traverse", hi: "ऑपरेशन: Insert, Delete, Traverse" },
      { day: "Day 9", en: "Linked List Representation of Stack and Queue", hi: "LL से स्टैक और क्यू" },
      { day: "Day 10", en: "Header Nodes, Doubly Linked List", hi: "हेडर नोड, डबली लिंक्ड लिस्ट" },
      { day: "Day 11", en: "Circular Linked List", hi: "सर्कुलर लिंक्ड लिस्ट" },
      { day: "Day 12", en: "Applications of Linked List + Unit II Revision", hi: "अनुप्रयोग + Unit II रिवीजन" },
    ]
  },
  {
    week: 3,
    title: "Week 3: Trees",
    titleHi: "सप्ताह 3: ट्री (वृक्ष)",
    color: "#059669",
    days: [
      { day: "Day 13", en: "Basic Terminology of Trees, Binary Trees", hi: "ट्री शब्दावली, बाइनरी ट्री" },
      { day: "Day 14", en: "Tree Representation as Array & Linked List", hi: "ट्री प्रतिनिधित्व: ऐरे और LL" },
      { day: "Day 15", en: "Traversals — Inorder, Preorder, Postorder", hi: "ट्रैवर्सल — Inorder, Preorder, Postorder" },
      { day: "Day 16", en: "Application of Binary Tree", hi: "बाइनरी ट्री के अनुप्रयोग" },
      { day: "Day 17", en: "Threaded Binary Tree, AVL Tree", hi: "थ्रेडेड BT, AVL ट्री" },
      { day: "Day 18", en: "B-Tree + Unit III Revision", hi: "बी-ट्री + Unit III रिवीजन" },
    ]
  },
  {
    week: 4,
    title: "Week 4: Searching, Sorting & Graphs",
    titleHi: "सप्ताह 4: खोज, छंटाई और ग्राफ",
    color: "#d97706",
    days: [
      { day: "Day 19", en: "Algorithm Analysis, Big O Notation", hi: "एल्गोरिदम विश्लेषण, Big O" },
      { day: "Day 20", en: "Searching — Sequential Search, Binary Search", hi: "खोज — रैखिक, बाइनरी" },
      { day: "Day 21", en: "Sorting — Bubble, Selection, Insertion Sort", hi: "सॉर्टिंग — बबल, सिलेक्शन, इंसर्शन" },
      { day: "Day 22", en: "Quick Sort, Heap Sort, Comparison", hi: "क्विक, हीप सॉर्ट, तुलना" },
      { day: "Day 23", en: "Graphs — Introduction, Representation, BFS, DFS", hi: "ग्राफ — परिचय, BFS, DFS" },
      { day: "Day 24", en: "Spanning Trees, Dijkstra's Algorithm + Final Revision", hi: "स्पैनिंग ट्री, डिज्कस्ट्रा + अंतिम रिवीजन" },
    ]
  }
];

function TeachingPlan() {
  return (
    <div className="plan">
      <div className="plan-header">
        <h1>1 Month Teaching Plan</h1>
        <p className="plan-header-hi">1 महीने की शिक्षण योजना</p>
        <div className="plan-meta">
          <span>24 Teaching Days</span>
          <span>5 Units</span>
          <span>6 Days/Week</span>
          <span>Sunday Off</span>
        </div>
      </div>

      <div className="plan-weeks">
        {weeks.map(week => (
          <div key={week.week} className="plan-week">
            <div className="plan-week-header" style={{ background: week.color }}>
              <h2>{week.title}</h2>
              <p>{week.titleHi}</p>
            </div>
            <div className="plan-days">
              {week.days.map(day => (
                <div key={day.day} className="plan-day">
                  <span className="plan-day-badge" style={{ background: week.color + '15', color: week.color }}>
                    {day.day}
                  </span>
                  <div className="plan-day-content">
                    <p className="plan-day-en">{day.en}</p>
                    <p className="plan-day-hi">{day.hi}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeachingPlan;
