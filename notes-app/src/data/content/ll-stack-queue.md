## Stack using Linked List — Linked List se Stack banao!

Pehle hum Array se Stack banate the yaad hai? Usme ek problem thi — **size fix** tha. Array full hua toh **Stack Overflow**!

Ab Linked List se Stack banayenge toh? **Dynamic memory** hai bhai — jab chahein push karo, koi overflow nahi!

> Socho Aise — Array Stack = thali me limited jagah (thali bhar gayi toh nahi rakh sakte). Linked List Stack = buffet counter (jitna chahein utna rakho, jagah khatam nahi hogi)!

---

### Stack kaise kaam karta hai? — LIFO (Last In, First Out)

Stack me **TOP** pointer hota hai. Linked List me **HEAD** hi TOP ka kaam karta hai.

```
Push 10, 20, 30:

Step 1: Push 10    TOP → [10] → NULL

Step 2: Push 20    TOP → [20] → [10] → NULL

Step 3: Push 30    TOP → [30] → [20] → [10] → NULL
                    ↑
               Ye sabse last aaya,
               ye sabse pehle niklega (LIFO!)
```

> Yaad Rakho — Push = Insert at Beginning, Pop = Delete from Beginning. Bas itna hi hai!

---

### Push Operation — Stack me daalna

Push matlab naya node **TOP pe** add karna (Insert at Beginning jaisa hi hai!)

### Steps:
1. Naya node banao
2. Data daalo
3. Naye node ka `next` = current TOP
4. TOP = naya node

```c
struct Node* top = NULL;   // Initially stack khaali hai

void push(int data) {
    // Step 1-2: Naya node banao, data daalo
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;

    // Step 3: Naye node ka next = purana top
    newNode->next = top;

    // Step 4: Top update karo
    top = newNode;

    printf("%d pushed to stack!\n", data);
}
```

---

### Pop Operation — Stack se nikalna

Pop matlab TOP wala node **nikalo** aur uska data return karo (Delete from Beginning jaisa!)

### Steps:
1. Check karo stack khaali toh nahi (**Underflow** check)
2. `temp` me TOP save karo
3. Data nikal lo
4. TOP ko aage badhao
5. `temp` free karo

```c
int pop() {
    // Underflow check
    if (top == NULL) {
        printf("Stack Underflow! Stack khaali hai!\n");
        return -1;
    }

    struct Node* temp = top;         // TOP save karo
    int data = temp->data;           // Data nikal lo
    top = top->next;                 // TOP aage badhao
    free(temp);                       // Memory free karo
    return data;
}
```

> Example — Stack: TOP → [30] → [20] → [10] → NULL. Pop kiya toh 30 milega, ab stack: TOP → [20] → [10] → NULL

---

### Peek Operation — Sirf dekhna hai, nikalna nahi

```c
int peek() {
    if (top == NULL) {
        printf("Stack khaali hai!\n");
        return -1;
    }
    return top->data;   // Sirf data return karo, hatao mat!
}
```

---

### Array Stack vs Linked List Stack

| Feature | Array Stack | Linked List Stack |
|---------|------------|-------------------|
| Size | Fixed | Dynamic (unlimited) |
| Overflow | Ho sakta hai | Nahi hoga (jab tak memory hai) |
| Extra memory | Nahi | Har node me pointer ka space |
| Speed | Thoda faster (cache friendly) | Thoda slower |

> Tip — Exam me puche "Advantage of LL Stack over Array Stack" toh likho: **No overflow, dynamic size, memory efficient** (sirf utni memory use jitne elements hain).

---

## Queue using Linked List — Linked List se Queue banao!

Queue ka rule hai — **FIFO** (First In, First Out). Pehle aaya, pehle jaayega!

Queue me do pointers chahiye:
- **FRONT** (HEAD) — yahan se nikaalte hain (Dequeue)
- **REAR** (TAIL) — yahan se daalte hain (Enqueue)

```
Enqueue 10, 20, 30:

Step 1: Enqueue 10    FRONT → [10] ← REAR

Step 2: Enqueue 20    FRONT → [10] → [20] ← REAR

Step 3: Enqueue 30    FRONT → [10] → [20] → [30] ← REAR
                        ↑                       ↑
                   pehle ye niklega        last me ye aaya
```

> Socho Aise — Queue = movie ticket ki line. Jo pehle aaya wo pehle ticket lega (FRONT se), naye log peeche (REAR pe) lagte hain!

---

### Enqueue Operation — Queue me daalna

Enqueue matlab naya node **REAR pe** add karna (Insert at End jaisa!)

### Steps:
1. Naya node banao, data daalo, next = NULL
2. Agar queue khaali hai → FRONT aur REAR dono = naya node
3. Warna REAR ka next = naya node, phir REAR = naya node

```c
struct Node *front = NULL, *rear = NULL;

void enqueue(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;

    // Agar queue khaali hai
    if (rear == NULL) {
        front = rear = newNode;
        printf("%d enqueued!\n", data);
        return;
    }

    // REAR ke baad add karo
    rear->next = newNode;
    rear = newNode;
    printf("%d enqueued!\n", data);
}
```

---

### Dequeue Operation — Queue se nikalna

Dequeue matlab FRONT wala node **nikalo** (Delete from Beginning jaisa!)

### Steps:
1. Check karo queue khaali toh nahi (**Underflow** check)
2. `temp` me FRONT save karo
3. Data nikal lo
4. FRONT aage badhao
5. Agar FRONT NULL ho gaya → REAR bhi NULL karo (queue khaali ho gayi)
6. `temp` free karo

```c
int dequeue() {
    // Underflow check
    if (front == NULL) {
        printf("Queue Underflow! Queue khaali hai!\n");
        return -1;
    }

    struct Node* temp = front;
    int data = temp->data;
    front = front->next;

    // Agar queue khaali ho gayi
    if (front == NULL) {
        rear = NULL;
    }

    free(temp);
    return data;
}
```

> Yaad Rakho — Dequeue ke baad agar FRONT == NULL ho jaaye, toh REAR bhi NULL karna mat bhoolna! Nahi toh REAR dangling pointer ban jaayega.

> Example — Queue: FRONT → [10] → [20] → [30] ← REAR. Dequeue kiya → 10 mila. Ab: FRONT → [20] → [30] ← REAR

---

### Array Queue vs Linked List Queue

| Feature | Array Queue | Linked List Queue |
|---------|------------|-------------------|
| Size | Fixed | Dynamic |
| Overflow | Ho sakta hai | Nahi hoga |
| Front/Rear | Circular trick chahiye | Simple FRONT/REAR pointers |
| Memory | Waste ho sakti hai | Efficient |

---

## Quick Mapping — Kya kahan se match karta hai?

```
┌──────────────────────────────────────────────┐
│  Stack Operation  │  Linked List Operation    │
├──────────────────────────────────────────────┤
│  Push             │  Insert at Beginning      │
│  Pop              │  Delete from Beginning    │
│  Peek             │  Access HEAD data         │
├──────────────────────────────────────────────┤
│  Queue Operation  │  Linked List Operation    │
├──────────────────────────────────────────────┤
│  Enqueue          │  Insert at End (REAR)     │
│  Dequeue          │  Delete from Beginning    │
│  Front            │  Access HEAD data         │
└──────────────────────────────────────────────┘
```

> Tip — Agar ye mapping yaad hai toh Stack/Queue ka LL implementation khud likh sakte ho bina ratta maare!

**Ek Line Me Samjho:** Stack = push/pop at HEAD (LIFO), Queue = enqueue at REAR + dequeue at FRONT (FIFO) — dono me Linked List use karo toh size ki tension nahi!
