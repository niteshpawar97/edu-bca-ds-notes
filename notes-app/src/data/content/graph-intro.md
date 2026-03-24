## Graphs / ग्राफ — Introduction

### Graph Kya Hai?

**Graph** ek data structure hai jisme **nodes** (vertices) hote hain aur unke beech **connections** (edges) hoti hain.

Mathematically: **G = (V, E)** jahan V = Vertices (nodes) aur E = Edges (connections)

> Socho Aise — Social media socho! Har person ek **node** hai, aur agar do log friends hain toh unke beech ek **edge** (connection) hai. Facebook ka friend network ek Graph hi hai!

```
Graph Example:

  [Delhi] -------- [Jaipur]
     |      \         |
     |       \        |
  [Agra] --- [Lucknow]

Yahan cities = nodes (vertices)
Roads = edges
```

**Ek Line Me Samjho:** Graph = Nodes + Unke beech connections (edges).

---

### Types of Graphs / Graph ke Prakar:

**1. Undirected Graph (बिना दिशा वाला):**
Edges ki **koi direction nahi** — dono taraf se ja sakte ho.

> Socho Aise — Do-taraf wali sadak. Delhi se Jaipur bhi ja sakte ho, Jaipur se Delhi bhi.

```
  [A] ---- [B]        A-B matlab A se B bhi, B se A bhi
   |        |
  [C] ---- [D]
```

**2. Directed Graph / Digraph (दिशा वाला):**
Edges ki **direction hoti hai** — sirf ek taraf se ja sakte ho.

> Socho Aise — One-way street. Instagram pe tum kisi ko follow kar sakte ho, zaruri nahi wo tumhe follow kare.

```
  [A] → [B]          A se B ja sakte ho
   ↓      ↓          lekin B se A nahi (jab tak alag edge na ho)
  [C] → [D]
```

**3. Weighted Graph (भार वाला):**
Har edge ke saath ek **weight (number)** hota hai — distance, cost, ya time represent karta hai.

> Socho Aise — Cities ke beech road hai, lekin har road ki **distance alag** hai. Ye distance = weight.

```
  [A] --4-- [B]       A se B ka distance = 4
   |          |
   2          7
   |          |
  [C] --1-- [D]       C se D ka distance = 1
```

**4. Kuch Aur Important Types:**

| Type | Matlab |
|------|--------|
| **Complete Graph** | Har node se har node pe direct edge hai |
| **Connected Graph** | Kisi bhi node se kisi bhi node pe pahuch sakte ho |
| **Cyclic** | Graph me cycle (chakkar) hai |
| **Acyclic** | Koi cycle nahi (Tree ek acyclic graph hai!) |

> Yaad Rakho — **Tree** ek special graph hai — connected, acyclic, aur V-1 edges!

---

## Graph Ko Store Kaise Karein? — 2 Tarike

### 1. Adjacency Matrix / एडजेसेंसी मैट्रिक्स

Ek **2D array** banao. Agar node `i` aur node `j` ke beech edge hai toh `matrix[i][j] = 1`, warna `0`.

> Socho Aise — Ek table banao jaise school me attendance. Row me ek student, column me doosra. Agar dono friends hain toh 1 likho, warna 0.

```
Graph:                    Adjacency Matrix:
  [0]----[1]
   |      |                  0   1   2   3
  [2]----[3]             0 [ 0   1   1   0 ]
                         1 [ 1   0   0   1 ]
                         2 [ 1   0   0   1 ]
                         3 [ 0   1   1   0 ]
```

**Kaise padhein:**
- Row 0, Column 1 = **1** → Node 0 aur 1 connected hain ✓
- Row 0, Column 3 = **0** → Node 0 aur 3 directly connected nahi ✗

**Weighted graph me** 0/1 ki jagah **weight** likhte hain:
```
Weighted Graph:            Matrix:
  [0]-4-[1]                   0   1   2
   \   /                  0 [ 0   4   2 ]
  2 \ / 7                 1 [ 4   0   7 ]
    [2]                   2 [ 2   7   0 ]
```

> Tip — Undirected graph ka matrix hamesha **symmetric** hota hai (i,j = j,i)!

---

### 2. Adjacency List / एडजेसेंसी लिस्ट

Har node ke liye ek **list** banao jisme uske **saare neighbours** (connected nodes) hain.

> Socho Aise — Har student ki ek friend list hai. "Rahul ke friends: Amit, Priya, Sonia"

```
Graph:                    Adjacency List:
  [0]----[1]
   |      |              0 → [1] → [2]
  [2]----[3]             1 → [0] → [3]
                         2 → [0] → [3]
                         3 → [1] → [2]
```

Matlab:
- Node 0 ke neighbours: 1 aur 2
- Node 1 ke neighbours: 0 aur 3
- Node 3 ke neighbours: 1 aur 2

---

### Adjacency Matrix vs Adjacency List — Kaunsa Kab?

| Feature | Adjacency Matrix | Adjacency List |
|---------|-----------------|----------------|
| **Space** | O(V²) — bahut space | O(V + E) — kam space |
| **Edge check** (i aur j connected?) | **O(1)** — direct dekho | O(V) — list traverse karo |
| **Sab neighbours dhundho** | O(V) — puri row dekho | O(degree) — fast! |
| **Best for** | **Dense graph** (bahut edges) | **Sparse graph** (kam edges) |
| **Add edge** | O(1) | O(1) |
| **Memory** | Fixed V×V | Dynamic |

> Socho Aise — Agar har node lagbhag sab se connected hai (dense) toh matrix use karo. Agar kam connections hain (sparse) toh list se kaam chalao — memory bachegi!

> Yaad Rakho — Dense graph = Matrix, Sparse graph = List. Exam me ye comparison zaroor puchte hain!

**Ek Line Me Samjho:** Graph store karne ke 2 tarike — Matrix (2D array, fast lookup) aur List (linked list, kam memory)!
