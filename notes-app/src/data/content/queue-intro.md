## Queue — FIFO Wala Data Structure

### Queue Kya Hai?

**Queue** ek linear data structure hai jo **FIFO (First In, First Out)** principle pe kaam karta hai — jo pehle aaya wo pehle jaayega!

**Ek Line Me Samjho:** Queue = Line me lagna — pehle aaya, pehle gaya!

> Socho Aise — Movie ki ticket counter ki line socho. Jo pehle line me laga wo pehle ticket lega. Jo baad me aaya wo baad me lega. Beech se koi nahi ghus sakta. Yehi Queue hai!

---

### Queue Ka Diagram

```
  Enqueue (peeche se daalo)                    Dequeue (aage se nikalo)
         ↓                                            ↓
  ┌──────┬──────┬──────┬──────┬──────┐
  │  10  │  20  │  30  │  40  │  50  │
  └──────┴──────┴──────┴──────┴──────┘
     ↑                            ↑
   FRONT                        REAR
  (yahan se nikalo)        (yahan se daalo)
```

**2 Important Pointers:**
- **FRONT** — Aage wala end, jahan se element nikalte hain
- **REAR** — Peeche wala end, jahan se element dalte hain

---

### Stack vs Queue — Farak Samjho

| Point | Stack | Queue |
|-------|-------|-------|
| Principle | LIFO (Last In First Out) | FIFO (First In First Out) |
| Example | Plates ka stack | Ticket ki line |
| Insert kahan? | TOP se (upar se) | REAR se (peeche se) |
| Delete kahan? | TOP se (upar se) | FRONT se (aage se) |

---

### Queue Operations with C Code

### a) Enqueue — Element Daalo (REAR se)

```
Algorithm ENQUEUE:
Step 1: Agar rear == max-1 → "Queue Overflow!" (jagah nahi)
Step 2: Agar front == -1 → front = 0 (pehla element aa raha hai)
Step 3: rear = rear + 1
Step 4: queue[rear] = item
```

```c
void enqueue(int queue[], int *front, int *rear, int max, int item) {
    if (*rear == max - 1) {
        printf("Queue Overflow!\n");   // Full hai bhai!
        return;
    }
    if (*front == -1) *front = 0;      // Pehla element hai
    *rear = *rear + 1;                  // Rear aage badhao
    queue[*rear] = item;                // Element daalo
    printf("%d enqueued!\n", item);
}
```

### b) Dequeue — Element Nikalo (FRONT se)

```
Algorithm DEQUEUE:
Step 1: Agar front == -1 ya front > rear → "Queue Underflow!" (khaali hai)
Step 2: item = queue[front]
Step 3: front = front + 1
Step 4: Agar front > rear → reset karo: front = -1, rear = -1
Step 5: Return item
```

```c
int dequeue(int queue[], int *front, int *rear) {
    if (*front == -1 || *front > *rear) {
        printf("Queue Underflow!\n");   // Khaali hai bhai!
        return -1;
    }
    int item = queue[*front];           // Aage wala element uthao
    *front = *front + 1;                // Front aage badhao
    if (*front > *rear) {               // Sab nikal gaye?
        *front = -1;                    // Reset karo
        *rear = -1;
    }
    return item;
}
```

### Visual Example — Enqueue 10, 20, 30 phir Dequeue:

```
Enqueue 10:     [10]              FRONT=0, REAR=0
Enqueue 20:     [10] [20]         FRONT=0, REAR=1
Enqueue 30:     [10] [20] [30]    FRONT=0, REAR=2

Dequeue:        [  ] [20] [30]    10 nikla!  FRONT=1, REAR=2
Dequeue:        [  ] [  ] [30]    20 nikla!  FRONT=2, REAR=2
```

---

## Circular Queue — Linear Queue Ki Problem Ka Solution

### Problem Kya Hai Linear Queue Me?

```
Linear Queue me dequeue ke baad aage ki jagah waste ho jaati hai:

[  ] [  ] [  ] [40] [50]    ← FRONT=3, REAR=4
  ↑   ↑   ↑
  Ye jagah waste ho gayi! Dobara use nahi ho sakti!
  REAR max pe hai toh "Overflow" bolega, jabki jagah hai!
```

### Circular Queue Ka Solution!

Circular Queue me **last position ke baad wapas first position pe aa jaate hain** — jaise ek circle!

**Formula:** `rear = (rear + 1) % max`

```
        [0]
       /     \
    [4]       [1]
       \     /
    [3] --- [2]

Jab REAR index 4 (last) pe hai aur index 0 khaali hai,
toh naya element index 0 pe chala jaayega!
```

> Socho Aise — Merry-go-round (jhula) socho. Jab aakhri seat tak pahuch jaao toh wapas pehli seat pe aa jaate ho. Circular Queue bhi aise hi kaam karta hai!

### Circular Queue Me Formulas:

| Operation | Formula |
|-----------|---------|
| Enqueue (REAR aage badhao) | `rear = (rear + 1) % max` |
| Dequeue (FRONT aage badhao) | `front = (front + 1) % max` |
| Full condition | `(rear + 1) % max == front` |
| Empty condition | `front == -1` |

> Yaad Rakho — Circular Queue me `%` (modulo) operator hi asli hero hai. Ye ensure karta hai ki index boundary ke baad wapas 0 pe aa jaaye.

---

## Deque (Double Ended Queue) — Dono Taraf Se Kaam

### Deque Kya Hai?

**Deque** (pronounced "deck") me tum **dono ends** se insert aur delete kar sakte ho — aage se bhi, peeche se bhi!

```
  Insert/Delete ← [10] [20] [30] [40] → Insert/Delete
                   ↑                ↑
                 FRONT             REAR
```

**Ek Line Me Samjho:** Deque = Dono taraf se daalo, dono taraf se nikalo!

### Deque Ke 2 Types:

| Type | Insert | Delete |
|------|--------|--------|
| **Input Restricted Deque** | Sirf ek end se insert | Dono ends se delete |
| **Output Restricted Deque** | Dono ends se insert | Sirf ek end se delete |

> Socho Aise — Normal Queue = ek darwaze se enter, dusre se exit. Deque = dono darwazon se enter bhi kar sakte ho aur exit bhi!

---

## Priority Queue — Sabse Important Pehle!

### Priority Queue Kya Hai?

Normal Queue me jo pehle aaya wo pehle jaata hai. Par **Priority Queue** me har element ki ek **priority** hoti hai — **jis ki priority zyada, wo pehle jaayega**, chahe wo baad me aaya ho!

**Ek Line Me Samjho:** Priority Queue = VIP system — priority ke hisaab se serve hoga, na ki order ke!

> Socho Aise — Hospital ka Emergency Room socho. Agar ek normal bukhar wala patient pehle aaya aur uske baad ek heart attack wala aaya — toh heart attack wale ko **pehle treat karenge** kyunki uski priority zyada hai. Yehi Priority Queue hai!

### Priority Queue Ke 2 Types:

| Type | Highest Priority Kiski? | Example |
|------|------------------------|---------|
| **Ascending Priority Queue** | **Sabse chhoti value** ki priority sabse zyada | Min Heap |
| **Descending Priority Queue** | **Sabse badi value** ki priority sabse zyada | Max Heap |

### Priority Queue Kahan Use Hota Hai?

| Application | Kaise? |
|-------------|--------|
| **CPU Scheduling** | OS decide karta hai kaunsa process pehle chalega |
| **Dijkstra's Algorithm** | Shortest path finding me |
| **Huffman Coding** | Data compression me |
| **Print Queue** | High priority print jobs pehle |

---

### Sab Queues Ka Comparison — Ek Nazar Me

| Queue Type | Insert | Delete | Special Baat |
|------------|--------|--------|-------------|
| **Simple Queue** | REAR se | FRONT se | FIFO — simple line |
| **Circular Queue** | REAR (circular) | FRONT (circular) | Jagah waste nahi hoti |
| **Deque** | Dono ends | Dono ends | Most flexible |
| **Priority Queue** | Normal | Priority ke hisaab se | VIP system |

> Tip — Exam me agar "Types of Queue" ka question aaye toh ye 4 types likho — Simple, Circular, Deque, Priority. Har ek ka ek diagram aur ek real life example do. Marks pakke!

> Yaad Rakho — Simple Queue me space waste hoti hai (isliye Circular Queue aaya). Normal Queue me ek taraf se hi kaam hota hai (isliye Deque aaya). Normal Queue me sab equal hain (isliye Priority Queue aaya). Har naya type pehle ki ek problem solve karta hai!
