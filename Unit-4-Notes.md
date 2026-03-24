# UNIT IV: Searching, Sorting & Algorithm Analysis
# इकाई IV: खोज, छंटाई और एल्गोरिदम विश्लेषण

---

## 1. Analysis of Algorithm / एल्गोरिदम का विश्लेषण

### English:
**Algorithm Analysis** is the process of finding the computational complexity of algorithms — how much **time** and **space** an algorithm requires.

**Why analyze algorithms?**
- To compare different algorithms for the same problem
- To predict performance before implementation
- To understand how the algorithm scales with input size

**Two types of analysis:**
1. **Time Complexity:** How much time an algorithm takes (number of operations)
2. **Space Complexity:** How much memory an algorithm uses

### Hindi:
**एल्गोरिदम विश्लेषण** एल्गोरिदम की कम्प्यूटेशनल जटिलता (complexity) ज्ञात करने की प्रक्रिया है — एल्गोरिदम को कितना **समय** और कितनी **जगह** चाहिए।

**विश्लेषण क्यों करें?**
- एक ही समस्या के लिए विभिन्न एल्गोरिदम की तुलना करने के लिए
- implementation से पहले प्रदर्शन का अनुमान लगाने के लिए
- यह समझने के लिए कि input के आकार के साथ एल्गोरिदम कैसे स्केल करता है

---

## 2. Big O Notation / बिग ओ नोटेशन

### English:
**Big O Notation** describes the **upper bound** (worst case) of an algorithm's time complexity. It tells how the runtime grows as input size `n` increases.

**Common Big O Complexities (best to worst):**

| Notation | Name | Example |
|----------|------|---------|
| O(1) | Constant | Array access by index |
| O(log n) | Logarithmic | Binary Search |
| O(n) | Linear | Linear Search |
| O(n log n) | Linearithmic | Merge Sort, Quick Sort (avg) |
| O(n²) | Quadratic | Bubble Sort, Selection Sort |
| O(n³) | Cubic | Matrix multiplication |
| O(2ⁿ) | Exponential | Tower of Hanoi |

**Growth Rate Comparison (n = 1000):**
```
O(1)       = 1
O(log n)   = ~10
O(n)       = 1,000
O(n log n) = ~10,000
O(n²)      = 1,000,000
O(n³)      = 1,000,000,000
O(2ⁿ)      = (astronomical!)
```

**Rules for calculating Big O:**
1. **Drop constants:** O(2n) → O(n)
2. **Drop lower order terms:** O(n² + n) → O(n²)
3. **Consider worst case**

**Examples:**
```c
// O(1) - Constant
int getFirst(int arr[]) {
    return arr[0];
}

// O(n) - Linear
int sum(int arr[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++)  // runs n times
        total += arr[i];
    return total;
}

// O(n²) - Quadratic
void printPairs(int arr[], int n) {
    for (int i = 0; i < n; i++)        // runs n times
        for (int j = 0; j < n; j++)    // runs n times for each i
            printf("%d, %d\n", arr[i], arr[j]);
}

// O(log n) - Logarithmic
// (Binary Search - each step halves the problem)
```

**Other Notations:**
- **Ω (Omega):** Lower bound (best case)
- **Θ (Theta):** Tight bound (average case)
- **Big O:** Upper bound (worst case) ← most commonly used

### Hindi:
**Big O नोटेशन** एल्गोरिदम की समय जटिलता की **ऊपरी सीमा** (worst case) बताता है। यह बताता है कि input का आकार `n` बढ़ने पर runtime कैसे बढ़ता है।

**Big O गणना के नियम:**
1. **स्थिरांक (constants) हटाएं:** O(2n) → O(n)
2. **निम्न क्रम के पद हटाएं:** O(n² + n) → O(n²)
3. **सबसे खराब स्थिति (worst case) पर विचार करें**

---

## 3. Searching / खोज

### 3.1 Sequential (Linear) Search / अनुक्रमिक (रैखिक) खोज

### English:
**Linear Search** checks each element of the array one by one from beginning to end until the desired element is found or the array is exhausted.

```
Algorithm LinearSearch(arr, n, key):
Step 1: Set i = 0
Step 2: WHILE i < n DO
Step 3:     IF arr[i] = key THEN
                Return i (found at index i)
Step 4:     i = i + 1
Step 5: Return -1 (not found)
```

```c
int linearSearch(int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key)
            return i;   // Found
    }
    return -1;  // Not found
}
```

**Example:**
```
Array: [5, 3, 8, 1, 9, 2]
Search for: 8

Step 1: Compare 5 with 8 → No match
Step 2: Compare 3 with 8 → No match
Step 3: Compare 8 with 8 → Match found at index 2!
```

**Complexity:**
- **Best Case:** O(1) — element found at first position
- **Worst Case:** O(n) — element at last position or not found
- **Average Case:** O(n/2) = O(n)

**Advantages:** Works on unsorted arrays, simple to implement
**Disadvantages:** Slow for large datasets

### Hindi:
**रैखिक खोज** ऐरे के प्रत्येक तत्व को शुरुआत से अंत तक एक-एक करके जांचता है जब तक वांछित तत्व नहीं मिल जाता या ऐरे समाप्त नहीं हो जाता।

**जटिलता:**
- **सर्वोत्तम:** O(1) — तत्व पहले स्थान पर
- **सबसे खराब:** O(n) — तत्व अंतिम स्थान पर या नहीं मिला
- **फायदा:** अनसॉर्टेड ऐरे पर काम करता है
- **नुकसान:** बड़े डेटासेट के लिए धीमा

---

### 3.2 Binary Search / बाइनरी खोज

### English:
**Binary Search** works on **sorted arrays** only. It repeatedly divides the search interval in half.

```
Algorithm BinarySearch(arr, low, high, key):
Step 1: WHILE low <= high DO
Step 2:     mid = (low + high) / 2
Step 3:     IF arr[mid] = key THEN
                Return mid
Step 4:     ELSE IF arr[mid] < key THEN
                low = mid + 1
Step 5:     ELSE
                high = mid - 1
Step 6: Return -1 (not found)
```

```c
int binarySearch(int arr[], int low, int high, int key) {
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == key)
            return mid;
        else if (arr[mid] < key)
            low = mid + 1;
        else
            high = mid - 1;
    }
    return -1;
}
```

**Example:**
```
Sorted Array: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
Search for: 23

Step 1: low=0, high=9, mid=4 → arr[4]=16 < 23 → low=5
Step 2: low=5, high=9, mid=7 → arr[7]=56 > 23 → high=6
Step 3: low=5, high=6, mid=5 → arr[5]=23 = 23 → Found at index 5!
```

**Complexity:**
- **Best Case:** O(1) — element at middle
- **Worst Case:** O(log n) — element at end of search
- **Average Case:** O(log n)

### Hindi:
**बाइनरी खोज** केवल **सॉर्ट किए गए ऐरे** पर काम करती है। यह बार-बार खोज अंतराल को आधे में विभाजित करती है।

**कैसे काम करता है:**
1. मध्य तत्व (mid) खोजें
2. अगर mid = key → मिल गया
3. अगर mid < key → दायें हिस्से में खोजें (low = mid + 1)
4. अगर mid > key → बायें हिस्से में खोजें (high = mid - 1)

**जटिलता:** O(log n)

---

### 3.3 Comparison / तुलना

| Feature | Linear Search | Binary Search |
|---------|--------------|---------------|
| Array | Sorted or Unsorted | Must be Sorted |
| Approach | Sequential | Divide and Conquer |
| Time Complexity | O(n) | O(log n) |
| Space | O(1) | O(1) iterative, O(log n) recursive |
| Best for | Small datasets | Large sorted datasets |
| Implementation | Simple | Slightly complex |

---

## 4. Sorting / छंटाई (सॉर्टिंग)

### English:
**Sorting** is the process of arranging elements in a specific order (ascending or descending).

**Types:**
1. **Internal Sorting:** All data in main memory (RAM). Examples: Bubble, Selection, Insertion, Quick, Heap
2. **External Sorting:** Data too large for memory, stored on disk. Example: Merge Sort on files

### Hindi:
**सॉर्टिंग** तत्वों को एक विशिष्ट क्रम (आरोही या अवरोही) में व्यवस्थित करने की प्रक्रिया है।

**प्रकार:**
1. **आंतरिक सॉर्टिंग:** सारा डेटा मुख्य मेमोरी (RAM) में
2. **बाह्य सॉर्टिंग:** डेटा मेमोरी के लिए बहुत बड़ा, डिस्क पर संग्रहीत

---

### 4.1 Bubble Sort / बबल सॉर्ट

### English:
**Bubble Sort** repeatedly compares adjacent elements and swaps them if they are in the wrong order. Largest element "bubbles up" to the end in each pass.

```
Algorithm BubbleSort(arr, n):
Step 1: FOR i = 0 to n-2 DO
Step 2:     FOR j = 0 to n-i-2 DO
Step 3:         IF arr[j] > arr[j+1] THEN
                    Swap arr[j] and arr[j+1]
```

```c
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}
```

**Example: Sort [5, 3, 8, 1, 2]**
```
Pass 1: [5,3,8,1,2] → [3,5,8,1,2] → [3,5,8,1,2] → [3,5,1,8,2] → [3,5,1,2,8]
Pass 2: [3,5,1,2,8] → [3,5,1,2,8] → [3,1,5,2,8] → [3,1,2,5,8]
Pass 3: [3,1,2,5,8] → [1,3,2,5,8] → [1,2,3,5,8]
Pass 4: [1,2,3,5,8] → Already sorted!

Result: [1, 2, 3, 5, 8]
```

**Complexity:** Best: O(n), Worst: O(n²), Average: O(n²)
**Space:** O(1) — In-place sorting
**Stable:** Yes

### Hindi:
**बबल सॉर्ट** बार-बार आसन्न (adjacent) तत्वों की तुलना करता है और गलत क्रम में होने पर उन्हें swap करता है। सबसे बड़ा तत्व प्रत्येक pass में अंत में "ऊपर उठता" है।

---

### 4.2 Selection Sort / सिलेक्शन सॉर्ट

### English:
**Selection Sort** finds the minimum element from the unsorted part and places it at the beginning.

```
Algorithm SelectionSort(arr, n):
Step 1: FOR i = 0 to n-2 DO
Step 2:     min_idx = i
Step 3:     FOR j = i+1 to n-1 DO
Step 4:         IF arr[j] < arr[min_idx] THEN
                    min_idx = j
Step 5:     Swap arr[i] and arr[min_idx]
```

```c
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx])
                min_idx = j;
        }
        int temp = arr[i];
        arr[i] = arr[min_idx];
        arr[min_idx] = temp;
    }
}
```

**Example: Sort [64, 25, 12, 22, 11]**
```
Pass 1: Find min(64,25,12,22,11)=11, Swap 64↔11 → [11, 25, 12, 22, 64]
Pass 2: Find min(25,12,22,64)=12, Swap 25↔12    → [11, 12, 25, 22, 64]
Pass 3: Find min(25,22,64)=22, Swap 25↔22        → [11, 12, 22, 25, 64]
Pass 4: Find min(25,64)=25, No swap needed        → [11, 12, 22, 25, 64]

Result: [11, 12, 22, 25, 64]
```

**Complexity:** Best: O(n²), Worst: O(n²), Average: O(n²)
**Space:** O(1) — In-place
**Stable:** No

### Hindi:
**सिलेक्शन सॉर्ट** अनसॉर्टेड भाग से सबसे छोटा तत्व खोजता है और उसे शुरुआत में रखता है।

**प्रत्येक pass में:**
1. बचे हुए (unsorted) तत्वों में सबसे छोटा खोजें
2. उसे सही स्थान पर swap करें

---

### 4.3 Insertion Sort / इंसर्शन सॉर्ट

### English:
**Insertion Sort** builds the sorted array one element at a time by inserting each element into its correct position, like sorting playing cards.

```
Algorithm InsertionSort(arr, n):
Step 1: FOR i = 1 to n-1 DO
Step 2:     key = arr[i]
Step 3:     j = i - 1
Step 4:     WHILE j >= 0 AND arr[j] > key DO
Step 5:         arr[j+1] = arr[j]
Step 6:         j = j - 1
Step 7:     arr[j+1] = key
```

```c
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}
```

**Example: Sort [5, 3, 8, 1, 2]**
```
Initial: [5, 3, 8, 1, 2]

i=1: key=3, compare with 5, shift 5 right → [3, 5, 8, 1, 2]
i=2: key=8, compare with 5, 8>5 no shift   → [3, 5, 8, 1, 2]
i=3: key=1, shift 8,5,3 right              → [1, 3, 5, 8, 2]
i=4: key=2, shift 8,5,3 right              → [1, 2, 3, 5, 8]

Result: [1, 2, 3, 5, 8]
```

**Complexity:** Best: O(n) (already sorted), Worst: O(n²), Average: O(n²)
**Space:** O(1)
**Stable:** Yes

### Hindi:
**इंसर्शन सॉर्ट** एक बार में एक तत्व लेकर उसे सही स्थान पर डालता है, जैसे ताश के पत्ते सॉर्ट करते हैं।

---

### 4.4 Quick Sort / क्विक सॉर्ट

### English:
**Quick Sort** is a divide-and-conquer algorithm. It picks a **pivot** element and partitions the array around the pivot.

**Steps:**
1. Choose a pivot (usually first, last, or middle element)
2. Partition: Place all elements < pivot on left, all > pivot on right
3. Recursively apply to left and right sub-arrays

```
Algorithm QuickSort(arr, low, high):
Step 1: IF low < high THEN
Step 2:     pi = Partition(arr, low, high)
Step 3:     QuickSort(arr, low, pi - 1)
Step 4:     QuickSort(arr, pi + 1, high)

Algorithm Partition(arr, low, high):
Step 1: pivot = arr[high]
Step 2: i = low - 1
Step 3: FOR j = low to high - 1 DO
Step 4:     IF arr[j] <= pivot THEN
Step 5:         i = i + 1
Step 6:         Swap arr[i] and arr[j]
Step 7: Swap arr[i+1] and arr[high]
Step 8: Return i + 1
```

```c
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}
```

**Example: Sort [8, 3, 5, 1, 4, 2]**
```
Pivot = 2 (last element)

Partition: elements ≤ 2 go left, > 2 go right
[1, 2, 5, 8, 4, 3]
     ↑ pivot at index 1

Left: [1]  → already sorted
Right: [5, 8, 4, 3] → recursively quicksort

Continue recursion until fully sorted...
Result: [1, 2, 3, 4, 5, 8]
```

**Complexity:** Best: O(n log n), Worst: O(n²) (already sorted), Average: O(n log n)
**Space:** O(log n) (recursion stack)
**Stable:** No

### Hindi:
**क्विक सॉर्ट** एक divide-and-conquer एल्गोरिदम है। यह एक **pivot** तत्व चुनता है और ऐरे को pivot के चारों ओर विभाजित करता है।

**चरण:**
1. एक pivot चुनें
2. विभाजन: pivot से छोटे तत्व बायें, बड़े दायें
3. बायें और दायें उप-ऐरे पर पुनरावर्ती (recursively) लागू करें

---

### 4.5 Heap Sort / हीप सॉर्ट

### English:
**Heap Sort** uses a **Binary Heap** data structure to sort elements.

**Binary Heap:** A complete binary tree where:
- **Max Heap:** Parent ≥ Children (root is maximum)
- **Min Heap:** Parent ≤ Children (root is minimum)

**Steps:**
1. Build a Max Heap from the array
2. Extract maximum (root) and place at end
3. Reduce heap size and heapify
4. Repeat until heap size is 1

**Heapify Algorithm:**
```c
void heapify(int arr[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;
    if (right < n && arr[right] > arr[largest])
        largest = right;
    if (largest != i) {
        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // Build Max Heap
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Extract elements from heap one by one
    for (int i = n - 1; i > 0; i--) {
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        heapify(arr, i, 0);
    }
}
```

**Example: Sort [4, 10, 3, 5, 1]**
```
Step 1: Build Max Heap
Array: [4, 10, 3, 5, 1]

Tree:       [4]
           /   \
         [10]  [3]
        / \
      [5] [1]

After heapify: [10, 5, 3, 4, 1]

Tree:       [10]
           /    \
         [5]   [3]
        / \
      [4] [1]

Step 2: Extract max, place at end
Swap 10↔1: [1, 5, 3, 4, 10], heapify → [5, 4, 3, 1, |10]
Swap 5↔1:  [1, 4, 3, 5, |10], heapify → [4, 1, 3, |5, 10]
Swap 4↔3:  [3, 1, 4, |5, 10], heapify → [3, 1, |4, 5, 10]
Swap 3↔1:  [1, 3, |4, 5, 10] → [1, |3, 4, 5, 10]

Result: [1, 3, 4, 5, 10]
```

**Complexity:** Best: O(n log n), Worst: O(n log n), Average: O(n log n)
**Space:** O(1)
**Stable:** No

### Hindi:
**हीप सॉर्ट** तत्वों को सॉर्ट करने के लिए **बाइनरी हीप** डेटा स्ट्रक्चर का उपयोग करता है।

**चरण:**
1. ऐरे से Max Heap बनाएं
2. अधिकतम (root) निकालें और अंत में रखें
3. हीप का आकार कम करें और heapify करें
4. जब तक हीप का आकार 1 न हो, दोहराएं

---

## 5. Comparison of Sorting Methods / सॉर्टिंग विधियों की तुलना

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| **Bubble Sort** | O(n) | O(n²) | O(n²) | O(1) | Yes |
| **Selection Sort** | O(n²) | O(n²) | O(n²) | O(1) | No |
| **Insertion Sort** | O(n) | O(n²) | O(n²) | O(1) | Yes |
| **Quick Sort** | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| **Heap Sort** | O(n log n) | O(n log n) | O(n log n) | O(1) | No |

**When to use which? / कब कौन सा उपयोग करें?**
- **Small data (n < 50):** Insertion Sort (simple, efficient for small n)
- **Nearly sorted data:** Insertion Sort (best case O(n))
- **General purpose:** Quick Sort (fastest average case)
- **Guaranteed O(n log n):** Heap Sort (worst case O(n log n))
- **Stability needed:** Bubble Sort or Insertion Sort

### Hindi:
| एल्गोरिदम | सबसे अच्छा | औसत | सबसे खराब | स्थान | स्थिर |
|-----------|-----------|------|----------|-------|------|
| बबल सॉर्ट | O(n) | O(n²) | O(n²) | O(1) | हाँ |
| सिलेक्शन सॉर्ट | O(n²) | O(n²) | O(n²) | O(1) | नहीं |
| इंसर्शन सॉर्ट | O(n) | O(n²) | O(n²) | O(1) | हाँ |
| क्विक सॉर्ट | O(n log n) | O(n log n) | O(n²) | O(log n) | नहीं |
| हीप सॉर्ट | O(n log n) | O(n log n) | O(n log n) | O(1) | नहीं |

---

## Important Questions / महत्वपूर्ण प्रश्न

1. What is Big O notation? Explain with examples. / Big O नोटेशन क्या है? उदाहरणों सहित समझाइए।
2. Explain Linear Search with algorithm and example. / रैखिक खोज को एल्गोरिदम और उदाहरण सहित समझाइए।
3. Explain Binary Search with algorithm and example. / बाइनरी खोज को एल्गोरिदम और उदाहरण सहित समझाइए।
4. Compare Linear and Binary Search. / रैखिक और बाइनरी खोज की तुलना करें।
5. Sort the array [5, 3, 8, 1, 2] using Bubble Sort. Show all passes. / बबल सॉर्ट से सॉर्ट करें।
6. Explain Quick Sort with partition algorithm. / क्विक सॉर्ट को partition एल्गोरिदम सहित समझाइए।
7. What is Heap Sort? Explain with example. / हीप सॉर्ट क्या है? उदाहरण सहित समझाइए।
8. Compare all sorting algorithms. / सभी सॉर्टिंग एल्गोरिदम की तुलना करें।
9. Differentiate between Internal and External Sorting. / आंतरिक और बाह्य सॉर्टिंग में अंतर बताइए।
10. What is algorithm complexity? Explain time and space complexity. / एल्गोरिदम जटिलता क्या है? समय और स्थान जटिलता समझाइए।
