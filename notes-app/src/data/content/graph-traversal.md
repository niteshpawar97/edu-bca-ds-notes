## Graph Traversals — Graph me Ghumna (BFS & DFS)

Graph traversal matlab graph ke **har node ko visit** karna ek systematic tarike se. Do famous methods hain: **BFS** aur **DFS**.

Hum ye graph example use karenge:

```
        [0]
       / | \
     [1] [3] [4]
      |
     [2]

Adjacency:
0 → 1, 3, 4
1 → 0, 2
2 → 1
3 → 0
4 → 0
```

---

## BFS (Breadth First Search) / चौड़ाई-प्रथम खोज

### Idea: Level by Level Jaao

Pehle apne **saare neighbours** visit karo, fir unke neighbours, fir unke neighbours... **Queue** use hota hai.

> Socho Aise — Paani me patthar fenka. Lehren (waves) **dheere dheere bahar** failti hain — pehle pass wale, fir door wale. BFS bhi aise hi kaam karta hai!

> Socho Aise — WhatsApp pe message forward kiya. Pehle tumhare **direct friends** ko milega, fir unke friends ko, fir unke friends ko — level by level!

---

### Step-by-Step Example: BFS from Node 0

**Queue use karenge** (FIFO — First In First Out):

```
Start: Node 0 visit karo, queue me daalo
Queue: [0]       Visited: {0}       Output: 0
```

**Step 1:** Queue se 0 nikalo. 0 ke neighbours: 1, 3, 4 — jo visit nahi hue, queue me daalo
```
Queue: [1, 3, 4]    Visited: {0, 1, 3, 4}    Output: 0, 1, 3, 4
```

**Step 2:** Queue se 1 nikalo. 1 ke neighbours: 0 (visited), 2 (naya!) — 2 ko daalo
```
Queue: [3, 4, 2]    Visited: {0, 1, 3, 4, 2}    Output: 0, 1, 3, 4, 2
```

**Step 3:** Queue se 3 nikalo. 3 ke neighbours: 0 (visited) — kuch naya nahi
```
Queue: [4, 2]    Output remains: 0, 1, 3, 4, 2
```

**Step 4:** Queue se 4 nikalo. 4 ke neighbours: 0 (visited) — kuch naya nahi
```
Queue: [2]    Output remains: 0, 1, 3, 4, 2
```

**Step 5:** Queue se 2 nikalo. 2 ke neighbours: 1 (visited) — kuch naya nahi
```
Queue: []  EMPTY!  Done! ✓
```

**Final BFS Order: 0, 1, 3, 4, 2**

```
Levels dikhte hain aise:
Level 0:     [0]          ← pehle ye visit
Level 1:  [1] [3] [4]     ← fir ye sab
Level 2:  [2]             ← fir ye
```

---

### C Code:

```c
void BFS(int graph[][MAX], int start, int n) {
    int visited[MAX] = {0};          // sab unvisited
    int queue[MAX], front = 0, rear = 0;

    visited[start] = 1;             // starting node visit
    queue[rear++] = start;          // queue me daalo

    while (front < rear) {          // jab tak queue khaali na ho
        int v = queue[front++];     // queue se nikalo (FIFO)
        printf("%d ", v);           // print karo

        for (int i = 0; i < n; i++)
            if (graph[v][i] == 1 && !visited[i]) {  // connected + unvisited?
                visited[i] = 1;                       // mark visited
                queue[rear++] = i;                    // queue me daalo
            }
    }
}
```

> Yaad Rakho — BFS = **Queue** (FIFO). Level by level. Shortest path milta hai unweighted graph me!

**Ek Line Me Samjho:** BFS = Queue use karo, pehle paas wale visit karo, fir door wale — level by level!

---

## DFS (Depth First Search) / गहराई-प्रथम खोज

### Idea: Gehrayi Me Jaao Pehle

Ek raaste pe **jitna deep ja sakte ho jaao**, jab aage nahi ja sakte toh **wapas aao** (backtrack) aur doosra raasta try karo. **Stack/Recursion** use hota hai.

> Socho Aise — Ek bhool bhulaiyya (maze) me ho. Ek raasta pakdo, seedha chalo jab tak dead end na aaye. Dead end aaye toh wapas aao aur doosra raasta lo. Yehi DFS hai!

> Socho Aise — YouTube pe ek video dekhi, recommended video click ki, fir uski recommended click ki... gehrayi me chale gaye! Fir wapas aake doosri video dekhi.

---

### Step-by-Step Example: DFS from Node 0

**Recursion/Stack use karenge** (LIFO — Last In First Out):

```
Start: Node 0 visit karo
Stack: [0]     Visited: {0}     Output: 0
```

**Step 1:** 0 ka pehla unvisited neighbour = 1. Jaao 1 pe.
```
Stack: [0, 1]     Visited: {0, 1}     Output: 0, 1
```

**Step 2:** 1 ka pehla unvisited neighbour = 2. Jaao 2 pe. (Gehrayi me ja rahe!)
```
Stack: [0, 1, 2]     Visited: {0, 1, 2}     Output: 0, 1, 2
```

**Step 3:** 2 ke neighbours: 1 (visited). Koi naya nahi! DEAD END — **backtrack** karo.
```
Stack: [0, 1]     Back to node 1
```

**Step 4:** 1 ke baaki neighbours: 0 (visited). Fir backtrack.
```
Stack: [0]     Back to node 0
```

**Step 5:** 0 ka agla unvisited neighbour = 3. Jaao!
```
Stack: [0, 3]     Visited: {0, 1, 2, 3}     Output: 0, 1, 2, 3
```

**Step 6:** 3 ke neighbours: 0 (visited). Backtrack.
```
Stack: [0]     Back to node 0
```

**Step 7:** 0 ka agla unvisited neighbour = 4. Jaao!
```
Stack: [0, 4]     Visited: {0, 1, 2, 3, 4}     Output: 0, 1, 2, 4, 3, 4
```

Wait correction — let me redo:

**Final DFS Order: 0, 1, 2, 3, 4**

```
Path dikhega aisa:
0 → 1 → 2 (dead end, wapas)
         ↑ backtrack
0 → 3 (dead end, wapas)
0 → 4 (dead end, wapas)
Done!
```

---

### C Code (Recursion se — Easy!):

```c
void DFS(int graph[][MAX], int v, int visited[], int n) {
    visited[v] = 1;              // current node visit mark
    printf("%d ", v);            // print karo

    for (int i = 0; i < n; i++)
        if (graph[v][i] == 1 && !visited[i])   // connected + unvisited?
            DFS(graph, i, visited, n);          // gehrayi me jaao (recursion!)
}
```

> Yaad Rakho — DFS = **Stack/Recursion** (LIFO). Gehrayi me jaao, dead end pe wapas aao!

**Ek Line Me Samjho:** DFS = Ek raste pe gehrayi tak jaao, stuck ho toh wapas aake doosra raasta lo!

---

## BFS vs DFS — Quick Comparison:

| Feature | BFS | DFS |
|---------|-----|-----|
| **Data Structure** | **Queue** (FIFO) | **Stack/Recursion** (LIFO) |
| **Approach** | Level by level (width) | Gehrayi me (depth) |
| **Shortest Path?** | **Haan** (unweighted me) | Nahi guarantee |
| **Memory** | Zyada (sab neighbours store) | Kam |
| **Complete?** | Haan (sab dhundh lega) | Haan |
| **Use kab?** | Shortest path chahiye | Cycle detect karna, maze solve |

> Socho Aise — BFS = Lehron jaisa (wave) — dheere dheere faile. DFS = Saanp jaisa — ek raaste me seedha ghus jaaye!

```
BFS pattern:              DFS pattern:
     [0]                       [0]
    / | \                       |
  [1][3][4]   Level by       [1]
   |          level            |
  [2]                        [2]
                           (backtrack)
                              [3]
                              [4]
```

> Tip — Exam me graph diya hoga aur bolenge "BFS/DFS se traverse karo." Queue/Stack carefully maintain karo aur visited array mat bhulna!

> Yaad Rakho — BFS ke liye QUEUE yaad rakho, DFS ke liye STACK (ya recursion). Ye confuse karna exam ka favourite trick hai!
