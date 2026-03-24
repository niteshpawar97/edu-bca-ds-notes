# UNIT I: Stack, Queue & Data Structure Concepts
# इकाई I: स्टैक, क्यू और डेटा स्ट्रक्चर की अवधारणाएं

---

## 1. Concept of Data Structure / डेटा स्ट्रक्चर की अवधारणा

### English:
A **Data Structure** is a way of organizing, storing, and managing data in a computer so that it can be accessed and modified efficiently.

**Definition:** A data structure is a particular way of organizing data in a computer so that it can be used effectively.

**Types of Data Structures:**

```
Data Structures
├── Primitive
│   ├── Integer
│   ├── Float
│   ├── Character
│   └── Boolean
└── Non-Primitive
    ├── Linear
    │   ├── Array
    │   ├── Stack
    │   ├── Queue
    │   └── Linked List
    └── Non-Linear
        ├── Tree
        └── Graph
```

**Need for Data Structures:**
1. Data structures help in efficient data storage
2. They help in retrieval of data quickly
3. They help in manipulation of stored data
4. They optimize memory usage

### Hindi:
**डेटा स्ट्रक्चर** कंप्यूटर में डेटा को व्यवस्थित, संग्रहीत और प्रबंधित करने का एक तरीका है ताकि इसे कुशलतापूर्वक एक्सेस और संशोधित किया जा सके।

**परिभाषा:** डेटा स्ट्रक्चर कंप्यूटर में डेटा को इस तरह से व्यवस्थित करने का एक विशेष तरीका है कि उसका प्रभावी ढंग से उपयोग किया जा सके।

**डेटा स्ट्रक्चर की आवश्यकता:**
1. डेटा को कुशलतापूर्वक स्टोर करने में मदद करता है
2. डेटा को जल्दी से प्राप्त करने में मदद करता है
3. संग्रहीत डेटा में बदलाव करने में मदद करता है
4. मेमोरी का बेहतर उपयोग करता है

---

## 2. Abstract Data Type (ADT) / एब्सट्रैक्ट डेटा टाइप

### English:
An **Abstract Data Type (ADT)** is a mathematical model for data types where a data type is defined by its behavior (semantics) from the point of view of a user, specifically in terms of:
- Possible values
- Possible operations on data of this type
- Behavior of these operations

An ADT tells **WHAT** operations are to be performed but **not HOW** they will be implemented.

**Example:** Stack ADT
- **Data:** A collection of elements
- **Operations:** Push, Pop, Peek, isEmpty, isFull
- **Implementation:** Can be done using Array or Linked List (hidden from user)

### Hindi:
**एब्सट्रैक्ट डेटा टाइप (ADT)** डेटा टाइप के लिए एक गणितीय मॉडल है जहाँ डेटा टाइप को उसके व्यवहार (semantics) द्वारा परिभाषित किया जाता है:
- संभावित मान (values)
- इस प्रकार के डेटा पर संभावित ऑपरेशन
- इन ऑपरेशनों का व्यवहार

ADT बताता है कि **क्या** ऑपरेशन किए जाने हैं लेकिन **कैसे** लागू किए जाएंगे यह नहीं बताता।

---

## 3. Concept of List & Array / लिस्ट और ऐरे की अवधारणा

### English:

**List:** A list is an ordered collection of elements. Elements can be inserted, deleted, or accessed at any position.

**Array:** An array is a collection of elements of the **same data type** stored in **contiguous memory locations**.

**Properties of Array:**
1. Fixed size (static memory allocation)
2. Elements stored in contiguous memory
3. Random access using index (starts from 0)
4. Same data type elements

**Declaration:**
```c
int arr[5] = {10, 20, 30, 40, 50};
```

**Memory Representation:**
```
Index:    [0]   [1]   [2]   [3]   [4]
Values:   10    20    30    40    50
Address: 1000  1004  1008  1012  1016
```

**Types of Arrays:**
1. **One-Dimensional Array:** `int arr[5]`
2. **Two-Dimensional Array:** `int arr[3][4]` (Matrix)
3. **Multi-Dimensional Array:** `int arr[2][3][4]`

**Advantages:**
- Fast access using index - O(1)
- Simple and easy to use

**Disadvantages:**
- Fixed size - cannot grow/shrink at runtime
- Insertion and deletion are costly - O(n)
- Memory wastage if all elements are not used

### Hindi:

**लिस्ट:** लिस्ट तत्वों (elements) का एक क्रमबद्ध संग्रह है। तत्वों को किसी भी स्थान पर डाला, हटाया या एक्सेस किया जा सकता है।

**ऐरे:** ऐरे **एक ही डेटा टाइप** के तत्वों का संग्रह है जो **लगातार मेमोरी लोकेशन** में संग्रहीत होता है।

**ऐरे के गुण:**
1. निश्चित आकार (स्थैतिक मेमोरी आवंटन)
2. तत्व लगातार मेमोरी में संग्रहीत
3. इंडेक्स का उपयोग करके रैंडम एक्सेस (0 से शुरू)
4. समान डेटा टाइप के तत्व

**ऐरे के प्रकार:**
1. **एक-आयामी ऐरे (1D):** `int arr[5]`
2. **द्वि-आयामी ऐरे (2D):** `int arr[3][4]` (मैट्रिक्स)
3. **बहु-आयामी ऐरे:** `int arr[2][3][4]`

---

## 4. Introduction to Stack / स्टैक का परिचय

### English:
A **Stack** is a linear data structure that follows the **LIFO (Last In First Out)** principle. The element that is inserted last is the first one to be removed.

**Real-life examples:**
- Stack of plates
- Stack of books
- Undo operation in text editor
- Browser back button

**Stack as an Abstract Data Type:**
- **Data:** Collection of elements with a pointer called TOP
- **Operations:** Push, Pop, Peek, isEmpty, isFull

### Hindi:
**स्टैक** एक रैखिक (linear) डेटा स्ट्रक्चर है जो **LIFO (Last In First Out - अंतिम अंदर, पहले बाहर)** सिद्धांत पर काम करता है। जो तत्व सबसे अंत में डाला जाता है, वह सबसे पहले निकाला जाता है।

**वास्तविक जीवन के उदाहरण:**
- प्लेटों का ढेर
- किताबों का ढेर
- टेक्स्ट एडिटर में Undo ऑपरेशन
- ब्राउज़र का बैक बटन

---

## 5. Primitive Operations on Stack / स्टैक पर प्राथमिक ऑपरेशन

### English:

#### a) PUSH Operation (Insert element on top)
```
Algorithm PUSH(stack, top, max, item):
Step 1: IF top = max - 1 THEN
            Print "Stack Overflow"
            Return
Step 2: top = top + 1
Step 3: stack[top] = item
Step 4: Return
```

**C Code:**
```c
void push(int stack[], int *top, int max, int item) {
    if (*top == max - 1) {
        printf("Stack Overflow\n");
        return;
    }
    *top = *top + 1;
    stack[*top] = item;
}
```

#### b) POP Operation (Remove element from top)
```
Algorithm POP(stack, top):
Step 1: IF top = -1 THEN
            Print "Stack Underflow"
            Return
Step 2: item = stack[top]
Step 3: top = top - 1
Step 4: Return item
```

**C Code:**
```c
int pop(int stack[], int *top) {
    if (*top == -1) {
        printf("Stack Underflow\n");
        return -1;
    }
    int item = stack[*top];
    *top = *top - 1;
    return item;
}
```

#### c) PEEK/TOP Operation (View top element without removing)
```
Algorithm PEEK(stack, top):
Step 1: IF top = -1 THEN
            Print "Stack is Empty"
            Return
Step 2: Return stack[top]
```

#### d) isEmpty Operation
```
Algorithm isEmpty(top):
Step 1: IF top = -1 THEN Return TRUE
Step 2: ELSE Return FALSE
```

#### e) isFull Operation
```
Algorithm isFull(top, max):
Step 1: IF top = max - 1 THEN Return TRUE
Step 2: ELSE Return FALSE
```

### Hindi:

#### a) PUSH ऑपरेशन (टॉप पर तत्व डालना)
- सबसे पहले जांचें कि स्टैक भरा तो नहीं है (Overflow)
- अगर नहीं भरा, तो top को 1 बढ़ाएं
- नए तत्व को stack[top] पर रखें

#### b) POP ऑपरेशन (टॉप से तत्व हटाना)
- सबसे पहले जांचें कि स्टैक खाली तो नहीं है (Underflow)
- अगर खाली नहीं, तो stack[top] का मान लें
- top को 1 घटाएं

#### c) PEEK ऑपरेशन (टॉप तत्व देखना बिना हटाए)
- बस stack[top] का मान वापस करें

**Visual Example / दृश्य उदाहरण:**
```
Push 10, Push 20, Push 30:

   |  30  | ← TOP (index 2)
   |  20  | (index 1)
   |  10  | (index 0)
   |______|

Pop:  removes 30, TOP moves to index 1

   |      |
   |  20  | ← TOP (index 1)
   |  10  | (index 0)
   |______|
```

---

## 6. Stack Applications / स्टैक के अनुप्रयोग

### 6.1 Infix, Postfix, Prefix Expressions / इन्फिक्स, पोस्टफिक्स, प्रीफिक्स एक्सप्रेशन

### English:

**Infix:** Operator is between operands → `A + B`
**Prefix (Polish):** Operator is before operands → `+ A B`
**Postfix (Reverse Polish):** Operator is after operands → `A B +`

**Operator Precedence (highest to lowest):**
| Operator | Precedence | Associativity |
|----------|-----------|---------------|
| ^ | 3 (Highest) | Right to Left |
| *, / | 2 | Left to Right |
| +, - | 1 (Lowest) | Left to Right |

#### Infix to Postfix Conversion Algorithm:
```
Step 1: Scan the infix expression from left to right
Step 2: If operand, add to output
Step 3: If '(' push to stack
Step 4: If ')' pop from stack until '(' is found
Step 5: If operator:
        - While stack is not empty AND precedence of top
          >= precedence of current operator:
            Pop from stack and add to output
        - Push current operator to stack
Step 6: Pop all remaining operators from stack
```

**Example: Convert A + B * C to Postfix**

| Symbol | Stack | Output |
|--------|-------|--------|
| A | | A |
| + | + | A |
| B | + | A B |
| * | + * | A B |
| C | + * | A B C |
| End | | A B C * + |

**Result: A B C * +**

**Example: Convert (A + B) * (C - D) to Postfix**

| Symbol | Stack | Output |
|--------|-------|--------|
| ( | ( | |
| A | ( | A |
| + | ( + | A |
| B | ( + | A B |
| ) | | A B + |
| * | * | A B + |
| ( | * ( | A B + |
| C | * ( | A B + C |
| - | * ( - | A B + C |
| D | * ( - | A B + C D |
| ) | * | A B + C D - |
| End | | A B + C D - * |

**Result: A B + C D - ***

#### Postfix Expression Evaluation Algorithm:
```
Step 1: Scan postfix expression left to right
Step 2: If operand, push onto stack
Step 3: If operator:
        - Pop two operands from stack
        - Apply operator (second_popped OP first_popped)
        - Push result back onto stack
Step 4: Final value in stack is the result
```

**Example: Evaluate 5 3 2 * + 4 -**

| Symbol | Stack | Action |
|--------|-------|--------|
| 5 | 5 | Push |
| 3 | 5, 3 | Push |
| 2 | 5, 3, 2 | Push |
| * | 5, 6 | Pop 2,3 → 3*2=6, Push 6 |
| + | 11 | Pop 6,5 → 5+6=11, Push 11 |
| 4 | 11, 4 | Push |
| - | 7 | Pop 4,11 → 11-4=7, Push 7 |

**Result: 7**

### Hindi:

**इन्फिक्स:** ऑपरेटर ऑपरेंड के बीच में → `A + B`
**प्रीफिक्स (पोलिश):** ऑपरेटर ऑपरेंड से पहले → `+ A B`
**पोस्टफिक्स (रिवर्स पोलिश):** ऑपरेटर ऑपरेंड के बाद → `A B +`

**इन्फिक्स से पोस्टफिक्स रूपांतरण:**
1. इन्फिक्स एक्सप्रेशन को बाएं से दाएं स्कैन करें
2. अगर ऑपरेंड है, तो आउटपुट में जोड़ें
3. अगर '(' है, तो स्टैक में पुश करें
4. अगर ')' है, तो '(' मिलने तक स्टैक से पॉप करें
5. अगर ऑपरेटर है, तो प्राथमिकता (precedence) के अनुसार स्टैक से पॉप करें और वर्तमान ऑपरेटर को पुश करें

---

### 6.2 Recursion / रिकर्शन

### English:
**Recursion** is a process in which a function calls itself directly or indirectly. The stack is used internally to manage recursive function calls.

**Properties of Recursion:**
1. **Base Case:** A condition to stop recursion
2. **Recursive Case:** Function calls itself with a smaller problem
3. Each call is stored on the **call stack**

**Example: Factorial using Recursion**
```c
int factorial(int n) {
    if (n == 0 || n == 1)    // Base case
        return 1;
    return n * factorial(n - 1);  // Recursive case
}
```

**How Stack works in Recursion (factorial(4)):**
```
Call Stack:
   factorial(1) → returns 1        ← Top (resolved first)
   factorial(2) → returns 2 * 1 = 2
   factorial(3) → returns 3 * 2 = 6
   factorial(4) → returns 4 * 6 = 24  ← Bottom (called first)
```

**Example: Fibonacci Series**
```c
int fibonacci(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;
    return fibonacci(n-1) + fibonacci(n-2);
}
```

**Example: Tower of Hanoi**
```c
void towerOfHanoi(int n, char from, char to, char aux) {
    if (n == 1) {
        printf("Move disk 1 from %c to %c\n", from, to);
        return;
    }
    towerOfHanoi(n-1, from, aux, to);
    printf("Move disk %d from %c to %c\n", n, from, to);
    towerOfHanoi(n-1, aux, to, from);
}
```

### Hindi:
**रिकर्शन** एक प्रक्रिया है जिसमें कोई फ़ंक्शन स्वयं को प्रत्यक्ष या अप्रत्यक्ष रूप से कॉल करता है। रिकर्सिव फ़ंक्शन कॉल को प्रबंधित करने के लिए आंतरिक रूप से स्टैक का उपयोग किया जाता है।

**रिकर्शन के गुण:**
1. **बेस केस:** रिकर्शन को रोकने की शर्त
2. **रिकर्सिव केस:** फ़ंक्शन छोटी समस्या के साथ स्वयं को कॉल करता है
3. प्रत्येक कॉल **कॉल स्टैक** पर संग्रहीत होती है

**रिकर्शन बनाम इटरेशन:**
| रिकर्शन | इटरेशन |
|---------|--------|
| फ़ंक्शन स्वयं को कॉल करता है | लूप का उपयोग करता है |
| अधिक मेमोरी (स्टैक) लगती है | कम मेमोरी लगती है |
| कोड छोटा और सरल | कोड लंबा हो सकता है |
| Stack Overflow का खतरा | कोई ऐसा खतरा नहीं |

---

## 7. Introduction to Queue / क्यू का परिचय

### English:
A **Queue** is a linear data structure that follows the **FIFO (First In First Out)** principle. The element that is inserted first is the first one to be removed.

**Real-life examples:**
- People standing in a line at ticket counter
- Printer queue
- CPU task scheduling

**Queue as an Abstract Data Type:**
- **Data:** Collection of elements with FRONT and REAR pointers
- **Operations:** Enqueue (Insert), Dequeue (Remove), Peek, isEmpty, isFull

### Hindi:
**क्यू** एक रैखिक डेटा स्ट्रक्चर है जो **FIFO (First In First Out - पहले अंदर, पहले बाहर)** सिद्धांत पर काम करता है। जो तत्व पहले डाला जाता है, वह पहले निकाला जाता है।

**वास्तविक जीवन के उदाहरण:**
- टिकट काउंटर पर लोगों की कतार
- प्रिंटर क्यू
- CPU टास्क शेड्यूलिंग

---

## 8. Primitive Operations on Queue / क्यू पर प्राथमिक ऑपरेशन

### English:

#### a) ENQUEUE (Insert at REAR)
```
Algorithm ENQUEUE(queue, front, rear, max, item):
Step 1: IF rear = max - 1 THEN
            Print "Queue Overflow"
            Return
Step 2: IF front = -1 THEN
            front = 0
Step 3: rear = rear + 1
Step 4: queue[rear] = item
Step 5: Return
```

**C Code:**
```c
void enqueue(int queue[], int *front, int *rear, int max, int item) {
    if (*rear == max - 1) {
        printf("Queue Overflow\n");
        return;
    }
    if (*front == -1)
        *front = 0;
    *rear = *rear + 1;
    queue[*rear] = item;
}
```

#### b) DEQUEUE (Remove from FRONT)
```
Algorithm DEQUEUE(queue, front, rear):
Step 1: IF front = -1 OR front > rear THEN
            Print "Queue Underflow"
            Return
Step 2: item = queue[front]
Step 3: front = front + 1
Step 4: IF front > rear THEN
            front = -1
            rear = -1
Step 5: Return item
```

**C Code:**
```c
int dequeue(int queue[], int *front, int *rear) {
    if (*front == -1 || *front > *rear) {
        printf("Queue Underflow\n");
        return -1;
    }
    int item = queue[*front];
    *front = *front + 1;
    if (*front > *rear) {
        *front = -1;
        *rear = -1;
    }
    return item;
}
```

**Visual Example / दृश्य उदाहरण:**
```
Enqueue 10, 20, 30:

FRONT                    REAR
  ↓                       ↓
| 10 | 20 | 30 |    |    |
  [0]  [1]  [2]  [3]  [4]

Dequeue: removes 10

      FRONT              REAR
        ↓                 ↓
|    | 20 | 30 |    |    |
  [0]  [1]  [2]  [3]  [4]
```

### Hindi:
#### a) ENQUEUE (REAR पर तत्व डालना)
- पहले जांचें कि क्यू भरी तो नहीं (Overflow)
- rear को 1 बढ़ाएं और नया तत्व जोड़ें

#### b) DEQUEUE (FRONT से तत्व हटाना)
- पहले जांचें कि क्यू खाली तो नहीं (Underflow)
- front वाले तत्व को निकालें और front को 1 बढ़ाएं

---

## 9. Circular Queue / वृत्तीय क्यू (सर्कुलर क्यू)

### English:
A **Circular Queue** is a linear data structure where the last position is connected back to the first position, forming a circle. It overcomes the drawback of linear queue where space is wasted after dequeue operations.

**Problem with Linear Queue:**
After several enqueue and dequeue operations, front moves forward and the space before front is wasted even though it's empty.

**Solution:** Circular Queue uses modular arithmetic: `rear = (rear + 1) % max`

**Enqueue in Circular Queue:**
```
Algorithm:
Step 1: IF (rear + 1) % max = front THEN
            Print "Queue Full"
            Return
Step 2: IF front = -1 THEN front = 0
Step 3: rear = (rear + 1) % max
Step 4: queue[rear] = item
```

**Dequeue in Circular Queue:**
```
Algorithm:
Step 1: IF front = -1 THEN
            Print "Queue Empty"
            Return
Step 2: item = queue[front]
Step 3: IF front = rear THEN
            front = -1, rear = -1
        ELSE
            front = (front + 1) % max
Step 4: Return item
```

**Visual Example:**
```
Circular Queue (size 5):

        [0]
      /     \
   [4]       [1]
      \     /
   [3] --- [2]

FRONT → [1] = 20
         [2] = 30
REAR  → [3] = 40
         [4] = empty
         [0] = empty (can be reused!)
```

### Hindi:
**सर्कुलर क्यू** एक रैखिक डेटा स्ट्रक्चर है जहाँ अंतिम स्थान पहले स्थान से वापस जुड़ जाता है, एक वृत्त बनाता है। यह रैखिक क्यू की कमी को दूर करता है जहाँ dequeue ऑपरेशन के बाद स्थान बर्बाद हो जाता है।

**रैखिक क्यू की समस्या:** कई enqueue और dequeue ऑपरेशन के बाद, front आगे बढ़ जाता है और front से पहले का स्थान बर्बाद हो जाता है।

**समाधान:** सर्कुलर क्यू मॉड्यूलर गणित का उपयोग करता है: `rear = (rear + 1) % max`

---

## 10. Dequeue (Double Ended Queue) / डबल एंडेड क्यू

### English:
A **Dequeue (Double Ended Queue)** is a generalized version of queue where insertion and deletion can be performed from both FRONT and REAR ends.

**Types of Dequeue:**
1. **Input Restricted Dequeue:** Insertion at one end only, deletion from both ends
2. **Output Restricted Dequeue:** Deletion at one end only, insertion from both ends

**Operations:**
- Insert at Front
- Insert at Rear
- Delete from Front
- Delete from Rear

```
        ←  Delete/Insert       Delete/Insert  →
        FRONT                           REAR
          ↓                               ↓
        | 10 | 20 | 30 | 40 | 50 |
```

### Hindi:
**डबल एंडेड क्यू (Dequeue)** क्यू का एक सामान्यीकृत रूप है जहाँ FRONT और REAR दोनों सिरों से insertion और deletion किया जा सकता है।

**Dequeue के प्रकार:**
1. **इनपुट रिस्ट्रिक्टेड Dequeue:** केवल एक सिरे से insertion, दोनों सिरों से deletion
2. **आउटपुट रिस्ट्रिक्टेड Dequeue:** केवल एक सिरे से deletion, दोनों सिरों से insertion

---

## 11. Priority Queue / प्रायोरिटी क्यू

### English:
A **Priority Queue** is a special type of queue where each element has a priority associated with it. Elements with higher priority are served before elements with lower priority. If two elements have the same priority, they are served according to their order in the queue (FIFO).

**Types:**
1. **Ascending Priority Queue:** Element with smallest value has highest priority
2. **Descending Priority Queue:** Element with largest value has highest priority

**Implementation:**
- Using Array (sorted or unsorted)
- Using Linked List
- Using Heap (most efficient)

**Applications:**
- CPU Scheduling (Process with higher priority runs first)
- Dijkstra's Shortest Path Algorithm
- Huffman Coding
- Operating System task management

### Hindi:
**प्रायोरिटी क्यू** एक विशेष प्रकार की क्यू है जहाँ प्रत्येक तत्व की एक प्राथमिकता (priority) होती है। उच्च प्राथमिकता वाले तत्व पहले serve किए जाते हैं।

**प्रकार:**
1. **आरोही प्रायोरिटी क्यू:** सबसे छोटे मान वाले तत्व की सबसे अधिक प्राथमिकता
2. **अवरोही प्रायोरिटी क्यू:** सबसे बड़े मान वाले तत्व की सबसे अधिक प्राथमिकता

**अनुप्रयोग:**
- CPU शेड्यूलिंग
- डिज्कस्ट्रा का शॉर्टेस्ट पाथ एल्गोरिदम
- हफमैन कोडिंग
- ऑपरेटिंग सिस्टम टास्क प्रबंधन

---

## 12. Applications of Queue / क्यू के अनुप्रयोग

### English:
1. **CPU Scheduling:** Operating system uses queue to schedule processes
2. **Disk Scheduling:** Managing disk I/O requests
3. **Print Queue:** Managing print jobs in printer
4. **Breadth First Search (BFS):** Graph traversal algorithm uses queue
5. **Buffer Management:** Keyboard buffer, IO buffers
6. **Call Center Systems:** Managing customer calls
7. **Traffic Management:** Managing vehicles at traffic signals

### Hindi:
1. **CPU शेड्यूलिंग:** ऑपरेटिंग सिस्टम प्रक्रियाओं को शेड्यूल करने के लिए क्यू का उपयोग करता है
2. **डिस्क शेड्यूलिंग:** डिस्क I/O अनुरोधों का प्रबंधन
3. **प्रिंट क्यू:** प्रिंटर में प्रिंट जॉब का प्रबंधन
4. **BFS:** ग्राफ ट्रैवर्सल एल्गोरिदम क्यू का उपयोग करता है
5. **बफर प्रबंधन:** कीबोर्ड बफर, IO बफर
6. **कॉल सेंटर सिस्टम:** ग्राहक कॉल का प्रबंधन
7. **ट्रैफिक प्रबंधन:** ट्रैफिक सिग्नल पर वाहनों का प्रबंधन

---

## Important Questions / महत्वपूर्ण प्रश्न

1. What is a data structure? Explain its types. / डेटा स्ट्रक्चर क्या है? इसके प्रकार समझाइए।
2. What is an Abstract Data Type? Explain with example. / एब्सट्रैक्ट डेटा टाइप क्या है? उदाहरण सहित समझाइए।
3. Explain Push and Pop operations of Stack with algorithm. / स्टैक के Push और Pop ऑपरेशन एल्गोरिदम सहित समझाइए।
4. Convert the following infix to postfix: A + B * C - D / निम्नलिखित infix को postfix में बदलें।
5. What is recursion? Explain with factorial example. / रिकर्शन क्या है? Factorial उदाहरण से समझाइए।
6. Differentiate between Stack and Queue. / स्टैक और क्यू में अंतर बताइए।
7. Explain Circular Queue with algorithm. / सर्कुलर क्यू को एल्गोरिदम सहित समझाइए।
8. What is Priority Queue? Explain its types. / प्रायोरिटी क्यू क्या है? इसके प्रकार समझाइए।
9. What is Dequeue? Explain its types. / Dequeue क्या है? इसके प्रकार समझाइए।
10. Write applications of Stack and Queue. / स्टैक और क्यू के अनुप्रयोग लिखिए।
