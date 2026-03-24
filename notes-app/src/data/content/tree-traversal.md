## Binary Tree Traversals / ट्री में घूमना

Tree **traversal** matlab tree ke **har node ko ek specific order me visit** karna. Jaise tum ghar ke har kamre me jaate ho — bas order alag hota hai!

> Socho Aise — Tumhe ek building ke har room me jaana hai. BFS matlab floor by floor jaao, DFS matlab ek raste me gehrayi tak jaao.

Hum yahan 3 tarah ke **Depth-First Traversals** padhenge:

```
Ye hamara Example Tree hai — isko yaad rakho:

         [1]           ← Root
        /   \
      [2]   [3]        ← Level 1
     / \   / \
   [4] [5][6] [7]      ← Level 2 (Leaves)
```

---

### 1. Inorder Traversal (Left → Root → Right)

**Rule: Pehle Left jaao → Fir Root print karo → Fir Right jaao**

> Socho Aise — "In" matlab "beech me" — Root **beech me** aata hai (Left ke baad, Right se pehle)

**Step-by-step chalte hain:**

```
Start: Node 1
  → Pehle left jaao → Node 2
    → Pehle left jaao → Node 4
      → Left nahi hai, toh print karo: 4
      → Right nahi hai, wapas jaao
    → Ab Node 2 print karo: 2
    → Right jaao → Node 5
      → Left nahi, print karo: 5
      → Right nahi, wapas jaao
  → Ab Node 1 print karo: 1
  → Right jaao → Node 3
    → Left jaao → Node 6
      → Print: 6
    → Print Node 3: 3
    → Right jaao → Node 7
      → Print: 7
```

**Result: 4, 2, 5, 1, 6, 3, 7**

```c
void inorder(struct TreeNode* root) {
    if (root != NULL) {
        inorder(root->left);       // 1. Pehle Left subtree
        printf("%d ", root->data); // 2. Fir Root print
        inorder(root->right);      // 3. Fir Right subtree
    }
}
```

> Yaad Rakho — BST (Binary Search Tree) ka Inorder traversal hamesha **sorted order** me aata hai!

---

### 2. Preorder Traversal (Root → Left → Right)

**Rule: Pehle Root print karo → Fir Left jaao → Fir Right jaao**

> Socho Aise — "Pre" matlab "pehle" — Root **sabse pehle** aata hai

**Step-by-step:**

```
Start: Node 1
  → Print Node 1: 1 (root pehle!)
  → Left jaao → Node 2
    → Print: 2
    → Left jaao → Node 4
      → Print: 4
    → Right jaao → Node 5
      → Print: 5
  → Right jaao → Node 3
    → Print: 3
    → Left jaao → Node 6
      → Print: 6
    → Right jaao → Node 7
      → Print: 7
```

**Result: 1, 2, 4, 5, 3, 6, 7**

```c
void preorder(struct TreeNode* root) {
    if (root != NULL) {
        printf("%d ", root->data); // 1. Pehle Root print
        preorder(root->left);      // 2. Fir Left subtree
        preorder(root->right);     // 3. Fir Right subtree
    }
}
```

> Tip — Preorder ka pehla element hamesha **Root** hota hai!

---

### 3. Postorder Traversal (Left → Right → Root)

**Rule: Pehle Left jaao → Fir Right jaao → Sabse last me Root print karo**

> Socho Aise — "Post" matlab "baad me" — Root **sabse baad me** aata hai

**Step-by-step:**

```
Start: Node 1
  → Left jaao → Node 2
    → Left jaao → Node 4
      → Koi child nahi, Print: 4
    → Right jaao → Node 5
      → Print: 5
    → Ab Node 2 print karo: 2
  → Right jaao → Node 3
    → Left jaao → Node 6
      → Print: 6
    → Right jaao → Node 7
      → Print: 7
    → Ab Node 3 print karo: 3
  → Sabse last me Node 1 print: 1
```

**Result: 4, 5, 2, 6, 7, 3, 1**

```c
void postorder(struct TreeNode* root) {
    if (root != NULL) {
        postorder(root->left);      // 1. Pehle Left subtree
        postorder(root->right);     // 2. Fir Right subtree
        printf("%d ", root->data);  // 3. Sabse last me Root
    }
}
```

> Tip — Postorder ka last element hamesha **Root** hota hai!

---

### Super Easy Trick — Yaad Kaise Rakhein?

**Root ki position dekho bas:**

| Traversal | Root Kahan Hai? | Order | Yaad Kaise Rakhein |
|-----------|----------------|-------|-------------------|
| **In**order | **Beech me** (IN the middle) | L → **Root** → R | "IN" = beech me |
| **Pre**order | **Pehle** (PRE = before) | **Root** → L → R | "PRE" = pehle |
| **Post**order | **Baad me** (POST = after) | L → R → **Root** | "POST" = last me |

> Yaad Rakho — L aur R ka order hamesha same hai (Left pehle, Right baad me). Bas Root ki jagah badlti hai!

---

### Quick Visual Trick — "Dot Method"

Har node pe ek dot lagao:
- **Inorder** → Dot **neeche** lagao (bottom)
- **Preorder** → Dot **left** me lagao
- **Postorder** → Dot **right** me lagao

Fir tree ke around ek line draw karo (left se start, anti-clockwise). Jis order me dots aayein, wahi answer hai!

---

### Summary Table:

| Traversal | Order | Result (hamare example se) |
|-----------|-------|---------------------------|
| Inorder | L → Root → R | **4, 2, 5, 1, 6, 3, 7** |
| Preorder | Root → L → R | **1, 2, 4, 5, 3, 6, 7** |
| Postorder | L → R → Root | **4, 5, 2, 6, 7, 3, 1** |

**Ek Line Me Samjho:** Teeno traversals me sirf ROOT ki position change hoti hai — In(beech), Pre(pehle), Post(baad me)!
