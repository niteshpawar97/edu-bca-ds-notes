## Arrays — Sabse Basic Data Structure

### Array Kya Hai?

**Array** ek aisi jagah hai jahan tum **same type ke bahut saare elements** ko **ek saath, ek line me** store kar sakte ho. Har element ka apna ek **index number** hota hai (jo **0 se start** hota hai).

**Ek Line Me Samjho:** Array = Same type ke items ki numbered list jo memory me saath saath baithe hain.

> Socho Aise — Classroom me chairs socho jahan har chair ka ek number hai (0, 1, 2, 3...). Har chair pe sirf ek student baith sakta hai. Agar tumhe 3rd student chahiye toh seedha Chair No. 2 pe jao (kyunki 0 se start hota hai). Yehi Array hai!

---

### Array Ki Properties

1. **Fixed Size** — Ek baar size decide kiya toh badal nahi sakta (static)
2. **Contiguous Memory** — Saare elements memory me side-by-side stored hain
3. **Index se Access** — Kisi bhi element ko seedha index se pakad sakte ho (Random Access)
4. **Same Data Type** — Sab elements ek hi type ke honge (sab int ya sab float)

> Yaad Rakho — Index **0 se start** hota hai, 1 se nahi! Agar array me 5 elements hain toh index 0 se 4 tak hoga.

---

### Array Kaise Banate Hain (Declaration)

```c
// 5 integers ka array banaya aur values bhi de di
int arr[5] = {10, 20, 30, 40, 50};
```

---

### Memory Me Kaisa Dikhta Hai?

```
Index:     [0]     [1]     [2]     [3]     [4]
          ┌───────┬───────┬───────┬───────┬───────┐
Values:   │  10   │  20   │  30   │  40   │  50   │
          └───────┴───────┴───────┴───────┴───────┘
Address:   1000    1004    1008    1012    1016
           ↑
           Base Address

Har int 4 bytes leta hai, isliye addresses 4-4 ke gap se hain!
```

> Socho Aise — Jaise ek building me flats side-by-side hote hain — Flat 101, 102, 103... Har flat ka address pata hai toh seedha wahan ja sakte ho. Array me bhi index pata hai toh seedha element mil jaata hai.

---

### Array Element Kaise Access Karte Hain?

```c
int arr[5] = {10, 20, 30, 40, 50};

printf("%d", arr[0]);   // Output: 10 (pehla element)
printf("%d", arr[2]);   // Output: 30 (teesra element)
printf("%d", arr[4]);   // Output: 50 (aakhri element)
```

> Tip — `arr[i]` ka formula memory me hota hai: **Base Address + (i x size of element)**. Isliye kisi bhi element ko access karna O(1) time me hota hai — super fast!

---

### Types of Arrays — Kitne Tarah Ke Hain?

### 1. One-Dimensional (1D) Array — Ek Line
```c
int arr[5] = {10, 20, 30, 40, 50};
```
```
[10] [20] [30] [40] [50]    ← Ek hi line me
```

### 2. Two-Dimensional (2D) Array — Table / Matrix
```c
int arr[3][4];   // 3 rows, 4 columns ka table
```
```
         Col 0   Col 1   Col 2   Col 3
Row 0  [  1   |   2   |   3   |   4  ]
Row 1  [  5   |   6   |   7   |   8  ]
Row 2  [  9   |  10   |  11   |  12  ]
```

> Socho Aise — 2D Array = Excel spreadsheet jaisa! Rows aur Columns hain, har cell me ek value hai.

### 3. Multi-Dimensional Array
```c
int arr[2][3][4];   // 3D array — layers of tables
```

---

### Array Ke Fayde (Advantages)

| Fayda | Explanation |
|-------|-------------|
| **Fast Access — O(1)** | Index pata hai toh seedha element mil jaata hai |
| **Simple hai** | Use karna aur samajhna easy hai |
| **Cache Friendly** | Contiguous memory hone se computer fast read karta hai |

### Array Ke Nuksan (Disadvantages)

| Nuksan | Explanation |
|--------|-------------|
| **Fixed Size** | Ek baar banaya toh bada ya chhota nahi kar sakte |
| **Insert/Delete Slow — O(n)** | Beech me daalna/nikalna = baaki elements shift karo |
| **Memory Waste** | Agar 100 size ka array banaya par 10 hi use kiya — 90 waste! |

> Example — Agar tumhare paas `arr[5] = {10, 20, 30, 40, 50}` hai aur tumhe index 1 pe 15 daalna hai, toh 20, 30, 40, 50 sab ko ek ek position aage shift karna padega. Isliye insertion slow hai!

```
Before: [10] [20] [30] [40] [50]
                ↓ Insert 15 at index 1
Step 1: [10] [20] [30] [40] [50] [  ]   ← 50 shifted
Step 2: [10] [20] [30] [40] [  ] [50]   ← 40 shifted
Step 3: [10] [20] [30] [  ] [40] [50]   ← 30 shifted
Step 4: [10] [20] [  ] [30] [40] [50]   ← 20 shifted
Step 5: [10] [15] [20] [30] [40] [50]   ← 15 inserted!
```

> Yaad Rakho — Array tab best hai jab tumhe **size pehle se pata ho** aur mostly **index se access** karna ho. Agar bahut insert/delete karna hai toh Linked List better hai!
