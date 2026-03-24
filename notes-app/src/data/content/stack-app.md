## Stack Application — Infix, Postfix, Prefix Expressions

### Pehle Ye Samjho — 3 Tarah Se Expression Likhte Hain

Maan lo tumhe **A + B** likhna hai. Isko 3 tarike se likh sakte ho:

| Type | Operator Kahan Hai? | Example | Yaad Kaise Rakhe |
|------|---------------------|---------|-------------------|
| **Infix** | Beech me (operators ke between) | `A + B` | Jo hum normally likhte hain |
| **Prefix** (Polish) | Pehle (operators sabse aage) | `+ A B` | Operator Pehle aata hai |
| **Postfix** (Reverse Polish) | Baad me (operators sabse peeche) | `A B +` | Operator Baad me aata hai |

**Ek Line Me Samjho:** Infix = normal math, Prefix = operator pehle, Postfix = operator baad me.

> Socho Aise — "Raj ne Sita ko maara" — ye Infix hai (verb beech me). "Maara Raj ne Sita ko" — ye Prefix hai (verb pehle). "Raj ne Sita ko maara" ko agar aisa likhe "Raj Sita maara" — ye Postfix hai (verb baad me)!

---

### Operator Precedence — Kaun Pehle Chalega?

Ye bahut important hai conversion ke liye:

| Operator | Precedence | Kaunsa Pehle? | Associativity |
|----------|-----------|---------------|---------------|
| `^` (power) | 3 — Sabse Zyada | Sabse pehle chalega | Right → Left |
| `*` `/` (multiply/divide) | 2 — Medium | Phir ye chalega | Left → Right |
| `+` `-` (add/subtract) | 1 — Sabse Kam | Sabse baad me chalega | Left → Right |

> Yaad Rakho — **BODMAS yaad hai na?** Brackets > Orders (power) > Division/Multiplication > Addition/Subtraction. Yahan bhi wahi concept hai!

---

## Infix to Postfix Conversion — Algorithm

Ye Stack ka sabse famous application hai! Step by step samjho:

```
Algorithm: Infix ko Postfix me badlo

Step 1: Expression ko LEFT se RIGHT scan karo, ek ek character

Step 2: Agar OPERAND hai (A, B, C, number):
        → Seedha OUTPUT me daalo

Step 3: Agar '(' hai:
        → Stack me PUSH karo

Step 4: Agar ')' hai:
        → Stack se POP karte jao aur OUTPUT me daalo
          jab tak '(' na mil jaaye
        → '(' ko bhi POP karo par OUTPUT me mat daalo

Step 5: Agar OPERATOR hai (+, -, *, /, ^):
        → Jab tak stack khaali nahi hai AUR
          stack ke top ka precedence >= current operator ka precedence:
            POP karo aur OUTPUT me daalo
        → Current operator ko PUSH karo

Step 6: Jab sab scan ho jaaye:
        → Stack me jo bacha hai sab POP karke OUTPUT me daalo
```

> Tip — Rule yaad rakho: **Operand = seedha output. Operator = pehle compare, phir push. Bracket = special handling.**

---

### Example 1: Convert `A + B * C` to Postfix

Yaad rakho: `*` ki precedence `+` se zyada hai!

| Step | Symbol | Action | Stack | Output |
|------|--------|--------|-------|--------|
| 1 | A | Operand hai → Output me | | A |
| 2 | + | Operator hai → Stack khaali, Push | + | A |
| 3 | B | Operand hai → Output me | + | A B |
| 4 | * | Operator hai → * ki precedence > + ki, Push | + * | A B |
| 5 | C | Operand hai → Output me | + * | A B C |
| 6 | End | Stack khaali karo: * pop, + pop | | **A B C * +** |

> Example — `A + B * C` ka Postfix = **`A B C * +`**. Pehle `B * C` hoga (kyunki * ki precedence zyada hai), phir result me A add hoga.

---

### Example 2: Convert `(A + B) * (C - D)` to Postfix

| Step | Symbol | Action | Stack | Output |
|------|--------|--------|-------|--------|
| 1 | ( | Push | ( | |
| 2 | A | Output me | ( | A |
| 3 | + | Push (bracket ke andar) | ( + | A |
| 4 | B | Output me | ( + | A B |
| 5 | ) | Pop till '(' → + nikla | | A B + |
| 6 | * | Push | * | A B + |
| 7 | ( | Push | * ( | A B + |
| 8 | C | Output me | * ( | A B + C |
| 9 | - | Push (bracket ke andar) | * ( - | A B + C |
| 10 | D | Output me | * ( - | A B + C D |
| 11 | ) | Pop till '(' → - nikla | * | A B + C D - |
| 12 | End | Stack khaali karo → * nikla | | **A B + C D - *** |

> Example — `(A + B) * (C - D)` ka Postfix = **`A B + C D - *`**

---

## Postfix Expression Evaluate Kaise Karte Hain?

Postfix expression ko solve karna Stack se bahut easy hai:

```
Algorithm: Postfix Expression Evaluate Karo

Step 1: LEFT se RIGHT scan karo

Step 2: Agar OPERAND hai (number):
        → Stack me PUSH karo

Step 3: Agar OPERATOR hai:
        → Stack se 2 elements POP karo
        → Operator lagao (second_popped OP first_popped)
        → Result ko PUSH karo

Step 4: End me stack me jo ek value bachegi = ANSWER!
```

> Yaad Rakho — Pop me pehle jo nikle wo **second operand** hota hai, baad me jo nikle wo **first operand**. Ye order important hai subtraction aur division me!

---

### Example: Evaluate `5 3 2 * + 4 -`

| Step | Symbol | Action | Stack | Explanation |
|------|--------|--------|-------|-------------|
| 1 | 5 | Push | 5 | Number hai, daalo |
| 2 | 3 | Push | 5, 3 | Number hai, daalo |
| 3 | 2 | Push | 5, 3, 2 | Number hai, daalo |
| 4 | * | Pop 2 & 3, calculate | 5, **6** | 3 * 2 = 6, push 6 |
| 5 | + | Pop 6 & 5, calculate | **11** | 5 + 6 = 11, push 11 |
| 6 | 4 | Push | 11, 4 | Number hai, daalo |
| 7 | - | Pop 4 & 11, calculate | **7** | 11 - 4 = 7, push 7 |

**Answer = 7**

> Tip — Postfix evaluation ka trick: Number aaye toh push karo, Operator aaye toh 2 pop karke calculate karke result push karo. Last me ek hi number bachega — wahi answer hai!

---

### Quick Conversion Table — Yaad Karo

| Infix | Postfix | Prefix |
|-------|---------|--------|
| A + B | A B + | + A B |
| A + B * C | A B C * + | + A * B C |
| (A + B) * C | A B + C * | * + A B C |
| A + B * C - D | A B C * + D - | - + A * B C D |

> Yaad Rakho — Computer Postfix ko prefer karta hai kyunki isme **brackets ki zaroorat nahi** aur evaluation **left to right simple scan** se ho jaata hai. Infix me brackets aur precedence ka jhanjhat hota hai!
