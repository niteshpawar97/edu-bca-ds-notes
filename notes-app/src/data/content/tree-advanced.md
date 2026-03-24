## Threaded Binary Tree / थ्रेडेड बाइनरी ट्री

Pehle ek problem samjho:

Normal binary tree me agar kisi node ka left ya right child nahi hai, toh wahan **NULL** pointer hota hai. Ek tree me **n** nodes hain toh **n+1 NULL pointers** waste ho rahe hain!

> Socho Aise — Tumhare ghar me 10 kamre hain, lekin 11 kamre khali pade hain — bekaar! Unme kuch useful rakh do.

**Solution: Threaded Binary Tree!**

NULL pointers ko waste mat karo — unme **threads** (shortcuts) daal do jo **inorder predecessor** ya **inorder successor** ki taraf point karein.

```
Normal Tree:                    Threaded Tree:
      [2]                            [2]
     / \                            / \
   [1]   [3]                     [1]   [3]
   ↓  ↓   ↓  ↓                  ↓  ↑   ↑  ↓
 NULL NULL NULL NULL           NULL  2   2  NULL
                                  (thread!) (thread!)
```

### Types of Threaded Binary Tree:

**1. One-way Threaded:**
- Sirf **right NULL** pointers ko **inorder successor** se replace karo
- Left pointers waise hi NULL rahenge

**2. Two-way Threaded:**
- **Left NULL** → inorder **predecessor** se replace karo
- **Right NULL** → inorder **successor** se replace karo
- Dono taraf threads hain!

### Fayda kya hai? (Advantages):

1. **Inorder traversal bina recursion/stack ke** ho jaata hai — sirf threads follow karo!
2. **Traversal faster** hota hai
3. **NULL pointers waste nahi** hote

> Yaad Rakho — Threaded tree = NULL pointers me useful shortcuts daal do taaki traversal easy ho jaaye.

**Ek Line Me Samjho:** Bekar NULL pointers me inorder predecessor/successor ke shortcut daal do = Threaded Binary Tree!

---

## AVL Tree (Height Balanced Tree) / AVL ट्री

### Problem pehle samjho:

BST (Binary Search Tree) me agar sorted data insert karein (jaise 10, 20, 30, 40), toh tree ek taraf jhuk jaata hai (skewed) aur **searching O(n)** ho jaati hai — bilkul linked list jaisi!

```
Insert 10, 20, 30, 40 in BST:

[10]
   \
   [20]            Ye toh line ban gayi!
     \             Search = O(n) 😢
     [30]
       \
       [40]
```

### Solution: AVL Tree!

AVL Tree ek **self-balancing BST** hai jisme har node ka **Balance Factor** check hota hai:

**Balance Factor (BF) = Height(Left Subtree) - Height(Right Subtree)**

> Yaad Rakho — BF sirf **-1, 0, ya +1** ho sakta hai. Agar iske bahar gaya, toh tree ko **rotate** karke balance karo!

```
BF = -1, 0, +1  →  Tree balanced hai ✓
BF = 2 ya -2     →  DANGER! Rotation karo! ✗
```

> Socho Aise — AVL tree ek tightrope walker hai — hamesha balance me rehna chahiye. Thoda bhi jhuka toh rotate karke seedha karo!

---

### Rotations — Balance Kaise Karein?

Jab tree imbalanced ho jaaye (BF = 2 ya -2), toh **4 tarah ke rotations** hain:

---

**1. Right Rotation (LL Case — Left-Left heavy):**

Jab node ke **left ke left** me insert hua hai — tree **left** me jhuk gaya.

```
Problem:       Solution (Right Rotate):

    [30] BF=2         [20]
    /                 /   \
  [20]             [10]   [30]
  /
[10]

Step: 30 ko neeche karo, 20 ko upar laao, 10 jaisa hai waisa
```

> Socho Aise — Tree left me gir raha hai, toh right me dhakka do!

---

**2. Left Rotation (RR Case — Right-Right heavy):**

Jab node ke **right ke right** me insert hua — tree **right** me jhuk gaya.

```
Problem:       Solution (Left Rotate):

[10] BF=-2            [20]
   \                  /   \
   [20]            [10]   [30]
     \
     [30]

Step: 10 ko neeche karo, 20 ko upar laao
```

> Socho Aise — Tree right me gir raha hai, toh left me dhakka do!

---

**3. Left-Right Rotation (LR Case):**

Jab node ke **left ke right** me insert hua — **zigzag** shape bani.

```
Problem:           Step 1: Left Rotate (B):    Step 2: Right Rotate (C):

    [30]                [30]                       [20]
    /                   /                         /   \
  [10]               [20]                      [10]   [30]
    \                /
    [20]          [10]
```

**Do steps hain:**
1. Pehle child (10) pe **Left Rotation** karo
2. Fir parent (30) pe **Right Rotation** karo

---

**4. Right-Left Rotation (RL Case):**

Jab node ke **right ke left** me insert hua — ulta zigzag.

```
Problem:           Step 1: Right Rotate (B):   Step 2: Left Rotate (A):

[10]                [10]                          [20]
   \                   \                         /   \
   [30]               [20]                    [10]   [30]
   /                     \
[20]                     [30]
```

**Do steps hain:**
1. Pehle child (30) pe **Right Rotation** karo
2. Fir parent (10) pe **Left Rotation** karo

---

### Quick Summary — Kab Kaunsa Rotation?

| Case | Shape | Rotation | Yaad Kaise Rakhein |
|------|-------|----------|-------------------|
| **LL** | Left-Left (seedha) | Right Rotation | Seedha = Single rotation |
| **RR** | Right-Right (seedha) | Left Rotation | Seedha = Single rotation |
| **LR** | Left-Right (zigzag) | Left then Right | Zigzag = Double rotation |
| **RL** | Right-Left (zigzag) | Right then Left | Zigzag = Double rotation |

> Yaad Rakho — Seedha line (LL/RR) = 1 rotation. Zigzag (LR/RL) = 2 rotations. Rotation hamesha **ulti direction** me hota hai!

---

### Full Example: Insert 30, 20, 10 in AVL Tree

**Step 1:** Insert 30 → Tree me ek hi node hai, BF = 0 ✓
```
[30]
```

**Step 2:** Insert 20 → 20 < 30, toh left me jaayega. BF = 1 ✓
```
  [30]
  /
[20]
```

**Step 3:** Insert 10 → 10 < 20, toh left me. Ab 30 ka **BF = 2** ✗ IMBALANCED!
```
    [30] BF=2    →  LL Case hai!  →  Right Rotation karo!
    /
  [20]                                   [20]
  /                                     /    \
[10]                                 [10]   [30]
                                     Balanced! ✓
```

**Ek Line Me Samjho:** AVL Tree = BST + Har insert/delete ke baad balance check karo, imbalanced ho toh rotate karo!

---

## B-Tree / बी-ट्री

### Ye kab use hota hai?

Jab data bahut zyada ho (millions of records) aur **hard disk** pe stored ho — tab Binary Tree slow padta hai kyunki har node access = ek disk read.

> Socho Aise — Library me books dhundho. Agar ek shelf pe sirf 1 book hai, toh bahut shelves check karne padenge. Lekin agar ek shelf pe 100 books hain ek sorted order me, toh kam shelves se kaam chal jaayega!

**B-Tree** ek **self-balancing tree** hai jisme ek node me **multiple keys** aur **multiple children** ho sakte hain.

### Properties (Order m ka B-Tree):

1. Har node me **maximum m children** ho sakte hain
2. Har internal node (root chhod ke) me **kam se kam ⌈m/2⌉ children** hone chahiye
3. **Saari leaves ek hi level** pe hoti hain (balanced!)
4. Jis node me **k children** hain, usme **k-1 keys** hongi

> Example — Order 3 ka B-Tree (har node me max 3 children, max 2 keys):

```
              [20 | 40]              ← Root me 2 keys, 3 children
             /    |    \
        [10]  [25|30]  [50|60]       ← Leaves — sab same level pe!
```

Isko aise samjho:
```
        20 se chhote    20-40 ke beech    40 se bade
             ↓               ↓                ↓
           [10]          [25|30]          [50|60]
```

### Kahan use hota hai? (Applications):

| Application | Kaise use hota hai |
|-------------|-------------------|
| **Database Indexing** | MySQL, PostgreSQL B-Tree index use karte hain |
| **File Systems** | NTFS (Windows), ext4 (Linux) directories B-Tree me stored |
| **Search Engine** | Large data me fast lookup ke liye |

> Yaad Rakho — B-Tree = Ek node me bahut keys, disk reads kam, database ke liye perfect!

### Binary Tree vs B-Tree:

| Feature | Binary Tree | B-Tree |
|---------|-------------|--------|
| Max children | 2 | m (bahut zyada) |
| Keys per node | 1 | Multiple |
| Best for | RAM me data | Disk pe data |
| Height | Zyada | Bahut kam |
| Use | General purpose | Databases, file systems |

**Ek Line Me Samjho:** B-Tree = Ek node me multiple keys rakhta hai taaki disk reads kam hon aur search fast ho!
