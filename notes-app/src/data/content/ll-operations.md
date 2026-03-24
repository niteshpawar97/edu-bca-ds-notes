## Operations on Linked List — Linked List pe kya kya kar sakte hain?

Linked List pe 5 main operations hote hain:
1. **Insert** — naya node daalana (beginning / end / position pe)
2. **Delete** — node hatana (beginning / end se)
3. **Traverse** — poori list ko print karna (ek ek node visit karo)
4. **Search** — koi value list me hai ya nahi check karna

Chalo ek ek ko detail me samjhte hain!

---

## 1. Insert at Beginning — Shuru me naya node daalana

Ye sabse **easy aur fast** operation hai — O(1) time!

### Steps:
1. Naya node banao (`malloc` se memory lo)
2. Naye node me data daalo
3. Naye node ka `next` = purana HEAD (jo pehle first tha)
4. HEAD ko update karo = naya node (ab ye first hai)

```
Before:  HEAD → [20] → [30] → NULL

Step 1-2: New node [10] ready hai
Step 3:   [10] ka next → [20] ki taraf point kara do
Step 4:   HEAD ko [10] pe laga do

After:   HEAD → [10] → [20] → [30] → NULL
```

> Socho Aise — Jaise ek nayi line me sabse aage aa gaya! Pehle wale sab ek step peeche ho gaye.

### C Code:
```c
void insertAtBeginning(struct Node** head, int data) {
    // Step 1: Naya node banao
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));

    // Step 2: Data daalo
    newNode->data = data;

    // Step 3: Naye node ka next = current head
    newNode->next = *head;

    // Step 4: HEAD update karo
    *head = newNode;
}
```

> Yaad Rakho — `struct Node** head` me double pointer isliye hai kyunki hum HEAD ko hi change kar rahe hain. Single pointer se original HEAD nahi badlega!

---

## 2. Insert at End — Aakhir me naya node daalana

### Steps:
1. Naya node banao, data daalo, next = NULL (kyunki ye last hoga)
2. Agar list khaali hai → naya node hi HEAD ban jaayega
3. Warna last node tak chalo (jiska `next == NULL`)
4. Last node ka `next` = naya node

```
Before:  HEAD → [10] → [20] → NULL

Step 1:   New node [30] banaya, next = NULL
Step 3:   [10] se [20] tak chale — [20] ka next NULL hai, ye last hai
Step 4:   [20] ka next = [30]

After:   HEAD → [10] → [20] → [30] → NULL
```

> Socho Aise — Line ke end me ja ke khade ho gaye. Pehle se jo log the, unhe kuch nahi hua.

### C Code:
```c
void insertAtEnd(struct Node** head, int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;           // Last node hoga, toh next = NULL

    // Agar list khaali hai
    if (*head == NULL) {
        *head = newNode;
        return;
    }

    // Last node tak chalo
    struct Node* temp = *head;
    while (temp->next != NULL) {
        temp = temp->next;
    }

    // Last node ka next = naya node
    temp->next = newNode;
}
```

> Tip — Insert at End me time O(n) lagta hai kyunki last tak chalna padta hai. Insert at Beginning O(1) hai — much faster!

---

## 3. Insert at Position — Beech me kisi position pe daalana

### Steps:
1. Naya node banao
2. Position-1 tak chalo (jis node ke **baad** insert karna hai)
3. Naye node ka `next` = us node ka `next`
4. Us node ka `next` = naya node

```
Before:  HEAD → [10] → [30] → [40] → NULL
Insert 20 at position 2 (index 1):

Step 2:   [10] tak chale (position 1)
Step 3:   [20] ka next → [30]
Step 4:   [10] ka next → [20]

After:   HEAD → [10] → [20] → [30] → [40] → NULL
```

> Socho Aise — Line me beech me ghus gaye! Sirf apne aage-peeche wale ko batana padta hai, baaki sabko shift nahi karna — isliye Linked List fast hai!

### C Code:
```c
void insertAtPosition(struct Node** head, int data, int pos) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;

    // Position 1 matlab beginning me
    if (pos == 1) {
        newNode->next = *head;
        *head = newNode;
        return;
    }

    // pos-1 tak chalo
    struct Node* temp = *head;
    for (int i = 1; i < pos - 1 && temp != NULL; i++) {
        temp = temp->next;
    }

    if (temp == NULL) {
        printf("Position out of range!\n");
        free(newNode);
        return;
    }

    // Insert karo
    newNode->next = temp->next;
    temp->next = newNode;
}
```

---

## 4. Delete from Beginning — Pehla node hatao

### Steps:
1. Check karo list khaali toh nahi
2. `temp` me HEAD save karo
3. HEAD ko aage badhao (`HEAD = HEAD->next`)
4. `temp` ko free karo (memory wapas do)

```
Before:  HEAD → [10] → [20] → [30] → NULL

Step 2:   temp = [10] (save kar liya)
Step 3:   HEAD ab [20] pe point karega
Step 4:   [10] ki memory free

After:   HEAD → [20] → [30] → NULL
```

> Socho Aise — Line me sabse pehla banda nikal gaya, ab second banda first ban gaya!

### C Code:
```c
void deleteFromBeginning(struct Node** head) {
    if (*head == NULL) {
        printf("List khaali hai bhai!\n");
        return;
    }

    struct Node* temp = *head;       // Pehle node ko save karo
    *head = (*head)->next;           // HEAD aage badhao
    free(temp);                       // Purane node ki memory free karo
}
```

> Yaad Rakho — `free(temp)` karna mat bhoolna! Nahi toh **memory leak** hoga — memory use ho rahi hai lekin koi access nahi kar raha.

---

## 5. Delete from End — Aakhri node hatao

### Steps:
1. Check karo list khaali toh nahi
2. Agar sirf ek node hai → free karo, HEAD = NULL
3. Warna **second-last node** tak chalo (`temp->next->next == NULL` wala)
4. Last node free karo
5. Second-last ka `next` = NULL (ab ye last hai)

```
Before:  HEAD → [10] → [20] → [30] → NULL

Step 3:   [10] → [20] → [30]
          temp pe ruko jab temp->next->next == NULL
          matlab [20] pe ruke (kyunki [30]->next == NULL)
Step 4:   [30] free karo
Step 5:   [20] ka next = NULL

After:   HEAD → [10] → [20] → NULL
```

### C Code:
```c
void deleteFromEnd(struct Node** head) {
    if (*head == NULL) {
        printf("List khaali hai bhai!\n");
        return;
    }

    // Agar sirf ek node hai
    if ((*head)->next == NULL) {
        free(*head);
        *head = NULL;
        return;
    }

    // Second-last node tak chalo
    struct Node* temp = *head;
    while (temp->next->next != NULL) {
        temp = temp->next;
    }

    free(temp->next);        // Last node free karo
    temp->next = NULL;       // Ab ye last node hai
}
```

> Tip — Delete from End me bhi O(n) time lagta hai kyunki second-last tak chalna padta hai. Delete from Beginning O(1) hai!

---

## 6. Traversal — Poori list print karna

Traversal ka matlab hai: **pehle node se shuru karo, ek ek karke aage badho, jab tak NULL na mil jaaye.**

### Steps:
1. `temp = HEAD` se shuru karo
2. Jab tak `temp != NULL`:
   - `temp->data` print karo
   - `temp = temp->next` (agle node pe jao)

### C Code:
```c
void traverse(struct Node* head) {
    struct Node* temp = head;
    while (temp != NULL) {
        printf("%d → ", temp->data);
        temp = temp->next;          // Agle node pe jao
    }
    printf("NULL\n");
}
```

```
Output: 10 → 20 → 30 → NULL
```

> Socho Aise — Jaise train ke har dabbe me jaake check karo kaun baitha hai, last dabbe ke baad ruk jao!

---

## 7. Search — Koi value list me hai ya nahi?

### Steps:
1. `temp = HEAD` se shuru karo
2. Har node pe check karo: `temp->data == target` ?
3. Mila toh position return karo, nahi mila toh "Not Found"

### C Code:
```c
int search(struct Node* head, int target) {
    struct Node* temp = head;
    int position = 1;
    while (temp != NULL) {
        if (temp->data == target) {
            return position;        // Mil gaya!
        }
        temp = temp->next;
        position++;
    }
    return -1;                       // Nahi mila
}
```

> Example — List: 10 → 20 → 30 → NULL, Search 20 → Position 2 return hoga. Search 50 → -1 return hoga (not found).

---

## Quick Summary Table

| Operation | Time | Kya hota hai? |
|-----------|------|---------------|
| Insert at Beginning | O(1) | Naya node HEAD pe |
| Insert at End | O(n) | Last tak chalo, phir add karo |
| Insert at Position | O(n) | Position tak chalo, phir add karo |
| Delete from Beginning | O(1) | HEAD hata do |
| Delete from End | O(n) | Second-last tak chalo, last hatao |
| Traverse | O(n) | Sab nodes visit karo |
| Search | O(n) | Ek ek check karo |

> Yaad Rakho — Beginning wale operations O(1) hain — fastest! Baaki sab O(n) kyunki chalna padta hai.

**Ek Line Me Samjho:** Linked List me beginning pe insert/delete instant hai, baaki operations me list traverse karni padti hai!
