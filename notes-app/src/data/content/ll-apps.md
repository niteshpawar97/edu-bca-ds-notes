## Applications of Linked List — Linked List kahan kahan use hota hai?

Linked List sirf theory nahi hai — real duniya me bohot jagah use hota hai! Chalo dekhte hain:

---

### 1. Dynamic Memory Allocation

Jab program ko runtime pe memory chahiye (`malloc`, `free`), OS internally **free memory blocks** ko Linked List me manage karta hai.

> Socho Aise — OS ke paas ek list hai khaali memory blocks ki. Jab tumne `malloc` bola, usne list se ek block de diya. Jab `free` bola, wapas list me daal diya!

---

### 2. Stack & Queue Implementation

Ye toh humne pichle chapter me padh liya! Linked List se Stack (LIFO) aur Queue (FIFO) bana sakte hain — **bina size limit ke**.

---

### 3. Music Player Playlist

Spotify / Gaana app me playlist kaise kaam karti hai?

```
Currently Playing: Song 2

Song 1 → Song 2 → Song 3 → Song 4 ──┐
  ↑                                    |
  └────────────────────────────────────┘
  (Repeat mode ON = Circular Linked List!)
```

- **Next button** = `current = current->next`
- **Previous button** = Doubly LL chahiye (`current = current->prev`)
- **Repeat mode** = Circular LL (last song ke baad pehla song!)

> Socho Aise — Spotify ka "Repeat Playlist" button = Circular Linked List ON!

---

### 4. Browser History (Back/Forward)

Chrome me Back aur Forward button kaise kaam karta hai? **Doubly Linked List!**

```
  ← Back                               Forward →

  Google ⇄ YouTube ⇄ Wikipedia ⇄ GitHub
                                    ↑
                              Currently here
```

- **Back button** = `current = current->prev`
- **Forward button** = `current = current->next`

---

### 5. Undo / Redo

MS Word, VS Code me Undo (Ctrl+Z) aur Redo (Ctrl+Y) — ye bhi **Doubly Linked List** se kaam karta hai!

Har action ek node hai. Undo = peeche jao, Redo = aage jao.

---

### 6. OS Process Scheduling (Round Robin)

Operating System me Round Robin scheduling me har process ko **baari-baari** CPU time milta hai.

```
Process A → Process B → Process C ──┐
    ↑                                |
    └────────────────────────────────┘
    (Circular LL — C ke baad wapas A ki baari!)
```

> Socho Aise — Jaise ludo me baari-baari chance aata hai har player ko!

---

### 7. Hash Table Chaining

Jab do keys ka hash same aa jaata hai (**collision**), toh us bucket me Linked List bana dete hain — isse **Chaining** bolte hain.

```
Hash Table:
[0] → NULL
[1] → [11] → [21] → [31] → NULL   (sab ka hash = 1)
[2] → [12] → NULL
[3] → NULL
```

---

### 8. Graph ka Adjacency List

Graph ko represent karne ke liye har vertex ke neighbours ko Linked List me store karte hain.

```
Vertex 0 → [1] → [4] → NULL
Vertex 1 → [0] → [2] → [3] → NULL
Vertex 2 → [1] → NULL
```

---

## Polynomial Representation — Bahupad ko Linked List me rakhna

Ye exam me bohot important topic hai! Ek polynomial ko Linked List se represent kar sakte hain.

### Polynomial kya hai?
```
P(x) = 5x³ + 4x² + 2x + 1
```

Har term me 2 cheezein hain:
- **Coefficient** (5, 4, 2, 1)
- **Exponent** (3, 2, 1, 0)

### Node Structure:
```c
struct PolyNode {
    int coeff;              // Coefficient (guna-ank)
    int exp;                // Exponent (ghaat)
    struct PolyNode *next;
};
```

### Linked List me kaise dikhega?

```
P(x) = 5x³ + 4x² + 2x + 1

HEAD → [5|3] → [4|2] → [2|1] → [1|0] → NULL
       coeff|exp  coeff|exp  coeff|exp  coeff|exp
```

> Socho Aise — Har node ek term hai polynomial ka. Node me likha hai "kitna guna" (coeff) aur "x ki kitni ghaat" (exp).

### Polynomial Addition kaise hogi?

Do polynomials ko add karne ke liye:
1. Dono lists ko simultaneously traverse karo
2. Agar exponent same hai → coefficients add karo
3. Agar ek ka exponent bada hai → wo term result me daalo, us list me aage badho

> Example — P1 = 5x³ + 4x² + 2x. P2 = 3x³ + 7x. Result = 8x³ + 4x² + 9x (same exponent wale add hue!)

> Tip — Exam me polynomial addition ka diagram bana ke dikhao — examiner ko bohot acha lagta hai!

---

## Header Node — Ek special node jo metadata rakhta hai

**Header Node** ek extra node hai jo list ke **shuru me** lagta hai. Isme actual data nahi hota — isme list ke baare me **information (metadata)** hoti hai jaise:
- List me kitne nodes hain (count)
- Koi special flag

```
HEADER → [count=3] → [10] → [20] → [30] → NULL
          ↑
     Ye data node nahi hai,
     ye sirf info rakhta hai
```

> Socho Aise — Header Node = register in a classroom. Register me students ki details nahi hoti, usme likha hota hai "kitne students hain, class kaun si hai" etc.

---

### Types of Header Linked List

### 1. Grounded Header List
Last node ka next = **NULL**

```
HEADER → [count=3] → [10] → [20] → [30] → NULL
```

### 2. Circular Header List
Last node ka next = **HEADER node** (wapas header pe!)

```
HEADER → [count=3] → [10] → [20] → [30] ──┐
  ↑                                          |
  └──────────────────────────────────────────┘
```

> Yaad Rakho — Grounded = ends at NULL. Circular = ends at HEADER. Dono me pehla actual data node HEADER ke baad hota hai!

---

### Header Node ke Fayde:
1. **Count** hamesha ready rehta hai — traverse karke count karne ki zarurat nahi
2. **Empty list** bhi ek node rakhti hai (HEADER) — NULL pointer ka jhanjhat kam
3. **Algorithms simple** ho jaate hain — special cases kam hote hain

---

## Quick Application Summary Table

| Application | Linked List Type | Kyun? |
|-------------|-----------------|-------|
| Music Playlist | Circular LL | Repeat mode ke liye |
| Browser History | Doubly LL | Back + Forward |
| Undo/Redo | Doubly LL | Peeche + Aage |
| Round Robin | Circular LL | Baari-baari |
| Hash Chaining | Singly LL | Collision handle karna |
| Polynomial | Singly LL | Har term ek node |
| Graph (Adj List) | Singly LL | Neighbours ki list |
| Stack/Queue | Singly LL | Dynamic size |

> Tip — Exam me agar "Applications of LL" puche toh ye table likh do with examples — 5+ marks easy!

**Ek Line Me Samjho:** Linked List har jagah use hota hai — playlist se lekar OS scheduling tak, polynomial se lekar graph tak!
