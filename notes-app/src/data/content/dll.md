## Doubly Linked List (DLL) — Dono taraf chalne wali list!

Singly Linked List me ek problem thi — hum sirf **aage** ja sakte the, **peeche** nahi. Agar kisi node ka previous node chahiye toh? Shuru se chalna padta tha!

**Doubly Linked List** me har node ke paas **do pointers** hote hain:
1. **prev** — pichle node ka address
2. **next** — agle node ka address

> Socho Aise — Singly LL = one-way road (sirf aage jao). Doubly LL = two-way road (aage bhi jao, peeche bhi aao)!

**Ek Line Me Samjho:** DLL me har node apne agle AUR pichle dono nodes ka address rakhta hai.

---

## Node ka Structure

```c
struct DNode {
    int data;              // Actual value
    struct DNode *prev;    // Pichle node ka address
    struct DNode *next;    // Agle node ka address
};
```

> Yaad Rakho — Singly node me 2 fields the (data + next). Doubly node me **3 fields** hain (data + prev + next). Extra memory lagti hai lekin flexibility milti hai!

---

## DLL Memory me kaisa dikhta hai?

```
        NULL                                        NULL
         ↑                                           ↑
   ┌─────┼──────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
   │prev:NULL   │←──│prev      │←──│prev      │←──│prev      │
   │data: 10    │    │data: 20  │    │data: 30  │    │data: 40  │
   │next:  ────→│───→│next: ───→│───→│next: ───→│───→│next: NULL│
   └────────────┘    └──────────┘    └──────────┘    └──────────┘
        ↑                                                ↑
       HEAD                                            TAIL
```

Dekho — har node **dono side** connected hai:
- [10] ko pata hai uske baad [20] hai
- [20] ko pata hai usse pehle [10] hai AUR uske baad [30] hai
- [40] last node hai (next = NULL), [10] first node hai (prev = NULL)

---

## Insert at Beginning — Shuru me daalana

### Steps:
1. Naya node banao
2. `newNode->data` = value
3. `newNode->prev` = NULL (ye first node banega)
4. `newNode->next` = current HEAD
5. Agar HEAD NULL nahi hai toh → `HEAD->prev` = naya node
6. HEAD = naya node

```
Before:  NULL ← [20] ⇄ [30] → NULL
                 ↑
                HEAD

Insert 10 at beginning:

After:   NULL ← [10] ⇄ [20] ⇄ [30] → NULL
                 ↑
                HEAD
```

### C Code:
```c
void insertAtBeginning(struct DNode** head, int data) {
    struct DNode* newNode = (struct DNode*)malloc(sizeof(struct DNode));
    newNode->data = data;
    newNode->prev = NULL;          // Pehla node hoga, toh prev = NULL
    newNode->next = *head;         // Purane HEAD ke taraf point karo

    if (*head != NULL) {
        (*head)->prev = newNode;   // Purane HEAD ka prev = naya node
    }

    *head = newNode;               // HEAD update karo
}
```

> Yaad Rakho — DLL me insert karte waqt **dono pointers** (prev aur next) set karna mat bhoolna! Singly me sirf next set karna hota tha.

---

## Insert at End — Aakhir me daalana

### Steps:
1. Naya node banao, next = NULL
2. Agar list khaali → HEAD = naya node, prev = NULL
3. Warna last node tak chalo
4. Last ka next = naya node
5. Naye node ka prev = last node

```c
void insertAtEnd(struct DNode** head, int data) {
    struct DNode* newNode = (struct DNode*)malloc(sizeof(struct DNode));
    newNode->data = data;
    newNode->next = NULL;

    if (*head == NULL) {
        newNode->prev = NULL;
        *head = newNode;
        return;
    }

    struct DNode* temp = *head;
    while (temp->next != NULL) {
        temp = temp->next;
    }

    temp->next = newNode;
    newNode->prev = temp;          // Naye node ka prev = purana last
}
```

---

## Delete from Beginning — Pehla node hatao

### Steps:
1. Agar list khaali → return
2. HEAD = HEAD->next
3. Agar naya HEAD NULL nahi hai → `HEAD->prev = NULL`
4. Purana node free karo

```c
void deleteFromBeginning(struct DNode** head) {
    if (*head == NULL) {
        printf("List khaali hai!\n");
        return;
    }

    struct DNode* temp = *head;
    *head = (*head)->next;

    if (*head != NULL) {
        (*head)->prev = NULL;      // Naye first node ka prev = NULL
    }

    free(temp);
}
```

---

## Delete from End — Aakhri node hatao

```c
void deleteFromEnd(struct DNode** head) {
    if (*head == NULL) {
        printf("List khaali hai!\n");
        return;
    }

    struct DNode* temp = *head;

    // Agar sirf ek node hai
    if (temp->next == NULL) {
        *head = NULL;
        free(temp);
        return;
    }

    // Last node tak jao
    while (temp->next != NULL) {
        temp = temp->next;
    }

    temp->prev->next = NULL;       // Second-last ka next = NULL
    free(temp);
}
```

> Tip — DLL me delete karna **easier** hai Singly LL se! Kyunki har node ko apna previous pata hai. Singly me previous dhundne ke liye loop lagana padta tha.

---

## Delete a Specific Node — Koi bhi node hatao (jiska pointer diya ho)

Ye DLL ka **superpower** hai! Agar tumhe kisi node ka pointer de diya, toh tum usse **O(1)** me delete kar sakte ho.

```c
void deleteNode(struct DNode** head, struct DNode* del) {
    if (*head == NULL || del == NULL) return;

    // Agar first node delete karna hai
    if (*head == del) {
        *head = del->next;
    }

    // Agle node ka prev update karo
    if (del->next != NULL) {
        del->next->prev = del->prev;
    }

    // Pichle node ka next update karo
    if (del->prev != NULL) {
        del->prev->next = del->next;
    }

    free(del);
}
```

> Socho Aise — Ek chain me se ek link nikalna hai. Dono taraf ke links ko directly jod do — beech wala nikal gaya!

```
Before:  [10] ⇄ [20] ⇄ [30]
Delete [20]:
- [10] ka next → [30]
- [30] ka prev → [10]
After:   [10] ⇄ [30]
```

---

## Traversal — Dono direction me!

### Forward Traversal (aage ki taraf):
```c
void traverseForward(struct DNode* head) {
    struct DNode* temp = head;
    while (temp != NULL) {
        printf("%d ⇄ ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}
```

### Backward Traversal (peeche ki taraf):
```c
void traverseBackward(struct DNode* tail) {
    struct DNode* temp = tail;
    while (temp != NULL) {
        printf("%d ⇄ ", temp->data);
        temp = temp->prev;         // Peeche jao!
    }
    printf("NULL\n");
}
```

> Example — List: 10 ⇄ 20 ⇄ 30. Forward: 10 → 20 → 30. Backward: 30 → 20 → 10.

---

## Singly LL vs Doubly LL — Comparison

| Feature | Singly LL | Doubly LL |
|---------|-----------|-----------|
| Pointers per node | 1 (next) | 2 (prev + next) |
| Traversal | Sirf forward | Forward + Backward |
| Delete (node pointer given) | O(n) — previous dhundna padta hai | O(1) — prev already hai |
| Insert before a node | Mushkil | Easy |
| Memory per node | Kam | Zyada (extra prev pointer) |
| Code complexity | Simple | Thoda complex |

### Advantages of DLL / DLL ke Fayde:
1. **Dono direction** me traverse kar sakte ho
2. Kisi bhi node ko **easily delete** kar sakte ho (prev pata hai)
3. Kisi node ke **pehle insert** karna easy hai

### Disadvantages / Nuksan:
1. **Extra memory** — har node me ek aur pointer
2. **Code thoda complex** — prev aur next dono manage karna padta hai

> Yaad Rakho — DLL me flexibility zyada hai lekin memory aur complexity bhi zyada hai. Jab dono direction me traverse ya delete karna ho toh DLL use karo!

**Ek Line Me Samjho:** Doubly Linked List = har node ko apne aage wale AUR peeche wale dono ka address pata hai — two-way travel possible!
