## Searching / खोजना — Array me Element Kaise Dhundein?

Searching matlab ek **array me koi specific value dhundna**. Do main methods hain:

---

## Linear Search / रैखिक खोज — Ek Ek Karke Dekho

Sabse simple method — array ke **pehle element se shuru karo** aur **ek ek karke check** karo jab tak mil na jaaye.

> Socho Aise — Tumhe apni notebook dhundni hai bag me. Ek ek cheez nikalo, dekho — ye hai kya? Nahi? Agli nikalo. Haan? Mil gayi!

### Kaise kaam karta hai?

```
Array: [7, 2, 9, 4, 1]     Key (dhundna hai): 9

Step 1: arr[0] = 7  → 7 == 9? ❌ Nahi, aage badho
Step 2: arr[1] = 2  → 2 == 9? ❌ Nahi, aage badho
Step 3: arr[2] = 9  → 9 == 9? ✅ HAAN! Mil gaya index 2 pe!

Return: 2 (index)
```

### C Code:

```c
int linearSearch(int arr[], int n, int key) {
    for (int i = 0; i < n; i++)     // ek ek karke check karo
        if (arr[i] == key)           // agar mil gaya
            return i;                // index return karo
    return -1;                       // nahi mila toh -1
}
```

### Complexity:

| Case | Kab hota hai? | Time |
|------|--------------|------|
| **Best Case** | Pehle hi element pe mil gaya | **O(1)** |
| **Worst Case** | Last me mila ya mila hi nahi | **O(n)** |
| **Average Case** | Beech me kahin mila | **O(n/2) = O(n)** |

> Tip — Linear Search pe **sorted hona zaroori nahi** — kisi bhi array pe kaam karta hai!

**Ek Line Me Samjho:** Linear Search = Ek ek karke dekho, mil jaaye toh ruk jaao.

---

## Binary Search / बाइनरी खोज — Aadhaa Aadhaa Karke Dekho

Ye **bahut fast** hai, lekin **sirf sorted array pe** kaam karta hai.

> Socho Aise — Dictionary me word dhundho. Tum beech se kholte ho — agar word pehle aata hai toh pehle half me dekhte ho, warna baad wale half me. Har baar **aadha hissa remove** ho jaata hai!

### Kaise kaam karta hai?

**3 pointers hote hain:** `low` (shuru), `high` (end), `mid` (beech)

```
Step 1: mid nikalo = (low + high) / 2
Step 2: Agar arr[mid] == key → Mil gaya! 🎉
Step 3: Agar arr[mid] < key  → Left half chhod do, low = mid + 1
Step 4: Agar arr[mid] > key  → Right half chhod do, high = mid - 1
Step 5: Repeat jab tak low <= high
```

---

### Full Example: Search **23** in [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]

```
Array:   [2,  5,  8, 12, 16, 23, 38, 56, 72, 91]
Index:    0   1   2   3   4   5   6   7   8   9

Key = 23
```

**Step 1:** low=0, high=9, mid = (0+9)/2 = **4**
```
 [2,  5,  8, 12, |16|, 23, 38, 56, 72, 91]
                   ↑ mid
arr[4] = 16.  16 < 23?  HAAN → left half chhod do, low = 5
```

**Step 2:** low=5, high=9, mid = (5+9)/2 = **7**
```
                  [23, 38, |56|, 72, 91]
                             ↑ mid
arr[7] = 56.  56 > 23?  HAAN → right half chhod do, high = 6
```

**Step 3:** low=5, high=6, mid = (5+6)/2 = **5**
```
                  [|23|, 38]
                    ↑ mid
arr[5] = 23.  23 == 23?  MIL GAYA! 🎉 Return index 5
```

> Yaad Rakho — Sirf 3 steps me 10 elements me se dhund liya! Linear Search me 6 steps lagte.

### C Code:

```c
int binarySearch(int arr[], int low, int high, int key) {
    while (low <= high) {
        int mid = (low + high) / 2;   // beech wala index

        if (arr[mid] == key)           // MIL GAYA!
            return mid;
        else if (arr[mid] < key)       // key right half me hai
            low = mid + 1;
        else                           // key left half me hai
            high = mid - 1;
    }
    return -1;  // nahi mila
}
```

### Complexity:

| Case | Kab hota hai? | Time |
|------|--------------|------|
| **Best Case** | Mid pe hi mil gaya | **O(1)** |
| **Worst Case** | Bahut baar aadhaa karna pada | **O(log n)** |

> Socho Aise — 1,000,000 (10 lakh) elements me Binary Search sirf ~20 steps me dhund lega! Linear Search ko worst case me 10 lakh steps lagenge!

**Ek Line Me Samjho:** Binary Search = Sorted array me aadhaa aadhaa karke dhundho — O(log n) fast!

---

## Linear vs Binary Search — Kaunsa Kab Use Karein?

| Feature | Linear Search | Binary Search |
|---------|--------------|---------------|
| **Array sorted hona chahiye?** | Nahi, koi bhi array | Haan, sirf sorted! |
| **Time Complexity** | O(n) — slow | O(log n) — fast |
| **Approach** | Ek ek karke dekho | Aadhaa aadhaa karo |
| **Small array ke liye** | Theek hai | Overkill |
| **Large array ke liye** | Bahut slow | Best choice! |
| **Simple hai?** | Bahut simple | Thoda tricky |

> Tip — **Chhota array aur unsorted?** → Linear Search use karo.
> **Bada array aur sorted?** → Binary Search use karo — fark zameen aasman ka hai!

---

### Exam Quick Bites:

> Yaad Rakho — Binary Search me **sorted array zaroori** hai! Bina sort ke Binary Search galat answer dega.

> Yaad Rakho — Binary Search ka **mid formula**: mid = (low + high) / 2. Ye kabhi mat bhulna!

> Yaad Rakho — Linear Search ka worst case O(n), Binary Search ka worst case O(log n). Fark bahut bada hai!
