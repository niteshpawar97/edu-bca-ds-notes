# UNIT II: Linked List / इकाई II: लिंक्ड लिस्ट

---

## 1. Introduction to Linked List / लिंक्ड लिस्ट का परिचय

### English:
A **Linked List** is a linear data structure where elements are stored in **nodes**. Each node contains:
1. **Data** - the actual value
2. **Pointer/Link** - address of the next node

Unlike arrays, linked list elements are **not stored in contiguous memory locations**. They are connected using pointers.

**Node Structure:**
```c
struct Node {
    int data;
    struct Node *next;
};
```

```
Node:
+------+------+
| Data | Next |→
+------+------+
```

**Why Linked List over Array? / ऐरे की जगह लिंक्ड लिस्ट क्यों?**

| Feature | Array | Linked List |
|---------|-------|-------------|
| Size | Fixed (Static) | Dynamic (can grow/shrink) |
| Memory | Contiguous | Non-contiguous |
| Insertion/Deletion | O(n) - costly | O(1) at beginning |
| Access | O(1) - Random access | O(n) - Sequential access |
| Memory Utilization | May waste memory | No waste (allocate as needed) |

### Hindi:
**लिंक्ड लिस्ट** एक रैखिक डेटा स्ट्रक्चर है जहाँ तत्व **नोड्स** में संग्रहीत होते हैं। प्रत्येक नोड में होता है:
1. **डेटा** - वास्तविक मान
2. **पॉइंटर/लिंक** - अगले नोड का पता (address)

ऐरे के विपरीत, लिंक्ड लिस्ट के तत्व **लगातार मेमोरी लोकेशन में संग्रहीत नहीं** होते। वे पॉइंटर्स का उपयोग करके जुड़े होते हैं।

---

## 2. Memory Representation of Linked List / लिंक्ड लिस्ट का मेमोरी प्रतिनिधित्व

### English:
In memory, each node occupies a random memory location. The `next` pointer of each node stores the address of the next node.

```
HEAD → [10 | 2000] → [20 | 3000] → [30 | 4000] → [40 | NULL]
        (1000)        (2000)        (3000)        (4000)

Memory View:
Address    Data    Next
1000       10      2000
2000       20      3000
3000       30      4000
4000       40      NULL
```

- **HEAD** is a pointer that stores the address of the first node
- The last node's `next` pointer is **NULL**, indicating end of list
- **NULL** means the pointer doesn't point to any node

### Hindi:
मेमोरी में, प्रत्येक नोड एक रैंडम मेमोरी लोकेशन पर होता है। प्रत्येक नोड का `next` पॉइंटर अगले नोड का पता संग्रहीत करता है।

- **HEAD** एक पॉइंटर है जो पहले नोड का पता संग्रहीत करता है
- अंतिम नोड का `next` पॉइंटर **NULL** होता है, जो लिस्ट के अंत को दर्शाता है

---

## 3. Operations on Linked List / लिंक्ड लिस्ट पर ऑपरेशन

### 3.1 Creation of Node / नोड बनाना

```c
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}
```

### 3.2 Insertion Operations / इंसर्शन ऑपरेशन

#### a) Insert at Beginning / शुरुआत में डालना

```
Algorithm:
Step 1: Create a new node
Step 2: Set new node's data
Step 3: Set new node's next = HEAD
Step 4: Set HEAD = new node
```

```c
void insertAtBeginning(struct Node** head, int data) {
    struct Node* newNode = createNode(data);
    newNode->next = *head;
    *head = newNode;
}
```

**Visual:**
```
Before: HEAD → [20] → [30] → NULL

Insert 10 at beginning:
newNode → [10] → [20] → [30] → NULL
HEAD = newNode

After: HEAD → [10] → [20] → [30] → NULL
```

#### b) Insert at End / अंत में डालना

```
Algorithm:
Step 1: Create a new node
Step 2: Set new node's data, next = NULL
Step 3: If list is empty, HEAD = new node, Return
Step 4: Traverse to last node
Step 5: Set last node's next = new node
```

```c
void insertAtEnd(struct Node** head, int data) {
    struct Node* newNode = createNode(data);
    if (*head == NULL) {
        *head = newNode;
        return;
    }
    struct Node* temp = *head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
}
```

#### c) Insert at Specific Position / किसी विशेष स्थान पर डालना

```c
void insertAtPosition(struct Node** head, int data, int pos) {
    struct Node* newNode = createNode(data);
    if (pos == 1) {
        newNode->next = *head;
        *head = newNode;
        return;
    }
    struct Node* temp = *head;
    for (int i = 1; i < pos - 1 && temp != NULL; i++) {
        temp = temp->next;
    }
    if (temp == NULL) {
        printf("Position out of range\n");
        return;
    }
    newNode->next = temp->next;
    temp->next = newNode;
}
```

### 3.3 Deletion Operations / डिलीशन ऑपरेशन

#### a) Delete from Beginning / शुरुआत से हटाना

```
Algorithm:
Step 1: If HEAD = NULL, print "List Empty", Return
Step 2: Set temp = HEAD
Step 3: Set HEAD = HEAD->next
Step 4: Free(temp)
```

```c
void deleteFromBeginning(struct Node** head) {
    if (*head == NULL) {
        printf("List is empty\n");
        return;
    }
    struct Node* temp = *head;
    *head = (*head)->next;
    free(temp);
}
```

#### b) Delete from End / अंत से हटाना

```c
void deleteFromEnd(struct Node** head) {
    if (*head == NULL) {
        printf("List is empty\n");
        return;
    }
    if ((*head)->next == NULL) {
        free(*head);
        *head = NULL;
        return;
    }
    struct Node* temp = *head;
    while (temp->next->next != NULL) {
        temp = temp->next;
    }
    free(temp->next);
    temp->next = NULL;
}
```

#### c) Delete a Specific Node / किसी विशेष नोड को हटाना

```c
void deleteNode(struct Node** head, int key) {
    struct Node* temp = *head;

    // If head node holds the key
    if (temp != NULL && temp->data == key) {
        *head = temp->next;
        free(temp);
        return;
    }

    // Search for the key
    struct Node* prev = NULL;
    while (temp != NULL && temp->data != key) {
        prev = temp;
        temp = temp->next;
    }

    if (temp == NULL) {
        printf("Key not found\n");
        return;
    }

    prev->next = temp->next;
    free(temp);
}
```

### 3.4 Traversal / ट्रैवर्सल (सभी नोड्स को विज़िट करना)

```c
void traverse(struct Node* head) {
    struct Node* temp = head;
    while (temp != NULL) {
        printf("%d → ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}
```

### 3.5 Search / सर्च (खोजना)

```c
int search(struct Node* head, int key) {
    struct Node* temp = head;
    int position = 1;
    while (temp != NULL) {
        if (temp->data == key)
            return position;
        temp = temp->next;
        position++;
    }
    return -1;  // Not found
}
```

### Hindi:
**इंसर्शन** (डालना) तीन प्रकार से:
1. शुरुआत में - नया नोड बनाएं, उसका next = HEAD, फिर HEAD = नया नोड
2. अंत में - लिस्ट के अंत तक जाएं, अंतिम नोड का next = नया नोड
3. किसी स्थान पर - उस स्थान तक जाएं, नोड को बीच में जोड़ें

**डिलीशन** (हटाना) तीन प्रकार से:
1. शुरुआत से - HEAD को अगले नोड पर ले जाएं, पुराने पहले नोड को free करें
2. अंत से - दूसरे अंतिम नोड तक जाएं, उसका next = NULL, अंतिम नोड free करें
3. किसी विशेष नोड को - उस नोड को खोजें, पिछले नोड का next बदलें, नोड free करें

---

## 4. Linked List Representation of Stack / स्टैक का लिंक्ड लिस्ट प्रतिनिधित्व

### English:
Stack can be implemented using linked list where:
- **TOP** is the HEAD of linked list
- **PUSH** = Insert at beginning
- **POP** = Delete from beginning

**Advantage:** No stack overflow (dynamic memory)

```c
struct Node* top = NULL;

// Push
void push(int data) {
    struct Node* newNode = createNode(data);
    newNode->next = top;
    top = newNode;
}

// Pop
int pop() {
    if (top == NULL) {
        printf("Stack Underflow\n");
        return -1;
    }
    struct Node* temp = top;
    int data = temp->data;
    top = top->next;
    free(temp);
    return data;
}
```

```
Push 10, 20, 30:

TOP → [30] → [20] → [10] → NULL

Pop: removes 30
TOP → [20] → [10] → NULL
```

### Hindi:
स्टैक को लिंक्ड लिस्ट से लागू किया जा सकता है:
- **TOP** लिंक्ड लिस्ट का HEAD है
- **PUSH** = शुरुआत में डालना
- **POP** = शुरुआत से हटाना
- **फायदा:** Stack Overflow नहीं होता (डायनेमिक मेमोरी)

---

## 5. Linked List Representation of Queue / क्यू का लिंक्ड लिस्ट प्रतिनिधित्व

### English:
Queue can be implemented using linked list where:
- **FRONT** = HEAD of linked list (Dequeue from here)
- **REAR** = TAIL of linked list (Enqueue here)

```c
struct Node *front = NULL, *rear = NULL;

// Enqueue
void enqueue(int data) {
    struct Node* newNode = createNode(data);
    if (rear == NULL) {
        front = rear = newNode;
        return;
    }
    rear->next = newNode;
    rear = newNode;
}

// Dequeue
int dequeue() {
    if (front == NULL) {
        printf("Queue Underflow\n");
        return -1;
    }
    struct Node* temp = front;
    int data = temp->data;
    front = front->next;
    if (front == NULL)
        rear = NULL;
    free(temp);
    return data;
}
```

```
Enqueue 10, 20, 30:
FRONT → [10] → [20] → [30] ← REAR
                              ↓
                             NULL

Dequeue: removes 10
FRONT → [20] → [30] ← REAR
```

### Hindi:
क्यू को लिंक्ड लिस्ट से लागू किया जा सकता है:
- **FRONT** = लिंक्ड लिस्ट का HEAD (यहाँ से Dequeue)
- **REAR** = लिंक्ड लिस्ट का TAIL (यहाँ Enqueue)

---

## 6. Header Nodes / हेडर नोड्स

### English:
A **Header Node** is a special node at the beginning of the linked list that does not contain actual data. It contains metadata about the list (like count of nodes).

**Types:**
1. **Grounded Header Linked List:** Last node's next = NULL
2. **Circular Header Linked List:** Last node's next = Header node

```
Header Linked List:
HEADER → [count=3] → [10] → [20] → [30] → NULL
```

**Advantages:**
- Easy to maintain count of nodes
- Simplifies insertion and deletion at beginning
- No special case for empty list

### Hindi:
**हेडर नोड** लिंक्ड लिस्ट की शुरुआत में एक विशेष नोड है जिसमें वास्तविक डेटा नहीं होता। इसमें लिस्ट के बारे में metadata (जैसे नोड्स की गिनती) होता है।

**प्रकार:**
1. **ग्राउंडेड हेडर लिंक्ड लिस्ट:** अंतिम नोड का next = NULL
2. **सर्कुलर हेडर लिंक्ड लिस्ट:** अंतिम नोड का next = हेडर नोड

**फायदे:**
- नोड्स की गिनती बनाए रखना आसान
- शुरुआत में insertion और deletion सरल
- खाली लिस्ट के लिए कोई विशेष केस नहीं

---

## 7. Types of Linked List / लिंक्ड लिस्ट के प्रकार

### 7.1 Singly Linked List / सिंगली लिंक्ड लिस्ट

Already covered above. Each node has one pointer (next).
ऊपर पहले ही कवर किया गया। प्रत्येक नोड में एक पॉइंटर (next) होता है।

```
HEAD → [10|→] → [20|→] → [30|→] → NULL
```

---

### 7.2 Doubly Linked List / डबली लिंक्ड लिस्ट

### English:
A **Doubly Linked List** is a linked list where each node has **two pointers**:
1. **prev** - points to previous node
2. **next** - points to next node

**Node Structure:**
```c
struct DNode {
    int data;
    struct DNode *prev;
    struct DNode *next;
};
```

```
Node:
+------+------+------+
| Prev | Data | Next |
+------+------+------+

Doubly Linked List:
NULL ← [10] ⇄ [20] ⇄ [30] ⇄ [40] → NULL
        ↑                        ↑
       HEAD                    TAIL
```

**Advantages over Singly Linked List:**
1. Can traverse in both directions (forward and backward)
2. Deletion is easier if pointer to the node is given
3. Can quickly insert before a given node

**Disadvantages:**
1. Extra memory for prev pointer
2. All operations require extra pointer (prev) to be maintained

**Insertion at Beginning:**
```c
void insertAtBeginning(struct DNode** head, int data) {
    struct DNode* newNode = (struct DNode*)malloc(sizeof(struct DNode));
    newNode->data = data;
    newNode->prev = NULL;
    newNode->next = *head;
    if (*head != NULL)
        (*head)->prev = newNode;
    *head = newNode;
}
```

**Deletion of a Node:**
```c
void deleteNode(struct DNode** head, struct DNode* del) {
    if (*head == del)
        *head = del->next;
    if (del->next != NULL)
        del->next->prev = del->prev;
    if (del->prev != NULL)
        del->prev->next = del->next;
    free(del);
}
```

### Hindi:
**डबली लिंक्ड लिस्ट** एक लिंक्ड लिस्ट है जहाँ प्रत्येक नोड में **दो पॉइंटर** होते हैं:
1. **prev** - पिछले नोड की ओर इंगित करता है
2. **next** - अगले नोड की ओर इंगित करता है

**सिंगली लिंक्ड लिस्ट पर फायदे:**
1. दोनों दिशाओं में ट्रैवर्स कर सकते हैं (आगे और पीछे)
2. अगर नोड का पॉइंटर दिया गया हो तो deletion आसान है
3. किसी दिए गए नोड से पहले जल्दी insert कर सकते हैं

**नुकसान:**
1. prev पॉइंटर के लिए अतिरिक्त मेमोरी
2. सभी ऑपरेशन में अतिरिक्त पॉइंटर (prev) को maintain करना होता है

---

### 7.3 Circular Linked List / सर्कुलर लिंक्ड लिस्ट

### English:
A **Circular Linked List** is a linked list where the last node points back to the first node instead of NULL.

**Types:**
1. **Circular Singly Linked List:** Last node's next → First node
2. **Circular Doubly Linked List:** Last node's next → First node AND First node's prev → Last node

```
Circular Singly Linked List:
HEAD → [10] → [20] → [30] → [40] ──┐
        ↑                            |
        └────────────────────────────┘

Circular Doubly Linked List:
   ┌──────────────────────────────────┐
   ↓                                  |
  [10] ⇄ [20] ⇄ [30] ⇄ [40] ────────┘
   ↑                        ↑
   └────────────────────────┘
```

**Insertion at End (Circular Singly):**
```c
void insertAtEnd(struct Node** head, int data) {
    struct Node* newNode = createNode(data);
    if (*head == NULL) {
        *head = newNode;
        newNode->next = *head;
        return;
    }
    struct Node* temp = *head;
    while (temp->next != *head) {
        temp = temp->next;
    }
    temp->next = newNode;
    newNode->next = *head;
}
```

**Traversal (Circular):**
```c
void traverse(struct Node* head) {
    if (head == NULL) return;
    struct Node* temp = head;
    do {
        printf("%d → ", temp->data);
        temp = temp->next;
    } while (temp != head);
    printf("(back to head)\n");
}
```

**Advantages:**
1. Can traverse the whole list from any node
2. Useful for round-robin scheduling
3. No NULL pointer - saves from NULL pointer errors
4. Implementation of circular queue is easy

### Hindi:
**सर्कुलर लिंक्ड लिस्ट** एक लिंक्ड लिस्ट है जहाँ अंतिम नोड NULL की जगह पहले नोड की ओर इंगित करता है।

**फायदे:**
1. किसी भी नोड से पूरी लिस्ट ट्रैवर्स कर सकते हैं
2. राउंड-रॉबिन शेड्यूलिंग के लिए उपयोगी
3. कोई NULL पॉइंटर नहीं
4. सर्कुलर क्यू का implementation आसान

---

## 8. Applications of Linked List / लिंक्ड लिस्ट के अनुप्रयोग

### English:
1. **Dynamic Memory Allocation:** Memory is allocated as needed
2. **Implementation of Stack and Queue:** Using linked list
3. **Polynomial Representation:** Each term = one node (coefficient, exponent, next)
4. **Sparse Matrix Representation:** Only non-zero elements stored
5. **Music Player Playlist:** Songs connected in a circular linked list (next/previous song)
6. **Browser History:** Doubly linked list (back/forward navigation)
7. **Undo/Redo Functionality:** Using doubly linked list
8. **Operating System:** Process management, memory management
9. **Hash Table Chaining:** Collision handling using linked list
10. **Graph Adjacency List:** Representing graph using linked lists

**Example - Polynomial Representation:**
```
P(x) = 5x³ + 4x² + 2x + 1

HEAD → [5|3|→] → [4|2|→] → [2|1|→] → [1|0|NULL]
       coeff exp   coeff exp   coeff exp   coeff exp
```

### Hindi:
1. **डायनेमिक मेमोरी आवंटन:** आवश्यकतानुसार मेमोरी आवंटित होती है
2. **स्टैक और क्यू का implementation:** लिंक्ड लिस्ट का उपयोग करके
3. **बहुपद (Polynomial) प्रतिनिधित्व:** प्रत्येक पद = एक नोड
4. **विरल मैट्रिक्स (Sparse Matrix):** केवल गैर-शून्य तत्व संग्रहीत
5. **म्यूजिक प्लेयर प्लेलिस्ट:** सर्कुलर लिंक्ड लिस्ट में गाने जुड़े होते हैं
6. **ब्राउज़र हिस्ट्री:** डबली लिंक्ड लिस्ट (बैक/फॉरवर्ड)
7. **Undo/Redo:** डबली लिंक्ड लिस्ट का उपयोग
8. **ऑपरेटिंग सिस्टम:** प्रक्रिया प्रबंधन, मेमोरी प्रबंधन
9. **हैश टेबल चेनिंग:** टक्कर (collision) handling
10. **ग्राफ एडजेसेंसी लिस्ट:** ग्राफ प्रतिनिधित्व

---

## Comparison of All Linked List Types / सभी लिंक्ड लिस्ट प्रकारों की तुलना

| Feature | Singly | Doubly | Circular |
|---------|--------|--------|----------|
| Pointers per node | 1 (next) | 2 (prev, next) | 1 or 2 |
| Traversal | Forward only | Both directions | Continuous loop |
| Memory | Less | More | Same as singly/doubly |
| Last node points to | NULL | NULL | First node |
| Deletion with pointer | Need previous node | Direct deletion | Need previous node |
| Insertion before node | O(n) | O(1) | O(n) |

---

## Important Questions / महत्वपूर्ण प्रश्न

1. What is Linked List? Explain its advantages over array. / लिंक्ड लिस्ट क्या है? ऐरे पर इसके फायदे बताइए।
2. Explain insertion and deletion operations in singly linked list. / सिंगली लिंक्ड लिस्ट में इंसर्शन और डिलीशन ऑपरेशन समझाइए।
3. How can Stack be implemented using Linked List? / स्टैक को लिंक्ड लिस्ट से कैसे लागू किया जा सकता है?
4. Explain Doubly Linked List with diagram. / डबली लिंक्ड लिस्ट को चित्र सहित समझाइए।
5. What is Circular Linked List? Write insertion algorithm. / सर्कुलर लिंक्ड लिस्ट क्या है? इंसर्शन एल्गोरिदम लिखिए।
6. Compare Singly, Doubly and Circular Linked List. / सिंगली, डबली और सर्कुलर लिंक्ड लिस्ट की तुलना करें।
7. What is Header Node? Explain its types and advantages. / हेडर नोड क्या है? इसके प्रकार और फायदे बताइए।
8. Write applications of Linked List. / लिंक्ड लिस्ट के अनुप्रयोग लिखिए।
9. How can Queue be implemented using Linked List? / क्यू को लिंक्ड लिस्ट से कैसे लागू किया जा सकता है?
10. Explain memory representation of Linked List. / लिंक्ड लिस्ट का मेमोरी प्रतिनिधित्व समझाइए।
