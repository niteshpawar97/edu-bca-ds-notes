## Circular Linked List (CLL) — Gol-gol ghoomne wali list!

Normal Linked List me last node ka next kya hota hai? **NULL** — matlab chain khatam.

Par **Circular Linked List** me last node ka next **wapas first node** ki taraf point karta hai! Matlab chain kabhi khatam hi nahi hoti — gol-gol ghoomti rehti hai!

```
Normal LL:     [10] → [20] → [30] → NULL  (Khatam!)

Circular LL:   [10] → [20] → [30] ──┐
                ↑                     |
                └─────────────────────┘   (Wapas shuru pe!)
```

> Socho Aise — Normal LL = seedhi sadak (ek end hai). Circular LL = roundabout / gol chakkar (ghoomte raho, kabhi end nahi)!

**Ek Line Me Samjho:** Circular LL me last node NULL ki jagah first node ki taraf point karta hai — ek circle ban jaata hai!

---

## CLL kahan use hota hai? — Real Life Examples

1. **Music Player** — playlist khatam hone ke baad wapas pehle gaane pe
2. **Round Robin Scheduling** — OS me har process ko baari-baari chance dena
3. **Multiplayer Game** — Player 1 → Player 2 → Player 3 → wapas Player 1
4. **Traffic Light** — Red → Yellow → Green → wapas Red

> Socho Aise — Ludo me 4 players hain. Player 4 ke baad wapas Player 1 ki baari — ye Circular Linked List hai!

---

## Node Structure — Same as Singly LL

```c
struct Node {
    int data;
    struct Node *next;    // Last node me ye HEAD ki taraf point karega
};
```

> Yaad Rakho — CLL ka node structure Singly LL jaisa hi hai! Fark sirf ye hai ki last node ka next = HEAD (NULL nahi).

---

## Insert at End — Aakhir me daalana

Ye CLL ka sabse common operation hai.

### Steps:
1. Naya node banao
2. Agar list **khaali** hai → naya node hi HEAD banega, aur `next = khud` (apne aap ki taraf point karega!)
3. Warna last node tak chalo (jiska `next == HEAD`)
4. Last ka next = naya node
5. Naye node ka next = HEAD (circle complete!)

```
Khaali list me insert 10:

    ┌───┐
    │10 │──→ (khud ki taraf)
    └───┘
    HEAD

Insert 20:
    HEAD → [10] → [20] ──┐
            ↑              |
            └──────────────┘

Insert 30:
    HEAD → [10] → [20] → [30] ──┐
            ↑                     |
            └─────────────────────┘
```

### C Code:
```c
void insertAtEnd(struct Node** head, int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;

    // Agar list khaali hai
    if (*head == NULL) {
        *head = newNode;
        newNode->next = *head;     // Apne aap ki taraf point!
        return;
    }

    // Last node tak chalo (jiska next == HEAD)
    struct Node* temp = *head;
    while (temp->next != *head) {
        temp = temp->next;
    }

    // Insert karo
    temp->next = newNode;          // Purane last ka next = naya node
    newNode->next = *head;         // Naye node ka next = HEAD (circle!)
}
```

> Yaad Rakho — CLL me last node woh hai jiska `next == HEAD` (NULL nahi!). Ye sabse important fark hai Singly LL se.

---

## Insert at Beginning — Shuru me daalana

### Steps:
1. Naya node banao, data daalo
2. Agar list khaali → same as above
3. Last node tak chalo
4. `newNode->next = HEAD`
5. `last->next = newNode` (last ab naye node ki taraf)
6. `HEAD = newNode`

```c
void insertAtBeginning(struct Node** head, int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;

    if (*head == NULL) {
        *head = newNode;
        newNode->next = *head;
        return;
    }

    // Last node dhundho
    struct Node* temp = *head;
    while (temp->next != *head) {
        temp = temp->next;
    }

    newNode->next = *head;         // Naya node HEAD ki taraf
    temp->next = newNode;          // Last node naye node ki taraf
    *head = newNode;               // HEAD update
}
```

> Tip — CLL me beginning pe insert karne me bhi last node tak jaana padta hai kyunki last ka next update karna hota hai!

---

## Traversal — List me ghoomo!

CLL me traversal thoda alag hai. NULL check nahi kar sakte (kyunki NULL hai hi nahi!). Toh hum **do-while loop** use karte hain — ek baar chalo, aur tab tak chalo jab tak wapas HEAD pe na aa jao.

### C Code:
```c
void traverse(struct Node* head) {
    if (head == NULL) {
        printf("List khaali hai!\n");
        return;
    }

    struct Node* temp = head;
    do {
        printf("%d → ", temp->data);
        temp = temp->next;
    } while (temp != head);        // Jab wapas HEAD pe aaye, ruk jao!

    printf("(back to HEAD)\n");
}
```

```
Output: 10 → 20 → 30 → (back to HEAD)
```

> Yaad Rakho — CLL me hamesha **do-while** loop use karo! Agar while loop lagaoge toh pehli baar me hi condition true ho jayegi (temp == head) aur loop chalega hi nahi.

> Socho Aise — Gol track pe race laga rahe ho. Ek chakkar lagao — jab wapas starting point pe aao toh ruk jao!

---

## Delete from Beginning — Pehla node hatao

### Steps:
1. Agar list khaali → return
2. Agar sirf ek node hai → free karo, HEAD = NULL
3. Last node tak chalo
4. `HEAD = HEAD->next`
5. `last->next = naya HEAD` (circle maintain karo!)
6. Purana node free karo

```c
void deleteFromBeginning(struct Node** head) {
    if (*head == NULL) {
        printf("List khaali hai!\n");
        return;
    }

    // Sirf ek node hai
    if ((*head)->next == *head) {
        free(*head);
        *head = NULL;
        return;
    }

    // Last node dhundho
    struct Node* temp = *head;
    struct Node* last = *head;
    while (last->next != *head) {
        last = last->next;
    }

    *head = (*head)->next;         // HEAD aage badhao
    last->next = *head;            // Circle maintain karo
    free(temp);                     // Purana node free karo
}
```

---

## Delete from End — Aakhri node hatao

```c
void deleteFromEnd(struct Node** head) {
    if (*head == NULL) {
        printf("List khaali hai!\n");
        return;
    }

    // Sirf ek node hai
    if ((*head)->next == *head) {
        free(*head);
        *head = NULL;
        return;
    }

    // Second-last node tak jao
    struct Node* temp = *head;
    while (temp->next->next != *head) {
        temp = temp->next;
    }

    free(temp->next);              // Last node free
    temp->next = *head;            // Circle wapas connect karo
}
```

---

## Circular Doubly Linked List — Bonus!

Ye **Doubly + Circular** ka combo hai:
- Har node me **prev** aur **next** dono hain
- Last ka next = HEAD
- HEAD ka prev = Last

```
      ┌────────────────────────────────────────┐
      ↓                                        |
  ┌────────┐    ┌────────┐    ┌────────┐    ┌────────┐
  │  10    │⇄──│  20    │⇄──│  30    │⇄──│  40    │
  └────────┘    └────────┘    └────────┘    └────────┘
      |                                        ↑
      └────────────────────────────────────────┘
      HEAD                                    TAIL
```

> Socho Aise — Ye sabse powerful linked list hai — aage jao, peeche jao, gol ghoom jao — sab kuch kar sakte ho!

---

## Comparison of All Types — Sabki Tulna

| Feature | Singly LL | Doubly LL | Circular LL | Circular DLL |
|---------|-----------|-----------|-------------|--------------|
| Pointers per node | 1 (next) | 2 (prev+next) | 1 (next) | 2 (prev+next) |
| Traversal | Forward only | Both ways | Loop (forward) | Loop (both ways) |
| Last node points to | NULL | NULL | First node | First node |
| First node prev | N/A | NULL | N/A | Last node |
| Memory per node | Kam | Zyada | Kam | Zyada |
| Complexity | Simple | Medium | Medium | Complex |
| Use case | General purpose | Browser history, undo | Playlist, scheduling | Advanced apps |

> Yaad Rakho — Exam me table aaye toh ye 4 types ki comparison likh do — guaranteed marks!

---

### Advantages of Circular LL / Fayde:
1. **Kisi bhi node** se poori list traverse kar sakte ho
2. **Round-robin** type problems ke liye perfect
3. **NULL pointer** ka jhanjhat nahi — circular hai toh koi end nahi!

### Disadvantages / Nuksan:
1. Code **thoda tricky** hai (infinite loop ka khatra agar galat likha)
2. **Termination condition** dhyaan se likhna padta hai (wapas HEAD pe aana = stop)

> Tip — CLL me sabse common galti: infinite loop! Hamesha check karo ki termination condition sahi hai (`temp != head` for do-while).

**Ek Line Me Samjho:** Circular LL me last node wapas first pe point karta hai — ek gol chain jo kabhi khatam nahi hoti!
