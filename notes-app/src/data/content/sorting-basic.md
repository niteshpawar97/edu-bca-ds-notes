## Basic Sorting Algorithms / छांटना — Data Ko Order Me Lagaao

Sorting matlab data ko **ascending (chhota se bada)** ya **descending (bada se chhota)** order me lagaana.

> Socho Aise — Taash ke patte haath me hain, tum unhe chhote se bade order me laga rahe ho. Yehi sorting hai!

---

## Bubble Sort / बबल सॉर्ट — Sabse Simple

### Idea:
Paas paas wale (adjacent) elements ko **compare** karo. Agar galat order me hain toh **swap** karo. Har pass me sabse bada element **bubble** hokar end me pahuch jaata hai.

> Socho Aise — Paani me sabse bada bubble upar aata hai. Waise hi har round me sabse bada number end me chala jaata hai!

### Step-by-step Example: Sort [5, 3, 8, 1, 2]

**Pass 1:** (Sabse bada element end me jaayega)
```
[5, 3, 8, 1, 2]  →  5 > 3? HAAN, swap  →  [3, 5, 8, 1, 2]
[3, 5, 8, 1, 2]  →  5 > 8? NAHI           [3, 5, 8, 1, 2]
[3, 5, 8, 1, 2]  →  8 > 1? HAAN, swap  →  [3, 5, 1, 8, 2]
[3, 5, 1, 8, 2]  →  8 > 2? HAAN, swap  →  [3, 5, 1, 2, |8|]
                                             8 apni jagah pahuch gaya! ✓
```

**Pass 2:** (Ab 8 ko chhod do, baaki me sabse bada dhundho)
```
[3, 5, 1, 2, 8]  →  3 > 5? NAHI           [3, 5, 1, 2, 8]
[3, 5, 1, 2, 8]  →  5 > 1? HAAN, swap  →  [3, 1, 5, 2, 8]
[3, 1, 5, 2, 8]  →  5 > 2? HAAN, swap  →  [3, 1, 2, |5|, 8]
                                             5 bhi apni jagah! ✓
```

**Pass 3:**
```
[3, 1, 2, 5, 8]  →  3 > 1? HAAN, swap  →  [1, 3, 2, 5, 8]
[1, 3, 2, 5, 8]  →  3 > 2? HAAN, swap  →  [1, 2, |3|, 5, 8]
                                             3 bhi set! ✓
```

**Pass 4:**
```
[1, 2, 3, 5, 8]  →  1 > 2? NAHI  →  [1, 2, 3, 5, 8]  ✓ SORTED!
```

### C Code:

```c
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++)           // n-1 passes
        for (int j = 0; j < n-i-1; j++)     // har pass me kam comparisons
            if (arr[j] > arr[j+1]) {        // adjacent compare
                int t = arr[j];             // swap!
                arr[j] = arr[j+1];
                arr[j+1] = t;
            }
}
```

> Tip — `n-i-1` kyun? Kyunki har pass ke baad last ke elements already sorted hain, unhe dobara check karne ki zaroorat nahi!

**Time: O(n²)** | Space: O(1) | **Stable: Haan**

> Yaad Rakho — Bubble Sort = Adjacent elements compare + swap. Har pass me sabse bada end me.

---

## Selection Sort / सिलेक्शन सॉर्ट — Sabse Chhota Dhundho

### Idea:
Puri array me **sabse chhota element dhundho** aur use **pehle position pe rakho**. Fir baaki me se sabse chhota dhundho aur **doosri position** pe rakho. Repeat!

> Socho Aise — Exam me sabse topper ko first rank do, fir baaki me se topper ko second rank, aur aisa karte jaao!

### Step-by-step Example: Sort [64, 25, 12, 22, 11]

**Pass 1:** Puri array [64, 25, 12, 22, 11] me sabse chhota dhundho
```
Sabse chhota = 11 (index 4)
11 aur 64 ko swap karo
→ [|11|, 25, 12, 22, 64]    11 apni jagah pe! ✓
```

**Pass 2:** Baaki [25, 12, 22, 64] me sabse chhota dhundho
```
Sabse chhota = 12 (index 2)
12 aur 25 ko swap karo
→ [11, |12|, 25, 22, 64]    12 bhi set! ✓
```

**Pass 3:** Baaki [25, 22, 64] me sabse chhota dhundho
```
Sabse chhota = 22 (index 3)
22 aur 25 ko swap karo
→ [11, 12, |22|, 25, 64]    22 bhi! ✓
```

**Pass 4:** Baaki [25, 64] — 25 chhota hai, already sahi jagah
```
→ [11, 12, 22, |25|, 64]    All sorted! ✓
```

### C Code:

```c
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n-1; i++) {
        int min = i;                        // assume i chhota hai
        for (int j = i+1; j < n; j++)
            if (arr[j] < arr[min])          // chhota mila?
                min = j;                     // min update karo
        int t = arr[i];                     // swap minimum with position i
        arr[i] = arr[min];
        arr[min] = t;
    }
}
```

**Time: O(n²) hamesha** | Space: O(1) | **Stable: Nahi**

> Yaad Rakho — Selection Sort = Minimum dhundho, sahi jagah pe rakho. Simple but slow!

> Tip — Selection Sort me **swap kam** hote hain (har pass me sirf 1), lekin **comparisons bahut** hote hain.

---

## Insertion Sort / इंसर्शन सॉर्ट — Cards Sort Karna

### Idea:
Jaise tum **taash ke patte** sort karte ho — ek naya patta uthao aur usse **sahi jagah pe insert** kar do already sorted wale group me.

> Socho Aise — Haath me sorted patte hain: [3, 7, 10]. Naya patta aaya 5. Toh 5 ko 3 ke baad aur 7 se pehle daal do → [3, 5, 7, 10]. Yehi Insertion Sort hai!

### Step-by-step Example: Sort [5, 3, 8, 1, 2]

```
Shuru me: [5] sorted hai (ek element toh sorted hi hota hai)
```

**i=1: key = 3**
```
Sorted part: [5]   Insert karna hai: 3
3 < 5? HAAN → 5 ko right shift karo → [_, 5, 8, 1, 2]
3 ko khaali jagah pe daalo          → [3, 5, 8, 1, 2] ✓
Sorted: [3, 5]
```

**i=2: key = 8**
```
Sorted part: [3, 5]   Insert karna hai: 8
8 > 5? HAAN → 8 already sahi jagah hai → [3, 5, 8, 1, 2] ✓
Sorted: [3, 5, 8]
```

**i=3: key = 1**
```
Sorted part: [3, 5, 8]   Insert karna hai: 1
1 < 8? HAAN → 8 right shift  → [3, 5, _, 8, 2]
1 < 5? HAAN → 5 right shift  → [3, _, 5, 8, 2]
1 < 3? HAAN → 3 right shift  → [_, 3, 5, 8, 2]
1 ko daalo                    → [1, 3, 5, 8, 2] ✓
Sorted: [1, 3, 5, 8]
```

**i=4: key = 2**
```
Sorted part: [1, 3, 5, 8]   Insert karna hai: 2
2 < 8? HAAN → 8 right shift  → [1, 3, 5, _, 8]
2 < 5? HAAN → 5 right shift  → [1, 3, _, 5, 8]
2 < 3? HAAN → 3 right shift  → [1, _, 3, 5, 8]
2 < 1? NAHI → 2 ko yahan daalo → [1, 2, 3, 5, 8] ✓ SORTED!
```

### C Code:

```c
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {      // 1 se shuru (0 already sorted)
        int key = arr[i];              // naya element uthao
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {  // sahi jagah dhundho
            arr[j+1] = arr[j];            // bade elements shift karo
            j--;
        }
        arr[j+1] = key;               // key ko sahi jagah daalo
    }
}
```

**Time: Best O(n), Worst O(n²)** | Space: O(1) | **Stable: Haan**

> Yaad Rakho — Insertion Sort nearly sorted data pe **bahut fast** hai — Best case O(n)! Real life me chhote datasets ke liye best hai.

---

## Teeno Ka Comparison — Quick Table:

| Feature | Bubble Sort | Selection Sort | Insertion Sort |
|---------|------------|---------------|---------------|
| **Idea** | Adjacent swap | Minimum dhundho | Sahi jagah insert |
| **Best Time** | O(n) | O(n²) | **O(n)** |
| **Worst Time** | O(n²) | O(n²) | O(n²) |
| **Stable?** | Haan | Nahi | Haan |
| **Space** | O(1) | O(1) | O(1) |
| **Best for** | Padhai ke liye | Swaps kam chahiye toh | Nearly sorted data |

> Tip — Exam me agar "pass-by-pass" trace puchein, toh Bubble Sort me har pass ke baad last element fix hota hai, Selection me pehla, aur Insertion me sorted part badhta jaata hai.

> Yaad Rakho — Teeno basic sorting algorithms ka worst case **O(n²)** hai. Bade data ke liye ye slow hain — tab Quick Sort / Merge Sort use karo!

**Ek Line Me Samjho:** Bubble = adjacent swap, Selection = minimum dhundho, Insertion = sahi jagah daalo. Teeno O(n²)!
