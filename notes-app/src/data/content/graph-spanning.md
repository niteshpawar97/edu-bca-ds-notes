## Spanning Tree / स्पैनिंग ट्री

### Spanning Tree Kya Hai?

Ek connected graph ka **Spanning Tree** woh subgraph hai jisme:
1. **Saare vertices** (nodes) included hain
2. **Koi cycle nahi** hai
3. Exactly **V - 1 edges** hain (V = total vertices)

> Socho Aise — Tumhare ghar me har kamre me Wi-Fi chahiye (sab nodes connected), lekin **kam se kam wires** use karke (V-1 edges), aur **koi wire apne aap me loop** na banaye (no cycle). Yehi spanning tree hai!

```
Original Graph:              Ek Spanning Tree:
  [A]----[B]                   [A]----[B]
   | \  / |                    |       |
   |  \/  |          →         |       |
   |  /\  |                    |       |
  [C]----[D]                  [C]     [D]

4 vertices, 5 edges          4 vertices, 3 edges (V-1)
Cycles hain                  Koi cycle nahi!
```

> Yaad Rakho — Ek graph ke **multiple spanning trees** ho sakte hain!

**Ek Line Me Samjho:** Spanning Tree = Sab nodes connected, no cycle, minimum edges (V-1).

---

## Minimum Spanning Tree (MST) / न्यूनतम स्पैनिंग ट्री

Jab graph **weighted** hai (edges pe cost/distance hai), toh **MST** woh spanning tree hai jisme **total weight sabse kam** hai.

> Socho Aise — Agar tum 5 villages ko bijli ke taar se connect kar rahe ho aur tumhe **kam se kam taar (cost)** use karke sab villages connect karne hain — toh MST chahiye!

---

## Prim's Algorithm — MST Kaise Banayein?

### Algorithm (Step by Step):

1. **Koi bhi ek vertex** se shuru karo (usually A ya 0)
2. **Visited set** me daalo
3. Visited vertices se **sabse chhoti weight wali edge** dhundho jo kisi **unvisited vertex** tak jaati ho
4. Us edge ko MST me add karo, us vertex ko visited karo
5. **Repeat** jab tak sab vertices visited na ho jaayein

> Socho Aise — Tum ek island pe ho. Sabse sasta bridge bana ke paas wale island pe jaao. Ab in dono islands se sabse sasta bridge bana ke teesre pe jaao. Aise karte jaao jab tak sab islands connected na ho jaayein!

---

### Detailed Example: Prim's Algorithm

```
Graph (weighted):
        1
  [A]------[B]
   |  \      |
   4    3    2
   |      \  |
  [C]------[D]
       5
```

**Edges:** A-B=1, A-C=4, A-D=3, B-D=2, C-D=5

---

**Step 1:** Start with vertex A
```
Visited: {A}
Available edges from A:   A-B = 1,  A-C = 4,  A-D = 3
Sabse chhoti: A-B = 1     ← ye lo!
MST edges: {A-B}
```

**Step 2:** A aur B dono visited hain
```
Visited: {A, B}
Available edges:   A-C = 4,  A-D = 3,  B-D = 2
                   (A se)    (A se)    (B se)
Sabse chhoti: B-D = 2      ← ye lo!
MST edges: {A-B, B-D}
```

**Step 3:** A, B, D visited hain
```
Visited: {A, B, D}
Available edges:   A-C = 4,  D-C = 5
                   (A se)    (D se)
Sabse chhoti: A-C = 4      ← ye lo!
MST edges: {A-B, B-D, A-C}
```

**Step 4:** Sab visited! Done!
```
Visited: {A, B, C, D}   ✓ Sab vertices covered!
```

**Final MST:**
```
        1
  [A]------[B]          MST Edges: A-B(1) + B-D(2) + A-C(4)
   |          |
   4          2          Total Weight = 1 + 2 + 4 = 7
   |          |
  [C]        [D]        (Ye minimum possible cost hai!)
```

> Yaad Rakho — Prim's Algorithm = **Greedy** approach. Har step me sabse sasta (minimum weight) edge choose karo jo naya vertex connect kare!

**Ek Line Me Samjho:** Prim's = Visited set se sabse chhoti edge lekar naya vertex add karte jaao — MST ban jaayega!

---

## Dijkstra's Algorithm / डिज्कस्ट्रा एल्गोरिदम — Shortest Path

### Ye Kya Karta Hai?

Ek **source vertex** se **baaki sabhi vertices** tak ka **shortest path (sabse chhota raasta)** nikalta hai.

> Socho Aise — Google Maps! Tum apne ghar se (source) har jagah (har vertex) ka sabse chhota raasta dhundna chahte ho. Dijkstra wahi karta hai!

### Important Condition:
**Sirf non-negative weights pe kaam karta hai!** (Koi bhi edge ka weight 0 se kam nahi hona chahiye)

---

### Algorithm (Step by Step):

1. Source ki distance = **0**, baaki sabki distance = **infinity (∞)**
2. **Unvisited** me se **sabse kam distance wala** vertex pick karo
3. Uske **saare neighbours** ki distance **update** karo:
   - Agar `dist[current] + edge_weight < dist[neighbour]` toh update karo
4. Current vertex ko **visited** mark karo
5. **Repeat** jab tak sab visited na ho jaayein

> Socho Aise — Har node pe ek sign board hai jisme likha hai "source se kitna door hai". Shuru me sab pe "infinity" likha hai. Jaise jaise explore karte ho, sign boards update hote jaate hain chhoti values se!

---

### Detailed Example: Shortest paths from A

```
Graph:
  [A]---4---[B]---3---[C]
   |         |         |
   1         2         1
   |         |         |
  [D]---5---[E]---6---[F]
```

**Initial Setup:**
```
dist[A] = 0  (source)
dist[B] = ∞
dist[C] = ∞
dist[D] = ∞
dist[E] = ∞
dist[F] = ∞

Visited: {} (koi nahi)
```

---

**Step 1: Pick minimum distance unvisited vertex = A (dist=0)**
```
A ke neighbours update karo:
  A → B: dist[A] + 4 = 0+4 = 4.   4 < ∞? HAAN → dist[B] = 4
  A → D: dist[A] + 1 = 0+1 = 1.   1 < ∞? HAAN → dist[D] = 1

Visited: {A}
Distances: A=0, B=4, C=∞, D=1, E=∞, F=∞
                              ↑ sabse chhota unvisited
```

**Step 2: Pick minimum = D (dist=1)**
```
D ke neighbours update karo:
  D → A: already visited, skip
  D → E: dist[D] + 5 = 1+5 = 6.   6 < ∞? HAAN → dist[E] = 6

Visited: {A, D}
Distances: A=0, B=4, C=∞, D=1, E=6, F=∞
                    ↑ sabse chhota unvisited
```

**Step 3: Pick minimum = B (dist=4)**
```
B ke neighbours update karo:
  B → A: visited, skip
  B → C: dist[B] + 3 = 4+3 = 7.   7 < ∞? HAAN → dist[C] = 7
  B → E: dist[B] + 2 = 4+2 = 6.   6 < 6? NAHI (same) → no change

Visited: {A, D, B}
Distances: A=0, B=4, C=7, D=1, E=6, F=∞
                                ↑ sabse chhota unvisited
```

**Step 4: Pick minimum = E (dist=6)**
```
E ke neighbours update karo:
  E → B: visited, skip
  E → D: visited, skip
  E → F: dist[E] + 6 = 6+6 = 12.  12 < ∞? HAAN → dist[F] = 12

Visited: {A, D, B, E}
Distances: A=0, B=4, C=7, D=1, E=6, F=12
                    ↑ sabse chhota unvisited
```

**Step 5: Pick minimum = C (dist=7)**
```
C ke neighbours update karo:
  C → B: visited, skip
  C → F: dist[C] + 1 = 7+1 = 8.   8 < 12? HAAN → dist[F] = 8 (UPDATE!)

Visited: {A, D, B, E, C}
Distances: A=0, B=4, C=7, D=1, E=6, F=8
                                       ↑ update hua! Chhota raasta mila
```

**Step 6: Pick minimum = F (dist=8)**
```
F ke neighbours: C (visited), E (visited). Kuch naya nahi.

Visited: {A, D, B, E, C, F}  ✓ SAB VISITED!
```

---

### Final Answer — Summary Table:

| Step | Visit | A | B | C | D | E | F |
|------|-------|---|---|---|---|---|---|
| Init | - | **0** | ∞ | ∞ | ∞ | ∞ | ∞ |
| 1 | A | 0 | 4 | ∞ | **1** | ∞ | ∞ |
| 2 | D | 0 | 4 | ∞ | 1 | **6** | ∞ |
| 3 | B | 0 | **4** | 7 | 1 | 6 | ∞ |
| 4 | E | 0 | 4 | 7 | 1 | **6** | 12 |
| 5 | C | 0 | 4 | **7** | 1 | 6 | 8 |
| 6 | F | 0 | 4 | 7 | 1 | 6 | **8** |

### Shortest Paths from A:
```
A → A = 0 (khud se khud tak)
A → B = 4 (A → B)
A → C = 7 (A → B → C)
A → D = 1 (A → D)
A → E = 6 (A → B → E  ya  A → D → E)
A → F = 8 (A → B → C → F)
```

> Yaad Rakho — Dijkstra **har step me sabse chhoti distance wale unvisited node** ko pick karta hai. Ye bhi **Greedy** approach hai!

> Yaad Rakho — Dijkstra **negative weight edges pe kaam NAHI** karta! Negative weights ke liye **Bellman-Ford** algorithm use hota hai.

---

### Prim's vs Dijkstra — Dono Similar Lagti Hain, Fark Kya Hai?

| Feature | Prim's Algorithm | Dijkstra's Algorithm |
|---------|-----------------|---------------------|
| **Goal** | MST (minimum total weight tree) | Shortest path from source |
| **Kya minimize karta hai?** | Ek edge ki weight | Source se total distance |
| **Output** | Tree (V-1 edges) | Shortest distances |
| **Use kab?** | Sab ko connect karna hai kam cost me | Ek jagah se doosri jagah chhota raasta |

> Socho Aise — Prim's = "Sabko kam se kam taar se connect karo" (bijli wala). Dijkstra = "Mujhe sabse chhota raasta batao" (Google Maps wala).

---

### Exam Quick Bites:

> Tip — Dijkstra ka table step-by-step banao exam me. Har step me: (1) sabse chhota unvisited pick karo, (2) neighbours update karo, (3) visited mark karo.

> Yaad Rakho — MST ke liye Prim's/Kruskal's. Shortest path ke liye Dijkstra's. Ye confuse mat hona!

> Yaad Rakho — Time Complexity: Prim's = O(V²) simple me, O(E log V) priority queue se. Dijkstra = same!

**Ek Line Me Samjho:** Prim's = Minimum cost se sab connect karo (MST). Dijkstra = Source se sabke shortest path nikalo!
