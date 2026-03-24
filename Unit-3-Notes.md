# UNIT III: Trees / इकाई III: ट्री (वृक्ष)

---

## 1. Basic Terminology of Trees / ट्री की मूल शब्दावली

### English:
A **Tree** is a non-linear, hierarchical data structure consisting of nodes connected by edges.

```
            [A]          ← Root
           / | \
         [B] [C] [D]     ← Children of A
        / \       |
      [E] [F]   [G]     ← Leaf nodes: E, F, G (if no children below)
```

**Key Terms:**

| Term | Definition | Hindi |
|------|-----------|-------|
| **Root** | Topmost node of tree (no parent) | सबसे ऊपर का नोड (कोई parent नहीं) |
| **Node** | Element that contains data and links | डेटा और लिंक रखने वाला तत्व |
| **Edge** | Connection between two nodes | दो नोड्स के बीच का कनेक्शन |
| **Parent** | Node that has children | वह नोड जिसके बच्चे (children) हैं |
| **Child** | Node that has a parent | वह नोड जिसका parent है |
| **Sibling** | Nodes with same parent | समान parent वाले नोड |
| **Leaf** | Node with no children (terminal node) | बिना बच्चों वाला नोड (अंतिम नोड) |
| **Internal Node** | Node with at least one child | कम से कम एक child वाला नोड |
| **Degree** | Number of children of a node | एक नोड के बच्चों की संख्या |
| **Level** | Root is level 0, its children level 1, etc. | Root = level 0, उसके बच्चे = level 1 |
| **Height** | Number of edges on longest path from root to leaf | Root से leaf तक सबसे लंबे पथ पर किनारों की संख्या |
| **Depth** | Number of edges from root to that node | Root से उस नोड तक किनारों की संख्या |
| **Subtree** | A tree formed by a node and its descendants | एक नोड और उसके वंशजों द्वारा बना वृक्ष |
| **Forest** | Collection of disjoint trees | असंयुक्त वृक्षों का संग्रह |

**Example with all terms:**
```
              [A]         Level 0, Depth 0, Degree 2
             /   \
           [B]   [C]      Level 1, Depth 1
          / \      \
        [D] [E]    [F]    Level 2, Depth 2 (Leaves)

Root: A
Parent of B, C: A
Children of A: B, C
Siblings: B & C, D & E
Leaves: D, E, F
Internal nodes: A, B, C
Height of tree: 2
Degree of A: 2, Degree of B: 2, Degree of C: 1
```

### Hindi:
**ट्री** एक गैर-रैखिक, श्रेणीबद्ध (hierarchical) डेटा स्ट्रक्चर है जिसमें नोड्स किनारों (edges) द्वारा जुड़े होते हैं।

---

## 2. Binary Tree / बाइनरी ट्री

### English:
A **Binary Tree** is a tree in which each node has **at most two children**, referred to as the **left child** and the **right child**.

```
          [A]
         /   \
       [B]   [C]
      /   \     \
    [D]   [E]   [F]
```

**Properties of Binary Tree:**
1. Maximum nodes at level `l` = **2^l**
2. Maximum nodes in a binary tree of height `h` = **2^(h+1) - 1**
3. Minimum height of binary tree with `n` nodes = **⌊log₂(n)⌋**
4. A binary tree with `n` leaves has at least **⌈log₂(n)⌉ + 1** levels

**Types of Binary Trees:**

| Type | Description | Hindi |
|------|-------------|-------|
| **Full Binary Tree** | Every node has 0 or 2 children | हर नोड के 0 या 2 बच्चे |
| **Complete Binary Tree** | All levels filled except possibly last; last level filled from left | सभी स्तर भरे; अंतिम स्तर बाएं से भरा |
| **Perfect Binary Tree** | All internal nodes have 2 children; all leaves at same level | सभी internal नोड्स के 2 बच्चे; सभी leaf समान स्तर पर |
| **Skewed Binary Tree** | All nodes have only one child (left or right) | सभी नोड्स का केवल एक बच्चा |
| **Balanced Binary Tree** | Height difference of left and right subtree ≤ 1 | बाएं और दाएं subtree की ऊंचाई का अंतर ≤ 1 |

```
Full Binary Tree:       Complete Binary Tree:      Skewed (Left):
      [1]                     [1]                      [1]
     /   \                   /   \                    /
   [2]   [3]              [2]   [3]                [2]
  / \    / \              / \   /                  /
[4] [5][6] [7]          [4] [5][6]              [3]
                                                /
                                              [4]
```

### Hindi:
**बाइनरी ट्री** एक ट्री है जिसमें प्रत्येक नोड के **अधिकतम दो बच्चे** होते हैं - **बायाँ बच्चा (left child)** और **दायाँ बच्चा (right child)**।

**बाइनरी ट्री के गुण:**
1. स्तर `l` पर अधिकतम नोड = **2^l**
2. ऊंचाई `h` वाले बाइनरी ट्री में अधिकतम नोड = **2^(h+1) - 1**

---

## 3. Tree Representation / ट्री का प्रतिनिधित्व

### 3.1 Array Representation / ऐरे प्रतिनिधित्व

### English:
Binary tree can be stored in an array where for a node at index `i`:
- **Left child** is at index `2*i + 1`
- **Right child** is at index `2*i + 2`
- **Parent** is at index `(i-1) / 2`

```
Tree:          [A]
              /   \
            [B]   [C]
           / \      \
         [D] [E]   [F]

Array: | A | B | C | D | E | - | F |
Index:   0   1   2   3   4   5   6

A (index 0): Left child = 2*0+1 = 1 (B), Right child = 2*0+2 = 2 (C)
B (index 1): Left child = 2*1+1 = 3 (D), Right child = 2*1+2 = 4 (E)
C (index 2): Left child = 2*2+1 = 5 (-), Right child = 2*2+2 = 6 (F)
```

**Advantages:** Simple, fast access
**Disadvantages:** Wastes memory for skewed trees

### 3.2 Linked List Representation / लिंक्ड लिस्ट प्रतिनिधित्व

```c
struct TreeNode {
    int data;
    struct TreeNode *left;
    struct TreeNode *right;
};
```

```
Node:
+------+------+-------+
| Left | Data | Right |
+------+------+-------+

Tree:
         ┌──[A]──┐
         ↓       ↓
      ┌─[B]─┐   [C]─┐
      ↓     ↓       ↓
     [D]   [E]     [F]
```

**Advantages:** No memory waste, dynamic
**Disadvantages:** Extra memory for pointers

### Hindi:
**ऐरे प्रतिनिधित्व:** इंडेक्स `i` पर नोड का बायाँ बच्चा `2*i+1` पर और दायाँ बच्चा `2*i+2` पर होता है।
- फायदा: सरल, तेज़ एक्सेस
- नुकसान: skewed ट्री में मेमोरी बर्बाद

**लिंक्ड लिस्ट प्रतिनिधित्व:** प्रत्येक नोड में data, left pointer और right pointer होता है।
- फायदा: कोई मेमोरी बर्बादी नहीं
- नुकसान: पॉइंटर्स के लिए अतिरिक्त मेमोरी

---

## 4. Binary Tree Traversals / बाइनरी ट्री ट्रैवर्सल

### English:
Tree traversal means visiting each node of the tree exactly once. There are three main traversal methods:

```
Example Tree:
         [1]
        /   \
      [2]   [3]
     / \   / \
   [4] [5][6] [7]
```

### 4.1 Inorder Traversal (Left → Root → Right)

```
Algorithm Inorder(node):
Step 1: IF node is not NULL THEN
Step 2:     Inorder(node->left)    // Visit left subtree
Step 3:     Print(node->data)       // Visit root
Step 4:     Inorder(node->right)   // Visit right subtree
```

```c
void inorder(struct TreeNode* root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}
```

**Result: 4, 2, 5, 1, 6, 3, 7**

**Step-by-step:**
```
inorder(1)
  → inorder(2)
      → inorder(4)
          → inorder(NULL) ← return
          → print 4
          → inorder(NULL) ← return
      → print 2
      → inorder(5)
          → inorder(NULL) ← return
          → print 5
          → inorder(NULL) ← return
  → print 1
  → inorder(3)
      → inorder(6)
          → print 6
      → print 3
      → inorder(7)
          → print 7

Output: 4 2 5 1 6 3 7
```

### 4.2 Preorder Traversal (Root → Left → Right)

```
Algorithm Preorder(node):
Step 1: IF node is not NULL THEN
Step 2:     Print(node->data)        // Visit root
Step 3:     Preorder(node->left)     // Visit left subtree
Step 4:     Preorder(node->right)    // Visit right subtree
```

```c
void preorder(struct TreeNode* root) {
    if (root != NULL) {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}
```

**Result: 1, 2, 4, 5, 3, 6, 7**

### 4.3 Postorder Traversal (Left → Right → Root)

```
Algorithm Postorder(node):
Step 1: IF node is not NULL THEN
Step 2:     Postorder(node->left)    // Visit left subtree
Step 3:     Postorder(node->right)   // Visit right subtree
Step 4:     Print(node->data)         // Visit root
```

```c
void postorder(struct TreeNode* root) {
    if (root != NULL) {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}
```

**Result: 4, 5, 2, 6, 7, 3, 1**

### Traversal Summary / ट्रैवर्सल सारांश:

| Traversal | Order | Result (for above tree) |
|-----------|-------|------------------------|
| **Inorder** | Left → Root → Right | 4, 2, 5, 1, 6, 3, 7 |
| **Preorder** | Root → Left → Right | 1, 2, 4, 5, 3, 6, 7 |
| **Postorder** | Left → Right → Root | 4, 5, 2, 6, 7, 3, 1 |

**Trick to Remember / याद रखने की ट्रिक:**
- **In**order = Root is **IN** the middle (L **R** R)
- **Pre**order = Root comes **FIRST** (**R** L R)
- **Post**order = Root comes **LAST** (L R **R**)

### Hindi:
ट्री ट्रैवर्सल का मतलब है ट्री के प्रत्येक नोड को ठीक एक बार विज़िट करना।

1. **Inorder (इनऑर्डर):** बायाँ → रूट → दायाँ
2. **Preorder (प्रीऑर्डर):** रूट → बायाँ → दायाँ
3. **Postorder (पोस्टऑर्डर):** बायाँ → दायाँ → रूट

**याद रखने का तरीका:**
- **In**order = Root बीच में (**In** = अंदर)
- **Pre**order = Root पहले (**Pre** = पहले)
- **Post**order = Root आखिर में (**Post** = बाद में)

---

## 5. Application of Binary Tree / बाइनरी ट्री के अनुप्रयोग

### English:
1. **Binary Search Tree (BST):** For efficient searching, insertion, and deletion
2. **Expression Tree:** Represents arithmetic expressions
3. **Huffman Coding Tree:** Data compression algorithm
4. **Heap:** Priority queue implementation
5. **Syntax Tree:** Used in compilers for parsing
6. **Decision Tree:** Used in machine learning and AI
7. **File System:** Directory structure is a tree

**Expression Tree Example:**
```
Expression: (A + B) * (C - D)

         [*]
        /   \
      [+]   [-]
     / \   / \
   [A] [B][C] [D]

Inorder:   A + B * C - D  (Infix)
Preorder:  * + A B - C D  (Prefix)
Postorder: A B + C D - *  (Postfix)
```

### Hindi:
1. **बाइनरी सर्च ट्री (BST):** कुशल खोज, insertion और deletion के लिए
2. **एक्सप्रेशन ट्री:** अंकगणितीय एक्सप्रेशन का प्रतिनिधित्व
3. **हफमैन कोडिंग ट्री:** डेटा compression एल्गोरिदम
4. **हीप:** प्रायोरिटी क्यू implementation
5. **सिंटैक्स ट्री:** कंपाइलर में parsing के लिए
6. **डिसीज़न ट्री:** मशीन लर्निंग और AI में
7. **फाइल सिस्टम:** डायरेक्टरी संरचना एक ट्री है

---

## 6. Threaded Binary Tree / थ्रेडेड बाइनरी ट्री

### English:
In a binary tree, many nodes have NULL pointers (left or right). **Threaded Binary Tree** utilizes these NULL pointers to store pointers to inorder predecessor or successor.

**Problem:** In a binary tree with `n` nodes, there are `n+1` NULL pointers. These are wasted.

**Solution:** Replace NULL pointers with threads (pointers to inorder predecessor/successor).

**Types:**
1. **One-way Threaded:** Only right NULL pointers are replaced with threads to inorder successor
2. **Two-way Threaded:** Both left and right NULL pointers are replaced with threads

```
Normal Binary Tree:
         [1]
        /   \
      [2]   [3]
     / \
   [4] [5]

Inorder: 4, 2, 5, 1, 3

One-way Threaded (right threads shown as -->):
         [1]
        /   \
      [2]   [3]
     / \
   [4] [5]
    |    |
    +--->2  (4's right thread → inorder successor = 2)
         +-->1  (5's right thread → inorder successor = 1)
              3's right thread → NULL (last node)
```

**Node Structure:**
```c
struct ThreadedNode {
    int data;
    struct ThreadedNode *left, *right;
    int leftThread, rightThread;  // 1 = thread, 0 = normal child
};
```

**Advantages:**
1. Inorder traversal without recursion or stack
2. Better utilization of NULL pointers
3. Faster traversal

### Hindi:
बाइनरी ट्री में कई नोड्स के NULL पॉइंटर होते हैं। **थ्रेडेड बाइनरी ट्री** इन NULL पॉइंटर्स का उपयोग inorder predecessor या successor के पॉइंटर को स्टोर करने के लिए करता है।

**समस्या:** `n` नोड्स वाले बाइनरी ट्री में `n+1` NULL पॉइंटर होते हैं जो बर्बाद होते हैं।

**समाधान:** NULL पॉइंटर्स को threads (inorder predecessor/successor के पॉइंटर) से बदलें।

**फायदे:**
1. बिना recursion या stack के inorder ट्रैवर्सल
2. NULL पॉइंटर्स का बेहतर उपयोग
3. तेज़ ट्रैवर्सल

---

## 7. Height Balanced Tree (AVL Tree) / ऊंचाई संतुलित ट्री (AVL ट्री)

### English:
An **AVL Tree** (named after Adelson-Velsky and Landis) is a self-balancing binary search tree where the **balance factor** of every node is -1, 0, or +1.

**Balance Factor = Height of Left Subtree - Height of Right Subtree**

If balance factor becomes < -1 or > 1, the tree is **rebalanced** using **rotations**.

**Rotations:**

#### 1. Left Rotation (LL case → Right-Right heavy)
```
Before:        After:
  [A]           [B]
    \          /   \
    [B]      [A]   [C]
      \
      [C]
```

#### 2. Right Rotation (RR case → Left-Left heavy)
```
Before:        After:
    [C]         [B]
   /           /   \
  [B]        [A]   [C]
 /
[A]
```

#### 3. Left-Right Rotation (LR case)
```
Before:        Step 1 (Left):   Step 2 (Right):
    [C]           [C]              [B]
   /             /                /   \
  [A]          [B]             [A]   [C]
    \         /
    [B]     [A]
```

#### 4. Right-Left Rotation (RL case)
```
Before:        Step 1 (Right):   Step 2 (Left):
  [A]           [A]                [B]
    \             \               /   \
    [C]           [B]           [A]   [C]
   /                \
  [B]               [C]
```

**Example: Insert 30, 20, 10 into AVL Tree**
```
Insert 30:    Insert 20:     Insert 10 (Imbalanced!):
  [30]          [30]            [30]  BF=2 (Left heavy)
               /               /
             [20]           [20]
                           /
                         [10]

Right Rotation:
     [20]
    /    \
  [10]  [30]    ← Balanced! All BF = 0
```

### Hindi:
**AVL ट्री** एक स्व-संतुलन बाइनरी सर्च ट्री है जहाँ हर नोड का **बैलेंस फैक्टर** -1, 0, या +1 होता है।

**बैलेंस फैक्टर = बाएं सबट्री की ऊंचाई - दाएं सबट्री की ऊंचाई**

अगर बैलेंस फैक्टर < -1 या > 1 हो जाए, तो ट्री को **रोटेशन** से **पुनर्संतुलित** किया जाता है।

**रोटेशन के प्रकार:**
1. **लेफ्ट रोटेशन** - जब दायाँ सबट्री भारी हो
2. **राइट रोटेशन** - जब बायाँ सबट्री भारी हो
3. **लेफ्ट-राइट रोटेशन** - पहले लेफ्ट फिर राइट
4. **राइट-लेफ्ट रोटेशन** - पहले राइट फिर लेफ्ट

---

## 8. B-Tree / बी-ट्री

### English:
A **B-Tree** is a self-balancing search tree designed for systems that read and write large blocks of data (like databases and file systems).

**Properties of B-Tree of order `m`:**
1. Every node has at most `m` children
2. Every internal node (except root) has at least `⌈m/2⌉` children
3. Root has at least 2 children (if not a leaf)
4. All leaves appear at the same level
5. A non-leaf node with `k` children contains `k-1` keys

**Example: B-Tree of order 3 (2-3 Tree)**
```
Each node can have:
- Minimum 1 key, Maximum 2 keys
- Minimum 2 children, Maximum 3 children

         [20 | 40]
        /    |    \
   [10]  [25|30]  [50|60]
```

**B-Tree of order 5:**
```
Each node: Min 2 keys, Max 4 keys
           Min 3 children, Max 5 children

              [30]
             /    \
    [10 | 20]     [40 | 50 | 60]
```

**Operations:**
- **Search:** Similar to BST, but each node may have multiple keys
- **Insertion:** Insert at leaf, split if overflow
- **Deletion:** Delete and merge/redistribute if underflow

**Advantages:**
1. Balanced tree - all leaves at same level
2. Minimizes disk I/O operations
3. Good for databases and file systems
4. Efficient for large datasets

**Applications:**
- Database indexing
- File systems (NTFS, ext4)
- Multilevel indexing

### Hindi:
**बी-ट्री** एक स्व-संतुलन खोज वृक्ष है जो बड़े डेटा ब्लॉक पढ़ने और लिखने वाली प्रणालियों (जैसे डेटाबेस और फाइल सिस्टम) के लिए डिज़ाइन किया गया है।

**ऑर्डर `m` के बी-ट्री के गुण:**
1. हर नोड में अधिकतम `m` बच्चे
2. हर internal नोड (root छोड़कर) में कम से कम `⌈m/2⌉` बच्चे
3. सभी leaf एक ही स्तर पर
4. `k` बच्चों वाले नोड में `k-1` keys

**फायदे:**
1. संतुलित ट्री - सभी leaf समान स्तर पर
2. डिस्क I/O ऑपरेशन कम करता है
3. डेटाबेस और फाइल सिस्टम के लिए अच्छा

---

## Important Questions / महत्वपूर्ण प्रश्न

1. Define Tree. Explain basic terminology with example. / ट्री को परिभाषित करें। उदाहरण सहित मूल शब्दावली समझाइए।
2. What is Binary Tree? Explain its types. / बाइनरी ट्री क्या है? इसके प्रकार समझाइए।
3. Explain array and linked list representation of binary tree. / बाइनरी ट्री के ऐरे और लिंक्ड लिस्ट प्रतिनिधित्व समझाइए।
4. Explain Inorder, Preorder and Postorder traversals with example. / Inorder, Preorder और Postorder ट्रैवर्सल उदाहरण सहित समझाइए।
5. What is Threaded Binary Tree? Explain its types and advantages. / थ्रेडेड बाइनरी ट्री क्या है? इसके प्रकार और फायदे बताइए।
6. What is AVL Tree? Explain rotations with example. / AVL ट्री क्या है? रोटेशन उदाहरण सहित समझाइए।
7. Explain B-Tree with its properties. / बी-ट्री को इसके गुणों सहित समझाइए।
8. Write applications of Binary Tree. / बाइनरी ट्री के अनुप्रयोग लिखिए।
9. Construct a binary tree from given Inorder and Preorder traversals. / दिए गए Inorder और Preorder ट्रैवर्सल से बाइनरी ट्री बनाइए।
10. Explain the difference between Binary Tree and Binary Search Tree. / बाइनरी ट्री और बाइनरी सर्च ट्री में अंतर बताइए।
