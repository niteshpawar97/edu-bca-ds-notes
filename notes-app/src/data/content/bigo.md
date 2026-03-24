## Algorithm Analysis & Big O Notation / एल्गोरिदम कितना Fast है?

### Pehle samjho — Zaroorat kya hai?

Maan lo do students ne ek hi problem ke do alag solutions likhe. Dono sahi hain. Ab **kaunsa better hai?**

Iske liye hum dekhte hain — **kitna time lagega** (Time Complexity) aur **kitni memory lagegi** (Space Complexity).

> Socho Aise — Do raste hain ghar se college jaane ke liye. Dono pahuchate hain, lekin ek 10 min me aur ek 1 ghanta me. Hume obviously chhota raasta chahiye!

---

## Big O Notation — Ye Kya Hai?

**Big O** batata hai ki jab data **bahut zyada** ho jaaye (n bohot bada), toh algorithm **maximum kitna slow** ho sakta hai.

> Socho Aise — Big O = **Worst case scenario**. Jaise flight ka maximum delay time.

**Ek Line Me Samjho:** Big O = Algorithm worst case me kitna time lega, ye batata hai.

---

### Common Complexities — Chhote se Bade:

Ye table yaad karlo — **exam me bahut kaam aayega:**

| Big O | Naam | Real Life Example | Kitna Fast? |
|-------|------|-------------------|-------------|
| **O(1)** | Constant | Array me index se value nikalna | Sabse fast! |
| **O(log n)** | Logarithmic | Binary Search — aadhaa aadhaa karo | Bahut fast |
| **O(n)** | Linear | Linear Search — ek ek karke dekho | Theek hai |
| **O(n log n)** | Linearithmic | Quick Sort / Merge Sort | Sorting ka best |
| **O(n²)** | Quadratic | Bubble Sort — nested loops | Slow |
| **O(2ⁿ)** | Exponential | Tower of Hanoi | Bahut slow! |

```
Speed Graph (n badhne pe time kaise badhta hai):

Time ↑
  |                                          . O(2ⁿ)
  |                                    .
  |                              .
  |                       . . O(n²)
  |                  .  .
  |             .  .
  |         . .          . . . O(n log n)
  |      ..        . . .
  |    .      . . .          . . . O(n)
  |  .   . .           . . .
  | . ..        . . . .         . . . . O(log n)
  |.. . . . . . . . . . . . . . . . . . O(1)
  +----------------------------------------→ n (data size)
```

> Yaad Rakho — O(1) sabse best, O(2ⁿ) sabse worst. Interview/exam me puchte hain!

---

### Big O ke 3 Golden Rules:

**Rule 1: Constants hatao**
O(2n) → **O(n)** (2 ko hatao)
O(500) → **O(1)** (constants = constant hi hai)

> Socho Aise — Agar tumhe 2 baar pura array dekhna padta hai, toh bhi O(n) hi hai. 2x slow, but still linear.

**Rule 2: Chhoti cheezein hatao**
O(n² + n) → **O(n²)** (n chhota hai n² ke aage)
O(n³ + n² + n) → **O(n³)** (sabse bada term rakho)

> Socho Aise — Agar tumhe 1 lakh rupaye dene hain aur 10 rupaye bhi, toh 10 rupaye matter nahi karta. Bada term hi important hai.

**Rule 3: Worst case socho**
Hamesha **sabse kharab situation** ke baare me socho — Big O wahi batata hai.

---

### Code Dekh Ke Big O Kaise Nikaalein?

**O(1) — Constant Time: Koi loop nahi**
```c
// Array ka pehla element print karo — ek hi kaam
return arr[0];          // O(1)

// Variable assign karo
int x = 5;             // O(1)
```
Chahe array me 10 elements hon ya 10 lakh — time same hai!

---

**O(n) — Linear Time: Ek loop (0 se n tak)**
```c
// Array ke sab elements ka sum nikalo
for (int i = 0; i < n; i++)    // n baar chalega
    sum += arr[i];              // O(n)
```
Array me jitne zyada elements, utna zyada time — seedha line me badhta hai.

---

**O(n²) — Quadratic Time: Do nested loops**
```c
// Har element ko har element ke saath compare karo
for (int i = 0; i < n; i++)        // n baar
    for (int j = 0; j < n; j++)    // har baar n baar = n x n
        printf("%d,%d ", i, j);     // O(n²)
```
n = 10 toh 100 operations. n = 100 toh 10,000 operations. Jaldi se badhta hai!

---

**O(log n) — Logarithmic Time: Har baar aadha karo**
```c
// Binary Search style — har step me range aadhi
while (low <= high) {
    int mid = (low + high) / 2;   // O(log n)
    // ... aadha left ya aadha right check karo
}
```

> Socho Aise — 1000 pages ki dictionary me word dhundho. Har baar beech se kholo, aadha remove karo. 10 steps me mil jaayega! (log₂1000 ≈ 10)

---

### Ek Quick Summary:

| Code Pattern | Big O | Yaad Kaise Rakhein |
|-------------|-------|-------------------|
| Koi loop nahi | O(1) | Ek kaam, ek baar |
| Ek simple loop | O(n) | n baar kaam |
| Do nested loops | O(n²) | n x n baar kaam |
| Loop me range aadhi hoti hai | O(log n) | Har baar aadha |
| Nested loop me ek log wala | O(n log n) | Sorting algorithms |

> Tip — Exam me code diya hoga aur puchenge "Time Complexity kya hai?" — Loops gino aur ye table use karo!

**Ek Line Me Samjho:** Big O = Loops gino, constants hatao, sabse bada term rakho — bas time complexity mil jaayegi!
