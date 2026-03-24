## Trees / ट्री — Pehla Introduction

Socho tumhare ghar ka **family tree** — Dada ji sabse upar, unke neeche papa aur chacha, aur unke neeche tum aur tumhare cousins. Yehi concept hai Tree ka in Data Structures!

**Tree** ek **non-linear, hierarchical** data structure hai — matlab data ek line me nahi, balki upar se neeche levels me arranged hota hai.

> Socho Aise — Tree ko ulta ped samjho 🌳 — root (jadd) upar hai, aur branches neeche jaati hain!

```
            [A]          ← Root (sabse upar wala boss)
           / | \
         [B] [C] [D]     ← A ke Children (bachche)
        / \       |
      [E] [F]   [G]      ← Leaves (patte — jiske aage koi nahi)
```

**Ek Line Me Samjho:** Tree = Ulta ped jisme data upar se neeche levels me arranged hota hai.

---

### Key Terms / Important Shabd — Ek Ek Karke Samjho:

| Term | Matlab kya hai? | Easy Example |
|------|-----------------|--------------|
| **Root** | Sabse upar wala node (boss) | Family me Dada ji |
| **Parent** | Jiske neeche bachche hain | Papa = parent |
| **Child** | Jiska upar parent hai | Tum = child |
| **Leaf** | Jiske neeche koi nahi hai (last node) | Sabse chhota bachcha |
| **Degree** | Kitne bachche hain ek node ke | A ka degree = 3 (B,C,D) |
| **Level** | Root = Level 0, uske bachche = Level 1... | Floor number jaisa |
| **Height** | Root se sabse door wale leaf tak ka raasta | Building ki height |
| **Sibling** | Same parent ke bachche (bhai-behen) | B, C, D = siblings |

> Yaad Rakho — Root ke upar koi nahi hota. Leaf ke neeche koi nahi hota. Baaki sab beech ke nodes hain!

---

## Binary Tree / बाइनरी ट्री

Binary matlab **"do"** — har node ke **maximum 2 hi bachche** ho sakte hain — **Left child** aur **Right child**.

> Socho Aise — Har parent ke max 2 hi bachche ho sakte hain. Ek left haath wala, ek right haath wala.

```
         [A]
        /   \
      [B]   [C]       ← A ke 2 children (Left=B, Right=C)
     / \
   [D] [E]            ← B ke 2 children (Left=D, Right=E)
                       ← C leaf hai (koi bachcha nahi)
```

### Important Formulas:

| Formula | Matlab |
|---------|--------|
| Max nodes at level L = **2^L** | Level 0 pe 1 node, Level 1 pe 2, Level 2 pe 4... |
| Max total nodes (height h) = **2^(h+1) - 1** | Height 2 ki tree me max 7 nodes |

> Tip — Ye formulas exam me direct questions aate hain! Yaad karlo.

---

### Types of Binary Trees / Kitne Prakar ke Hain:

**1. Full Binary Tree:**
Har node ke ya to **0 bachche** hain ya **2 bachche**. 1 bachcha allowed nahi!
```
      [A]
     /   \
   [B]   [C]        ← Full hai — sab ke 0 ya 2 children
  / \
[D] [E]
```

**2. Complete Binary Tree:**
Sab levels puri tarah bhare hain, **sirf last level** me nodes **left se right** fill hote hain.
```
      [A]
     /   \
   [B]   [C]        ← Complete — last level left se bhar raha hai
  / \   /
[D] [E][F]
```

**3. Perfect Binary Tree:**
Sabhi internal nodes ke **exactly 2 bachche** hain aur **sab leaves ek hi level** pe hain. Bilkul symmetric!
```
      [A]
     /   \
   [B]   [C]        ← Perfect — sab leaves same level pe
  / \   / \
[D] [E][F] [G]
```

**4. Skewed Binary Tree:**
Sab nodes bas **ek taraf** hain — ya left ya right. Basically ek line ban jati hai.
```
  [A]          [A]
  /               \
[B]               [B]
/                    \
[C]                   [C]
Left Skewed      Right Skewed
```

> Yaad Rakho — Full = 0 ya 2 bachche | Complete = Left se bharo | Perfect = Bilkul symmetric | Skewed = Ek taraf jhuka

---

### Array Representation — Array me Tree Kaise Store Karein?

Idea simple hai: Root ko index 0 pe rakho, fir ek formula se left-right child nikalo.

**Formula yaad karo (node index `i` ke liye):**
- **Left Child** = `2i + 1`
- **Right Child** = `2i + 2`
- **Parent** = `(i - 1) / 2`

> Example — Node B index 1 pe hai, toh:
> Left child = 2(1)+1 = index 3 = D
> Right child = 2(1)+2 = index 4 = E

```
Tree:                    Array me kaise dikhega:
         [A]
        /   \            Index:  0    1    2    3    4    5    6
      [B]   [C]          Array: | A  | B  | C  | D  | E  | -  | F  |
     /  \     \
   [D]  [E]   [F]       (Index 5 pe "-" hai kyunki C ka left child nahi hai)
```

> Tip — Array representation tab best hai jab tree **Complete** ho. Skewed tree me bahut jagah waste hoti hai!

---

### Linked List Representation — Pointers se Tree Banana

Har node ek **structure** hota hai jisme 3 cheezein hoti hain:
1. **Left pointer** → Left child ka address
2. **Data** → Node ki value
3. **Right pointer** → Right child ka address

```
  Node ka structure:
  +------+------+-------+
  | Left | Data | Right |
  +------+------+-------+
     ↓             ↓
  Left child    Right child
```

```c
struct TreeNode {
    int data;              // Node ki value
    struct TreeNode *left;  // Left child ka pointer
    struct TreeNode *right; // Right child ka pointer
};
```

> Socho Aise — Har node ek dabba hai jisme data ke saath do haath hain — ek left bachche ko pakadta hai, ek right bachche ko!

> Yaad Rakho — Agar koi child nahi hai toh pointer **NULL** hoga. Leaf nodes ke dono pointers NULL hote hain.

---

### Array vs Linked List — Kaunsa Better?

| Feature | Array | Linked List |
|---------|-------|-------------|
| Access speed | Fast (direct index) | Slow (pointers follow karo) |
| Memory waste | Skewed tree me bahut waste | Sirf utni memory jitne nodes |
| Insert/Delete | Mushkil (shift karna padta hai) | Easy (pointers change karo) |
| Best for | Complete Binary Trees | Kisi bhi type ki tree |

**Ek Line Me Samjho:** Complete tree hai toh array use karo, warna linked list best hai!
