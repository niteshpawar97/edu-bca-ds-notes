## Recursion — Jab Function Khud Ko Bulaye

### Recursion Kya Hai?

**Recursion** ka matlab hai — ek function jo **apne aap ko call karta hai** baar baar, jab tak ek condition (base case) satisfy na ho jaaye.

**Ek Line Me Samjho:** Recursion = Function ka apne aap ko call karna — jab tak kaam khatam na ho!

> Socho Aise — Do aaine ek dusre ke saamne rakh do. Jo image banti hai — andar andar andar infinite reflections — wahi Recursion hai! Par programming me hum ek **base case** rakh dete hain taaki infinite na ho.

---

### Recursion Ke 2 Zaroori Parts

Har recursive function me ye 2 cheezein **HONI hi chahiye**:

| Part | Kaam Kya Hai? | Kya Hoga Agar Na Ho? |
|------|--------------|---------------------|
| **Base Case** | Ruk jao! Ab aur call mat karo | Infinite loop → Stack Overflow crash! |
| **Recursive Case** | Khud ko dubara call karo (chhota problem dekar) | Kaam hi nahi hoga |

```
function kaamKaro(problem) {
    if (problem bahut chhota hai)    ← BASE CASE: ruk jao
        return answer

    kaamKaro(chhota problem)         ← RECURSIVE CASE: khud ko bulao
}
```

> Yaad Rakho — **Base Case ke bina Recursion = Infinite Loop = Program Crash!** Hamesha pehle base case likho.

---

### Example 1: Factorial — `n!`

**Factorial kya hai?**
- `5! = 5 x 4 x 3 x 2 x 1 = 120`
- `0! = 1` (ye hamesha yaad rakho)
- Formula: `n! = n x (n-1)!`

Matlab 5 ka factorial nikalne ke liye 4 ka factorial chahiye, 4 ke liye 3 ka... jab tak 0 ya 1 na aa jaaye!

### C Code:
```c
int factorial(int n) {
    if (n == 0 || n == 1)       // Base Case: ruk jao
        return 1;
    return n * factorial(n - 1); // Recursive Case: khud ko bulao
}
```

### Step by Step — `factorial(4)` Kaise Chalta Hai?

```
factorial(4)
  → 4 * factorial(3)
       → 3 * factorial(2)
            → 2 * factorial(1)
                 → return 1        ← BASE CASE HIT!

Ab wapas aao (unwinding):
                 → 1
            → 2 * 1 = 2
       → 3 * 2 = 6
  → 4 * 6 = 24

Answer: 24
```

### Call Stack Me Kaisa Dikhta Hai?

```
┌──────────────────┐
│ factorial(1) = 1 │ ← TOP (ye pehle solve hoga)
├──────────────────┤
│ factorial(2)     │    2 * factorial(1) = 2 * 1 = 2
├──────────────────┤
│ factorial(3)     │    3 * factorial(2) = 3 * 2 = 6
├──────────────────┤
│ factorial(4)     │    4 * factorial(3) = 4 * 6 = 24
└──────────────────┘ ← BOTTOM (ye sabse pehle call hua tha)
```

> Socho Aise — Recursion aise hai jaise tum kisi se kaho "Bhai 5 ka factorial bata". Wo bole "Pehle 4 ka bata", wo bole "Pehle 3 ka bata"... jab tak koi na bole "1 ka factorial? Wo toh 1 hai!" Phir sab wapas answer dete jaate hain!

---

### Example 2: Tower of Hanoi

**Puzzle Kya Hai?**
- 3 rods hain: A (Source), B (Auxiliary), C (Destination)
- A pe disks hain (chhoti disk upar, badi neeche)
- Sab disks A se C pe le jaao
- **Rules:** Ek baar me sirf 1 disk move karo. Badi disk chhoti disk ke upar nahi rakh sakte!

```
   Start:                      Goal:

     |          |      |        |      |         |
    -|-         |      |        |      |        -|-
   --|--        |      |        |      |       --|--
  ---|---       |      |        |      |      ---|---
  ==A====    ==B====  ==C==    ==A==  ==B==   ==C====
```

### C Code:
```c
void towerOfHanoi(int n, char from, char to, char aux) {
    if (n == 1) {                                        // Base Case
        printf("Disk 1 ko %c se %c pe le jao\n", from, to);
        return;
    }
    towerOfHanoi(n - 1, from, aux, to);    // Step 1: n-1 disks ko auxiliary pe le jao
    printf("Disk %d ko %c se %c pe le jao\n", n, from, to);  // Step 2: Badi disk ko destination pe
    towerOfHanoi(n - 1, aux, to, from);    // Step 3: n-1 disks ko auxiliary se destination pe
}

// Call: towerOfHanoi(3, 'A', 'C', 'B');
```

### 3 Disks Ka Solution — Step by Step:

```
Step 1: Disk 1 ko A se C pe le jao
Step 2: Disk 2 ko A se B pe le jao
Step 3: Disk 1 ko C se B pe le jao
Step 4: Disk 3 ko A se C pe le jao
Step 5: Disk 1 ko B se A pe le jao
Step 6: Disk 2 ko B se C pe le jao
Step 7: Disk 1 ko A se C pe le jao

Total moves = 2^n - 1 = 2^3 - 1 = 7 moves
```

> Yaad Rakho — Tower of Hanoi me `n` disks ke liye **2^n - 1** moves lagti hain. 3 disks = 7 moves, 4 disks = 15 moves.

---

### Recursion vs Iteration — Kya Farak Hai?

| Point | Recursion | Iteration (Loop) |
|-------|-----------|-------------------|
| Kaise kaam karta hai? | Function khud ko call karta hai | Loop use hota hai (for, while) |
| Memory | Zyada (har call stack me jaati hai) | Kam (sirf variables) |
| Code | Chhota aur clean | Lamba ho sakta hai |
| Speed | Thoda slow (function call overhead) | Fast |
| Khatara | Stack Overflow (agar base case bhool gaye) | Infinite loop (agar condition galat) |
| Best kab? | Tree traversal, Tower of Hanoi, Divide & Conquer | Simple counting, searching |

> Tip — Exam me agar "Recursion vs Iteration" ka question aaye toh ye table likh do aur ek example do dono ka (factorial recursion se aur loop se). Full marks!

### Factorial — Iteration se (comparison ke liye):
```c
int factorial_iterative(int n) {
    int result = 1;
    for (int i = 1; i <= n; i++) {
        result = result * i;
    }
    return result;
}
```

> Yaad Rakho — Recursion powerful hai par har jagah use mat karo. Jahan simple loop se kaam chal jaaye wahan loop use karo. Recursion tab use karo jab problem khud ko chhota karke solve hoti ho (jaise Tree, Tower of Hanoi, etc.)
