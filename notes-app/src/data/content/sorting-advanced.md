## Advanced Sorting — Quick Sort & Heap Sort

Ab hum aisi sorting algorithms padhenge jo **O(n²) se fast** hain — matlab bade data pe bhi achhe se kaam karti hain!

---

## Quick Sort / क्विक सॉर्ट — Sabse Popular Sorting

### Idea — Divide and Conquer:

1. Ek element choose karo — use **Pivot** bolte hain
2. Array ko 2 parts me **partition** karo:
   - Left part: Pivot se **chhote** elements
   - Right part: Pivot se **bade** elements
3. Ab dono parts pe **same kaam repeat** karo (recursion!)

> Socho Aise — Class me teacher bole: "Jo mere se chhote hain left me khade ho, jo bade hain right me." Ab dono groups me fir se wahi karo. Jab ek ek bachcha bachega, toh sab sorted!

---

### Full Example: Sort [8, 3, 1, 7, 0, 10, 2]

**Step 1: Pivot = 2** (last element lete hain)

```
Array: [8, 3, 1, 7, 0, 10, 2]
                              ↑ pivot = 2

2 se chhote (left): [1, 0]
2 (pivot): [2]
2 se bade (right): [8, 3, 7, 10]

Result: [1, 0, |2|, 8, 3, 7, 10]
                 ↑ pivot apni FINAL jagah pe hai!
```

**Step 2: Left part [1, 0] sort karo** — Pivot = 0
```
0 se chhote: []
0: [0]
0 se bade: [1]
Result: [0, 1] ✓
```

**Step 3: Right part [8, 3, 7, 10] sort karo** — Pivot = 10
```
10 se chhote: [8, 3, 7]
10: [10]
Result: [..., 10]

[8, 3, 7] — Pivot = 7
7 se chhote: [3]
7: [7]
7 se bade: [8]
Result: [3, 7, 8]
```

**Final Sorted Array: [0, 1, 2, 3, 7, 8, 10]** ✓

---

### C Code:

```c
// Partition function — pivot ko sahi jagah pe rakhta hai
int partition(int arr[], int low, int high) {
    int pivot = arr[high];    // last element = pivot
    int i = low - 1;          // chhote elements ka boundary

    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {    // agar chhota hai pivot se
            i++;
            // swap arr[i] and arr[j]
            int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
    }
    // pivot ko sahi jagah pe rakho
    int t = arr[i+1]; arr[i+1] = arr[high]; arr[high] = t;
    return i + 1;    // pivot ki final position
}

// Quick Sort — recursive function
void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);   // pivot ko jagah pe rakho
        quickSort(arr, low, pi - 1);          // left part sort karo
        quickSort(arr, pi + 1, high);         // right part sort karo
    }
}
```

### Complexity:

| Case | Time | Kab hota hai? |
|------|------|--------------|
| **Best** | O(n log n) | Pivot hamesha beech me aaye |
| **Average** | O(n log n) | Normal case |
| **Worst** | O(n²) | Already sorted array + last element pivot |

**Space: O(log n)** (recursion stack) | **Stable: Nahi**

> Yaad Rakho — Quick Sort average me sabse fast sorting hai! Lekin worst case O(n²) hai jab array already sorted ho.

> Tip — Worst case se bachne ke liye **random pivot** ya **median-of-three** pivot use karo.

**Ek Line Me Samjho:** Quick Sort = Pivot choose karo, chhote left me bade right me, repeat — Average O(n log n)!

---

## Heap Sort / हीप सॉर्ट — Heap Data Structure se Sorting

### Pehle Heap Samjho:

**Max Heap** = Ek complete binary tree jisme **har parent apne children se bada** (ya equal) hota hai.

> Socho Aise — Office me har boss apne employees se senior hai. Boss sabse upar (root) hai.

```
Max Heap Example:        NOT a Heap:
      [90]                   [50]
     /    \                 /    \
   [80]   [70]           [80]   [70]    ← 80 > 50 (parent)
   / \    /              / \              Boss se bada employee!
 [50][60][65]          [30][40]
```

**Important formulas (array me heap):**
- Parent of i = `(i-1)/2`
- Left child of i = `2i + 1`
- Right child of i = `2i + 2`

---

### Heap Sort Kaise Kaam Karta Hai?

**2 bade steps hain:**

**Step 1: Max Heap banao** (Build Heap)
Array ko Max Heap me convert karo — Root pe sabse bada element aa jaayega.

**Step 2: Ek ek karke sort karo**
- Root (sabse bada) ko last element se **swap** karo
- Heap ka size 1 kam karo
- Dubara **heapify** karo (Max Heap property restore karo)
- Repeat!

> Socho Aise — Har baar sabse bade ko uthao aur end me rakh do. Fir baaki me se sabse bada dhundho. Aise sorted ho jaayega!

---

### Example: Sort [4, 10, 3, 5, 1]

**Step 1: Build Max Heap**
```
Array: [4, 10, 3, 5, 1]

Tree form:        Heapify karo:        Max Heap:
    [4]              [10]                [10]
   /   \            /    \              /    \
 [10]  [3]   →   [5]    [3]    →    [5]    [3]
 / \             / \                / \
[5] [1]        [4] [1]           [4] [1]

Max Heap Array: [10, 5, 3, 4, 1]
```

**Step 2: Sorting shuru!**

**Round 1:** Root (10) ko last (1) se swap karo → [1, 5, 3, 4, **10**]
```
Heapify [1, 5, 3, 4]:
    [1]          [5]
   /   \   →    /   \
 [5]  [3]     [4]  [3]
 /             /
[4]          [1]
Array: [5, 4, 3, 1, |10|]
```

**Round 2:** Root (5) ko last (1) se swap karo → [1, 4, 3, **5**, 10]
```
Heapify [1, 4, 3]:
  [1]     →    [4]
 /   \        /   \
[4]  [3]    [1]  [3]
Array: [4, 1, 3, |5|, |10|]
```

**Round 3:** Root (4) ko last (3) se swap → [3, 1, **4**, 5, 10]
```
Heapify [3, 1]:
  [3]       Already Max Heap!
 /
[1]
Array: [3, 1, |4|, |5|, |10|]
```

**Round 4:** Root (3) ko last (1) se swap → [1, **3**, 4, 5, 10]
```
Array: [1, |3|, |4|, |5|, |10|]  ✓ SORTED!
```

---

### C Code:

```c
// Heapify — Max Heap property maintain karo
void heapify(int arr[], int n, int i) {
    int largest = i;           // root ko largest maano
    int l = 2*i + 1;          // left child
    int r = 2*i + 2;          // right child

    if (l < n && arr[l] > arr[largest])    // left bada hai?
        largest = l;
    if (r < n && arr[r] > arr[largest])    // right bada hai?
        largest = r;
    if (largest != i) {                    // agar root sabse bada nahi
        int t = arr[i]; arr[i] = arr[largest]; arr[largest] = t;
        heapify(arr, n, largest);          // neeche bhi fix karo
    }
}

// Heap Sort
void heapSort(int arr[], int n) {
    // Step 1: Max Heap banao
    for (int i = n/2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Step 2: Ek ek karke sort karo
    for (int i = n-1; i > 0; i--) {
        int t = arr[0]; arr[0] = arr[i]; arr[i] = t;  // root ko end me
        heapify(arr, i, 0);   // chhoti heap ko fix karo
    }
}
```

### Complexity:

| Case | Time |
|------|------|
| **Best** | O(n log n) |
| **Average** | O(n log n) |
| **Worst** | O(n log n) |

**Space: O(1)** (in-place!) | **Stable: Nahi**

> Yaad Rakho — Heap Sort ka **worst case bhi O(n log n)** hai — ye Quick Sort se better hai worst case me!

**Ek Line Me Samjho:** Heap Sort = Max Heap banao, sabse bade ko end me swap karo, repeat — O(n log n) guaranteed!

---

## Saare Sorting Algorithms Ka Final Comparison:

| Algorithm | Best | Average | Worst | Space | Stable? | Kab Use Karein? |
|-----------|------|---------|-------|-------|---------|----------------|
| **Bubble** | O(n) | O(n²) | O(n²) | O(1) | Haan | Padhai ke liye hi |
| **Selection** | O(n²) | O(n²) | O(n²) | O(1) | Nahi | Swaps kam chahiye toh |
| **Insertion** | O(n) | O(n²) | O(n²) | O(1) | Haan | Nearly sorted / chhota data |
| **Quick** | O(n log n) | O(n log n) | O(n²) | O(log n) | Nahi | **General purpose best!** |
| **Heap** | O(n log n) | O(n log n) | O(n log n) | O(1) | Nahi | Guaranteed O(n log n) chahiye toh |

> Yaad Rakho — Quick Sort = Real world me sabse popular. Heap Sort = Jab worst case guaranteed fast chahiye. Basic sorts = Chhote data ya padhai ke liye.

> Tip — Exam me ye table direct question ban sakta hai! Saari values yaad rakho, especially worst case aur stable/unstable.
