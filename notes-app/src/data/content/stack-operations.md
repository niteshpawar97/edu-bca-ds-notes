## Stack Operations — Push, Pop, Peek (Detail Me)

### Important Cheezein Pehle Samjho

Stack me kuch variables hamesha use hote hain:
- **stack[]** — Array jisme elements store hain
- **top** — Index jo batata hai ki top element kahan hai (shuru me **top = -1** matlab stack khaali hai)
- **max** — Array ka maximum size (kitne elements aa sakte hain)

```
top = -1  →  Stack KHAALI hai (koi element nahi)
top = 0   →  Ek element hai (index 0 pe)
top = max-1 → Stack FULL hai
```

---

## a) PUSH Operation — Element Daalo Stack Me

### Kaam Kya Hai?
Stack ke **top pe** ek naya element daalna.

### Step-by-Step Algorithm:
```
Algorithm PUSH(stack, top, max, item):

Step 1: Check karo — kya stack full hai?
        IF top == max - 1 THEN
            Print "Stack Overflow!!" (jagah nahi hai)
            Return

Step 2: top ko 1 badhao
        top = top + 1

Step 3: Naya element top pe rakho
        stack[top] = item

Step 4: Done! Return karo
```

> Socho Aise — Plates ka stack socho. Pehle check karo ki rack me jagah hai ya nahi. Agar hai toh nayi plate upar rakh do!

### C Code:
```c
void push(int stack[], int *top, int max, int item) {
    if (*top == max - 1) {
        printf("Stack Overflow!\n");  // Full hai bhai!
        return;
    }
    *top = *top + 1;       // top ek step upar
    stack[*top] = item;     // naya element rakh do
    printf("%d pushed!\n", item);
}
```

### Visual Example — Push 10, Push 20, Push 30:
```
Start:  top = -1 (khaali)     Push 10:  top = 0        Push 20:  top = 1        Push 30:  top = 2
┌───────┐                     ┌───────┐                ┌───────┐                ┌───────┐
│       │                     │       │                │       │                │  30   │ ← TOP
├───────┤                     ├───────┤                ├───────┤                ├───────┤
│       │                     │       │                │  20   │ ← TOP         │  20   │
├───────┤                     ├───────┤                ├───────┤                ├───────┤
│       │                     │  10   │ ← TOP         │  10   │                │  10   │
└───────┘                     └───────┘                └───────┘                └───────┘
```

---

## b) POP Operation — Top Se Element Nikalo

### Kaam Kya Hai?
Stack ke **top wale element** ko nikal ke return karna.

### Step-by-Step Algorithm:
```
Algorithm POP(stack, top):

Step 1: Check karo — kya stack khaali hai?
        IF top == -1 THEN
            Print "Stack Underflow!!" (kuch hai hi nahi)
            Return

Step 2: Top wala element uthao
        item = stack[top]

Step 3: top ko 1 ghatao
        top = top - 1

Step 4: item return karo
```

> Socho Aise — Stack se plate uthana. Pehle check karo ki koi plate hai bhi ya nahi. Agar hai toh upar wali uthao!

### C Code:
```c
int pop(int stack[], int *top) {
    if (*top == -1) {
        printf("Stack Underflow!\n");  // Khaali hai bhai!
        return -1;
    }
    int item = stack[*top];   // top wala element uthao
    *top = *top - 1;          // top ek step neeche
    return item;               // nikala hua element return karo
}
```

### Visual Example — Pop karo (stack me 10, 20, 30 hai):
```
Before Pop:           After Pop (30 nikla):
┌───────┐            ┌───────┐
│  30   │ ← TOP      │       │
├───────┤            ├───────┤
│  20   │            │  20   │ ← TOP (ab ye top hai)
├───────┤            ├───────┤
│  10   │            │  10   │
└───────┘            └───────┘

Returned: 30          top: 2 → 1
```

---

## c) PEEK / TOP Operation — Sirf Dekho, Nikalo Mat

### Kaam Kya Hai?
Top wala element **dekhna** bina nikale. Stack me koi change nahi hota.

### Algorithm:
```
Algorithm PEEK(stack, top):

Step 1: Check karo — kya stack khaali hai?
        IF top == -1 THEN
            Print "Stack is Empty!"
            Return

Step 2: Top wala element return karo (bina nikale)
        Return stack[top]
```

### C Code:
```c
int peek(int stack[], int top) {
    if (top == -1) {
        printf("Stack is Empty!\n");
        return -1;
    }
    return stack[top];   // bas dekh ke bata do, kuch hata mat
}
```

> Socho Aise — Stack of plates ka sabse upar wali plate ka colour dekho, bina uthaye. Yehi Peek hai!

---

## isEmpty aur isFull — Helper Operations

```c
// Kya stack khaali hai?
int isEmpty(int top) {
    return (top == -1);   // true agar khaali hai
}

// Kya stack full hai?
int isFull(int top, int max) {
    return (top == max - 1);   // true agar bhar gaya hai
}
```

---

## Complete Example — Step by Step Chalao

> Example — Operations: Push(10), Push(20), Push(30), Pop(), Peek(), Pop()

| Step | Operation | Stack (bottom → top) | top | Output |
|------|-----------|---------------------|-----|--------|
| 1 | Push(10) | [10] | 0 | "10 pushed" |
| 2 | Push(20) | [10, 20] | 1 | "20 pushed" |
| 3 | Push(30) | [10, 20, 30] | 2 | "30 pushed" |
| 4 | Pop() | [10, 20] | 1 | Returns 30 |
| 5 | Peek() | [10, 20] | 1 | Returns 20 (stack same) |
| 6 | Pop() | [10] | 0 | Returns 20 |

> Yaad Rakho — PUSH me pehle check overflow, phir top++ karke element daalo. POP me pehle check underflow, phir element uthao aur top-- karo. PEEK me sirf dekho, top change mat karo!

> Tip — Exam me algorithm likhte waqt step numbers zaroor likho aur har step me ek line comment likho Hindi me — marks badhte hain!
