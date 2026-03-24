## Introduction to Linked List — Linked List kya hota hai?

Bhai, sabse pehle ye samjho ki **Linked List** ek aisi data structure hai jisme data **nodes** me store hota hai, aur har node **agle node ka address** rakhta hai.

Har node me 2 cheezein hoti hain:
1. **Data** — jo actual value hai (jaise 10, 20, 30)
2. **Pointer (Next)** — agle node ka address (matlab "mere baad wala yahan hai")

> Socho Aise — Imagine karo ek treasure hunt. Har clue me likha hai "agla clue yahan milega" aur ek message bhi hai. Linked List bilkul waisa hi kaam karta hai — har node me data + agle node ka address!

**Ek Line Me Samjho:** Linked List = nodes ki ek chain jisme har node apne agle node ka address rakhta hai.

---

## Node ka Structure (C Code)

```c
struct Node {
    int data;           // actual value store hota hai
    struct Node *next;  // agle node ka address
};
```

> Yaad Rakho — Har node me `data` + `next pointer` hota hai. Ye dono milke ek complete node banate hain.

---

## Memory me Linked List kaisa dikhta hai?

Array me sab elements ek ke baad ek (contiguous) memory me hote hain. Lekin Linked List me? Nodes **kahi bhi** memory me ho sakte hain! Bas pointers se connected hain.

```
  Address:  1000        2000        3000        4000
          ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐
HEAD ──→  │ 10     │  │ 20     │  │ 30     │  │ 40     │
          │ next:──┼─→│ next:──┼─→│ next:──┼─→│ next:  │─→ NULL
          │ 2000   │  │ 3000   │  │ 4000   │  │ NULL   │
          └────────┘  └────────┘  └────────┘  └────────┘
```

Dekho — node 1000 pe hai, node 2000 pe hai, node 3000 pe hai. Koi zaruri nahi ki side by side ho! Bas har node ko pata hai "mere baad wala kahan hai".

> Socho Aise — Array = ek building ke flats (101, 102, 103... sab saath me). Linked List = alag-alag jagah pe ghar, lekin har ghar me agla address likha hai.

Last node ka `next` pointer **NULL** hota hai — iska matlab "bhai, mere baad koi nahi hai, chain yahan khatam!"

---

## HEAD pointer kya hai?

**HEAD** ek special pointer hai jo hamesha **pehle node ka address** rakhta hai. Agar HEAD = NULL, toh list **khaali** hai.

```
Empty List:     HEAD → NULL (koi node nahi)

Non-empty:      HEAD → [10] → [20] → [30] → NULL
```

> Yaad Rakho — HEAD se hi hum list me enter karte hain. HEAD kho gaya toh poori list kho gayi!

---

## Array vs Linked List — Comparison Table

| Feature | Array | Linked List |
|---------|-------|-------------|
| **Size** | Fixed (pehle se batana padta hai) | Dynamic (jab chahe badhao) |
| **Memory** | Contiguous (ek saath) | Non-contiguous (idhar udhar) |
| **Insert/Delete** | O(n) — bohot slow, shift karna padta hai | O(1) — beginning me instant! |
| **Access (koi bhi element)** | O(1) — seedha `arr[i]` se | O(n) — pehle node se chal ke jaana padega |
| **Memory Waste** | Ho sakta hai (zyada size declare kiya toh) | Nahi hota (jitna chahiye utna hi) |
| **Extra Memory** | Nahi lagta | Har node me pointer ka extra space lagta hai |

> Socho Aise — Array = reserved seat wali train (fixed seats, koi beech me nahi baith sakta). Linked List = auto-rickshaw ki line (koi bhi beech me aa sakta hai, koi bhi ja sakta hai).

### Kab Array use karo?
- Jab size pehle se pata ho
- Jab baar-baar random access chahiye (`arr[5]` type)

### Kab Linked List use karo?
- Jab size pata nahi kitna hoga
- Jab baar-baar insert/delete karna ho

> Tip — Exam me agar "Array vs Linked List" ka table aaye, toh ye 6 points likh do — full marks pakka!

---

## Types of Linked List (Overview)

```
1. Singly Linked List    →  [10] → [20] → [30] → NULL
                             (sirf aage ja sakte ho)

2. Doubly Linked List     →  NULL ← [10] ⇄ [20] ⇄ [30] → NULL
                             (aage aur peeche dono taraf)

3. Circular Linked List   →  [10] → [20] → [30] ──┐
                              ↑                     |
                              └─────────────────────┘
                             (last node wapas first pe point karta hai)
```

> Yaad Rakho — Singly = one-way road, Doubly = two-way road, Circular = roundabout!

**Ek Line Me Samjho:** Linked List ek flexible data structure hai jisme nodes pointers se jude hote hain — size fix nahi, memory waste nahi, insert/delete fast!
