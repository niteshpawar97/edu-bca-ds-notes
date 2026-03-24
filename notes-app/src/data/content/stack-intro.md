## Stack — LIFO Wala Data Structure

### Stack Kya Hai?

**Stack** ek linear data structure hai jisme elements ko ek ke upar ek rakhte hain — bilkul **plates ke stack jaisa**. Isme ek rule hai:

**LIFO — Last In, First Out**
Jo cheez **sabse baad me** aayi, wo **sabse pehle** bahar jaayegi.

**Ek Line Me Samjho:** Stack = Plates ka stack — upar se rakho, upar se nikalo!

> Socho Aise — Ghar me plates ka stack socho. Tum nayi plate **upar** rakhte ho. Aur jab plate chahiye toh **upar wali** pehle uthate ho. Neeche wali plate pehle aayi thi, par sabse baad me niklegi. Yehi LIFO hai!

---

### Real Life Me Stack Kahan Kahan Hai?

```
┌──────────────────────┬──────────────────────────────────┐
│  Real Life Example   │  Stack Kaise Kaam Karta Hai      │
├──────────────────────┼──────────────────────────────────┤
│  Plates ka stack     │  Upar se rakho, upar se nikalo   │
│  Books ka pile       │  Last book sabse pehle nikle      │
│  Browser Back button │  Last page pehle dikhe            │
│  Undo (Ctrl + Z)     │  Last action pehle undo ho        │
│  Function Calls      │  Last called function pehle end   │
└──────────────────────┴──────────────────────────────────┘
```

> Socho Aise — Jab tum browser me 5 websites kholte ho (A → B → C → D → E), toh Back button dabane pe **E se D**, phir **D se C** jate ho. Ye Stack hai — last visited pehle wapas!

---

### Stack Ka Diagram

```
     PUSH (daalo)        POP (nikalo)
        ↓                    ↑
   ┌─────────┐          ┌─────────┐
   │   30    │ ← TOP    │         │
   ├─────────┤          ├─────────┤
   │   20    │          │   20    │ ← TOP (ab ye top hai)
   ├─────────┤          ├─────────┤
   │   10    │          │   10    │
   └─────────┘          └─────────┘

   30 sabse baad me aaya    30 sabse pehle nikla
   (Last In)               (First Out)
```

---

### Stack Me Kya Kya Hota Hai?

Stack ke 2 important parts:
1. **Elements** — Jo data store hota hai (10, 20, 30...)
2. **TOP** — Ek pointer jo batata hai ki stack ka sabse upar wala element kaunsa hai

---

### Stack as ADT (Abstract Data Type)

| Part | Detail |
|------|--------|
| **Data** | Elements ka collection + TOP pointer |
| **Operations** | Push, Pop, Peek, isEmpty, isFull |
| **Implementation** | Array ya Linked List se ho sakta hai |

---

### Stack Ki Basic Operations — Ek Nazar Me

| Operation | Kya karta hai? | Hindi me |
|-----------|---------------|----------|
| **Push** | Element daalo stack me (top pe) | Upar rakho |
| **Pop** | Top wala element nikalo | Upar se uthao |
| **Peek / Top** | Top wala element dekho (bina nikale) | Sirf dekho, mat nikalo |
| **isEmpty** | Stack khaali hai ya nahi? | Kuch hai ya nahi? |
| **isFull** | Stack bhar gaya ya nahi? | Jagah bachi hai ya nahi? |

> Yaad Rakho — Stack me sirf **TOP se** insert aur delete hota hai. Beech se ya neeche se kuch nahi kar sakte! Yehi Stack ki sabse badi khaasiyat hai.

---

### Overflow aur Underflow — 2 Important Conditions

| Condition | Kab hota hai? | Matlab |
|-----------|--------------|--------|
| **Stack Overflow** | Jab stack full ho aur Push karo | "Bhai jagah nahi hai, aur mat daalo!" |
| **Stack Underflow** | Jab stack empty ho aur Pop karo | "Bhai kuch hai hi nahi, kya nikalu?" |

> Tip — Exam me Stack ka question aaye toh — LIFO explain karo, plates ka example do, diagram banao, aur 5 operations likh do. Full marks pakka!
