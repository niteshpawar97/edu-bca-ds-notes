# UNIT V: Graphs / इकाई V: ग्राफ

---

## 1. Introduction to Graphs / ग्राफ का परिचय

### English:
A **Graph** is a non-linear data structure consisting of **vertices (nodes)** and **edges** that connect pairs of vertices.

**Formal Definition:** G = (V, E)
- V = Set of vertices
- E = Set of edges (pairs of vertices)

```
Example:
    [A] --- [B]
     |       |
    [C] --- [D]

V = {A, B, C, D}
E = {(A,B), (A,C), (B,D), (C,D)}
```

### Hindi:
**ग्राफ** एक गैर-रैखिक डेटा स्ट्रक्चर है जिसमें **शीर्ष (vertices/nodes)** और **किनारे (edges)** होते हैं जो शीर्षों के जोड़ों को जोड़ते हैं।

**औपचारिक परिभाषा:** G = (V, E)
- V = शीर्षों (vertices) का समूह
- E = किनारों (edges) का समूह

---

## 2. Basic Terminology / मूल शब्दावली

| Term | Definition | Hindi |
|------|-----------|-------|
| **Vertex (Node)** | A fundamental unit/point in a graph | ग्राफ में एक मूल इकाई/बिंदु |
| **Edge** | Connection between two vertices | दो शीर्षों के बीच का कनेक्शन |
| **Adjacent** | Two vertices connected by an edge | एक किनारे से जुड़े दो शीर्ष |
| **Degree** | Number of edges connected to a vertex | एक शीर्ष से जुड़े किनारों की संख्या |
| **Path** | Sequence of vertices connected by edges | किनारों से जुड़े शीर्षों का अनुक्रम |
| **Cycle** | A path that starts and ends at same vertex | एक पथ जो समान शीर्ष पर शुरू और समाप्त होता है |
| **Connected Graph** | Path exists between every pair of vertices | हर शीर्ष जोड़े के बीच पथ मौजूद |
| **Disconnected Graph** | Some vertices have no path between them | कुछ शीर्षों के बीच कोई पथ नहीं |
| **Complete Graph** | Every vertex connected to every other vertex | हर शीर्ष हर दूसरे शीर्ष से जुड़ा |
| **In-degree** | Number of edges coming INTO a vertex (directed) | शीर्ष में आने वाले किनारों की संख्या |
| **Out-degree** | Number of edges going OUT from a vertex (directed) | शीर्ष से जाने वाले किनारों की संख्या |

---

## 3. Types of Graphs / ग्राफ के प्रकार

### 3.1 Directed Graph (Digraph) / निर्देशित ग्राफ

### English:
Edges have a **direction**. If there's an edge from A to B, it doesn't mean there's an edge from B to A.

```
    [A] → [B]
     ↓     ↓
    [C] → [D]

E = {(A→B), (A→C), (B→D), (C→D)}
```

### Hindi:
किनारों की एक **दिशा** होती है। अगर A से B तक किनारा है, तो इसका मतलब B से A तक किनारा नहीं है।

---

### 3.2 Undirected Graph / अनिर्देशित ग्राफ

### English:
Edges have **no direction**. If there's an edge between A and B, you can go both ways.

```
    [A] --- [B]
     |       |
    [C] --- [D]

E = {(A,B), (A,C), (B,D), (C,D)}
```

### Hindi:
किनारों की कोई **दिशा नहीं** होती। अगर A और B के बीच किनारा है, तो दोनों तरफ जा सकते हैं।

---

### 3.3 Weighted Graph / भारित ग्राफ

### English:
Each edge has a **weight (cost/distance)** associated with it.

```
    [A] --5-- [B]
     |         |
     3         2
     |         |
    [C] --4-- [D]

Edges with weights: (A,B)=5, (A,C)=3, (B,D)=2, (C,D)=4
```

**Applications:** Road networks (distance), Flight routes (cost), Network routing (bandwidth)

### Hindi:
प्रत्येक किनारे से एक **भार (लागत/दूरी)** जुड़ा होता है।

**अनुप्रयोग:** सड़क नेटवर्क (दूरी), फ्लाइट रूट (लागत), नेटवर्क रूटिंग (बैंडविड्थ)

---

## 4. Representation of Graphs / ग्राफ का प्रतिनिधित्व

### 4.1 Adjacency Matrix / एडजेसेंसी मैट्रिक्स

### English:
A **2D array** of size V×V where `matrix[i][j] = 1` if there's an edge from vertex i to vertex j, else 0.

```
Graph:                  Adjacency Matrix:
    [0] --- [1]            0  1  2  3
     |       |         0 [ 0  1  1  0 ]
    [2] --- [3]        1 [ 1  0  0  1 ]
                       2 [ 1  0  0  1 ]
                       3 [ 0  1  1  0 ]
```

**For Weighted Graph:**
```
    [0] -5- [1]         0  1  2  3
     |       |      0 [ 0  5  3  0 ]
     3       2      1 [ 5  0  0  2 ]
     |       |      2 [ 3  0  0  4 ]
    [2] -4- [3]     3 [ 0  2  4  0 ]
```

**Advantages:** Simple, O(1) edge lookup
**Disadvantages:** O(V²) space even for sparse graphs

### Hindi:
V×V आकार का **2D ऐरे** जहाँ `matrix[i][j] = 1` अगर शीर्ष i से j तक किनारा है, अन्यथा 0।

**फायदा:** सरल, O(1) में किनारा जांच
**नुकसान:** विरल (sparse) ग्राफ के लिए भी O(V²) जगह

---

### 4.2 Adjacency List / एडजेसेंसी लिस्ट

### English:
An array of linked lists. Index `i` contains a linked list of all vertices adjacent to vertex `i`.

```
Graph:                  Adjacency List:
    [0] --- [1]         0 → [1] → [2]
     |       |          1 → [0] → [3]
    [2] --- [3]         2 → [0] → [3]
                        3 → [1] → [2]
```

**Advantages:** Space efficient for sparse graphs O(V+E)
**Disadvantages:** Edge lookup O(V) in worst case

### Hindi:
लिंक्ड लिस्ट का ऐरे। इंडेक्स `i` में शीर्ष `i` से जुड़े सभी शीर्षों की लिंक्ड लिस्ट होती है।

**फायदा:** विरल ग्राफ के लिए space-efficient O(V+E)
**नुकसान:** किनारा जांच O(V)

---

## 5. Graph Traversals / ग्राफ ट्रैवर्सल

### 5.1 Breadth First Search (BFS) / चौड़ाई-प्रथम खोज

### English:
BFS explores the graph **level by level**. It uses a **Queue** data structure.

```
Algorithm BFS(graph, start):
Step 1: Create a queue Q
Step 2: Mark start as visited, enqueue start
Step 3: WHILE Q is not empty DO
Step 4:     vertex = dequeue from Q
Step 5:     Print vertex
Step 6:     FOR each adjacent vertex v of vertex DO
Step 7:         IF v is not visited THEN
Step 8:             Mark v as visited
Step 9:             Enqueue v
```

```c
void BFS(int graph[][MAX], int start, int n) {
    int visited[MAX] = {0};
    int queue[MAX], front = 0, rear = 0;

    visited[start] = 1;
    queue[rear++] = start;

    while (front < rear) {
        int vertex = queue[front++];
        printf("%d ", vertex);

        for (int i = 0; i < n; i++) {
            if (graph[vertex][i] == 1 && !visited[i]) {
                visited[i] = 1;
                queue[rear++] = i;
            }
        }
    }
}
```

**Example:**
```
Graph:
    [0] --- [1] --- [2]
     |       |
    [3] --- [4]

BFS from vertex 0:

Step 1: Visit 0, Queue: [0]
Step 2: Dequeue 0, visit neighbors 1,3 → Queue: [1, 3]
Step 3: Dequeue 1, visit neighbors 2,4 → Queue: [3, 2, 4]
Step 4: Dequeue 3, neighbor 4 already visited → Queue: [2, 4]
Step 5: Dequeue 2, no unvisited neighbors → Queue: [4]
Step 6: Dequeue 4, no unvisited neighbors → Queue: []

BFS Order: 0, 1, 3, 2, 4
```

**Time Complexity:** O(V + E)
**Space Complexity:** O(V)

### Hindi:
BFS ग्राफ को **स्तर दर स्तर** खोजता है। यह **क्यू** डेटा स्ट्रक्चर का उपयोग करता है।

**चरण:**
1. एक क्यू बनाएं
2. शुरुआती शीर्ष को visited करें और enqueue करें
3. जब तक क्यू खाली न हो, dequeue करें, print करें, अनविज़िटेड पड़ोसियों को enqueue करें

---

### 5.2 Depth First Search (DFS) / गहराई-प्रथम खोज

### English:
DFS explores the graph by going **as deep as possible** before backtracking. It uses a **Stack** (or recursion).

```
Algorithm DFS(graph, vertex, visited):
Step 1: Mark vertex as visited
Step 2: Print vertex
Step 3: FOR each adjacent vertex v of vertex DO
Step 4:     IF v is not visited THEN
Step 5:         DFS(graph, v, visited)
```

```c
void DFS(int graph[][MAX], int vertex, int visited[], int n) {
    visited[vertex] = 1;
    printf("%d ", vertex);

    for (int i = 0; i < n; i++) {
        if (graph[vertex][i] == 1 && !visited[i]) {
            DFS(graph, i, visited, n);
        }
    }
}
```

**Example:**
```
Graph:
    [0] --- [1] --- [2]
     |       |
    [3] --- [4]

DFS from vertex 0:

Step 1: Visit 0, go to neighbor 1
Step 2: Visit 1, go to neighbor 2
Step 3: Visit 2, no unvisited neighbors, backtrack to 1
Step 4: From 1, go to neighbor 4
Step 5: Visit 4, go to neighbor 3
Step 6: Visit 3, no unvisited neighbors, done

DFS Order: 0, 1, 2, 4, 3
```

**Time Complexity:** O(V + E)
**Space Complexity:** O(V)

### Hindi:
DFS ग्राफ को **जितना गहरा हो सके** खोजता है, फिर वापस आता है (backtrack)। यह **स्टैक** (या recursion) का उपयोग करता है।

---

### BFS vs DFS Comparison / BFS बनाम DFS तुलना

| Feature | BFS | DFS |
|---------|-----|-----|
| Data Structure | Queue | Stack/Recursion |
| Approach | Level by level | Depth first |
| Shortest Path | Yes (unweighted) | No |
| Memory | More (stores all neighbors) | Less |
| Complete | Yes | Yes |
| Use Case | Shortest path, Level order | Cycle detection, Topological sort |

---

## 6. Spanning Tree / स्पैनिंग ट्री

### English:
A **Spanning Tree** of a connected graph G is a subgraph that:
1. Contains **all vertices** of G
2. Is a **tree** (connected, no cycles)
3. Has exactly **V - 1 edges** (where V = number of vertices)

```
Graph:                    Spanning Tree 1:      Spanning Tree 2:
    [A] --- [B]              [A] --- [B]            [A]     [B]
     |  \ /  |                |       |               |       |
    [C] --- [D]              [C]     [D]             [C] --- [D]
                              connected via A-C           connected via C-D
```

A graph can have multiple spanning trees.

### Hindi:
किसी संयुक्त (connected) ग्राफ G का **स्पैनिंग ट्री** एक उपग्राफ है जो:
1. G के **सभी शीर्ष** शामिल करता है
2. एक **ट्री** है (संयुक्त, कोई चक्र नहीं)
3. ठीक **V - 1 किनारे** हैं

---

## 7. Minimum Spanning Tree (MST) / न्यूनतम स्पैनिंग ट्री

### English:
A **Minimum Spanning Tree** is a spanning tree with the **minimum total edge weight**.

**Two popular algorithms:**

### Prim's Algorithm:
1. Start with any vertex
2. Add the minimum weight edge that connects a visited vertex to an unvisited vertex
3. Repeat until all vertices are included

### Kruskal's Algorithm:
1. Sort all edges by weight
2. Pick the smallest edge that doesn't form a cycle
3. Repeat until V-1 edges are selected

**Example (Prim's):**
```
Graph:
    [A] -1- [B]
     |  \    |
     4   3   2
     |    \  |
    [C] -5- [D]

Step 1: Start at A. Edges: A-B(1), A-C(4), A-D(3). Pick A-B(1)
Step 2: Visited {A,B}. Edges: A-C(4), A-D(3), B-D(2). Pick B-D(2)
Step 3: Visited {A,B,D}. Edges: A-C(4), D-C(5). Pick A-C(4)
Step 4: All vertices visited!

MST edges: A-B(1), B-D(2), A-C(4)
Total weight: 1 + 2 + 4 = 7

MST:
    [A] -1- [B]
     |       |
     4       2
     |       |
    [C]     [D]
```

### Hindi:
**न्यूनतम स्पैनिंग ट्री (MST)** वह स्पैनिंग ट्री है जिसका **कुल किनारा भार न्यूनतम** है।

**प्रिम का एल्गोरिदम:**
1. किसी भी शीर्ष से शुरू करें
2. न्यूनतम भार वाला किनारा जोड़ें जो visited शीर्ष को unvisited शीर्ष से जोड़ता है
3. तब तक दोहराएं जब तक सभी शीर्ष शामिल न हो जाएं

---

## 8. Shortest Path - Dijkstra's Algorithm / सबसे छोटा पथ - डिज्कस्ट्रा एल्गोरिदम

### English:
**Dijkstra's Algorithm** finds the shortest path from a source vertex to all other vertices in a **weighted graph with non-negative weights**.

```
Algorithm Dijkstra(graph, source):
Step 1: Set distance of source = 0, all others = ∞
Step 2: Create set of unvisited vertices
Step 3: WHILE there are unvisited vertices DO
Step 4:     Pick unvisited vertex u with minimum distance
Step 5:     Mark u as visited
Step 6:     FOR each unvisited neighbor v of u DO
Step 7:         newDist = distance[u] + weight(u, v)
Step 8:         IF newDist < distance[v] THEN
                    distance[v] = newDist
```

**Detailed Example:**
```
Graph:
    [A] --4-- [B] --3-- [C]
     |         |         |
     1         2         1
     |         |         |
    [D] --5-- [E] --6-- [F]

Source: A
Find shortest path from A to all vertices.

Initial: dist[A]=0, dist[B]=∞, dist[C]=∞, dist[D]=∞, dist[E]=∞, dist[F]=∞

Step 1: Visit A (dist=0)
  Update neighbors:
  dist[B] = min(∞, 0+4) = 4
  dist[D] = min(∞, 0+1) = 1

  Distances: A=0, B=4, C=∞, D=1, E=∞, F=∞

Step 2: Visit D (dist=1, minimum unvisited)
  Update neighbors:
  dist[E] = min(∞, 1+5) = 6

  Distances: A=0, B=4, C=∞, D=1, E=6, F=∞

Step 3: Visit B (dist=4)
  Update neighbors:
  dist[C] = min(∞, 4+3) = 7
  dist[E] = min(6, 4+2) = 6 (no change)

  Distances: A=0, B=4, C=7, D=1, E=6, F=∞

Step 4: Visit E (dist=6)
  Update neighbors:
  dist[F] = min(∞, 6+6) = 12

  Distances: A=0, B=4, C=7, D=1, E=6, F=12

Step 5: Visit C (dist=7)
  Update neighbors:
  dist[F] = min(12, 7+1) = 8

  Distances: A=0, B=4, C=7, D=1, E=6, F=8

Step 6: Visit F (dist=8)
  No unvisited neighbors.

FINAL Shortest Distances from A:
  A → A = 0
  A → B = 4  (path: A → B)
  A → C = 7  (path: A → B → C)
  A → D = 1  (path: A → D)
  A → E = 6  (path: A → D → E  OR  A → B → E)
  A → F = 8  (path: A → B → C → F)
```

**Table format (step by step):**

| Step | Visited | A | B | C | D | E | F |
|------|---------|---|---|---|---|---|---|
| Init | - | **0** | ∞ | ∞ | ∞ | ∞ | ∞ |
| 1 | A | 0 | **4** | ∞ | **1** | ∞ | ∞ |
| 2 | A,D | 0 | 4 | ∞ | 1 | **6** | ∞ |
| 3 | A,D,B | 0 | 4 | **7** | 1 | 6 | ∞ |
| 4 | A,D,B,E | 0 | 4 | 7 | 1 | 6 | **12** |
| 5 | A,D,B,E,C | 0 | 4 | 7 | 1 | 6 | **8** |
| 6 | All | 0 | 4 | 7 | 1 | 6 | 8 |

**Time Complexity:** O(V²) with adjacency matrix, O((V+E) log V) with priority queue
**Space Complexity:** O(V)

**Limitations:**
- Does not work with negative weight edges
- For negative weights, use Bellman-Ford algorithm

### Hindi:
**डिज्कस्ट्रा एल्गोरिदम** एक स्रोत (source) शीर्ष से सभी अन्य शीर्षों तक का सबसे छोटा पथ खोजता है। यह **गैर-नकारात्मक भार वाले भारित ग्राफ** पर काम करता है।

**चरण:**
1. स्रोत की दूरी = 0, बाकी सभी = ∞ (अनंत)
2. अनविज़िटेड शीर्षों का समूह बनाएं
3. जब तक अनविज़िटेड शीर्ष हैं:
   - न्यूनतम दूरी वाला अनविज़िटेड शीर्ष u चुनें
   - u को visited करें
   - u के प्रत्येक अनविज़िटेड पड़ोसी v के लिए:
     - नई दूरी = distance[u] + weight(u,v)
     - अगर नई दूरी < distance[v] तो distance[v] अपडेट करें

**सीमाएं:**
- नकारात्मक भार वाले किनारों के साथ काम नहीं करता
- नकारात्मक भार के लिए Bellman-Ford एल्गोरिदम उपयोग करें

---

## 9. Applications of Graphs / ग्राफ के अनुप्रयोग

### English:
1. **Social Networks:** Facebook friends, Twitter followers (vertices = people, edges = connections)
2. **Google Maps / GPS:** Shortest route (weighted graph, Dijkstra)
3. **Web Crawling:** Web pages as vertices, hyperlinks as edges
4. **Network Routing:** Finding optimal path for data packets
5. **Flight Networks:** Airports as vertices, flights as edges
6. **Dependency Resolution:** Package managers (npm, pip) use DAGs
7. **Recommendation Systems:** Netflix, Amazon
8. **Circuit Design:** Electronic circuit analysis
9. **Computer Networks:** LAN, WAN topology
10. **Game Development:** Pathfinding (A* algorithm)

### Hindi:
1. **सोशल नेटवर्क:** Facebook मित्र, Twitter फॉलोअर्स
2. **Google Maps / GPS:** सबसे छोटा रास्ता
3. **वेब क्रॉलिंग:** वेब पेज = शीर्ष, हाइपरलिंक = किनारे
4. **नेटवर्क रूटिंग:** डेटा पैकेट के लिए इष्टतम पथ
5. **फ्लाइट नेटवर्क:** हवाईअड्डे = शीर्ष, उड़ानें = किनारे
6. **निर्भरता समाधान:** पैकेज मैनेजर DAG उपयोग करते हैं
7. **सिफारिश प्रणाली:** Netflix, Amazon
8. **सर्किट डिज़ाइन:** इलेक्ट्रॉनिक सर्किट विश्लेषण
9. **कंप्यूटर नेटवर्क:** LAN, WAN टोपोलॉजी
10. **गेम डेवलपमेंट:** Pathfinding (A* एल्गोरिदम)

---

## Important Questions / महत्वपूर्ण प्रश्न

1. What is a Graph? Explain its basic terminology. / ग्राफ क्या है? इसकी मूल शब्दावली समझाइए।
2. Differentiate between Directed and Undirected graph. / निर्देशित और अनिर्देशित ग्राफ में अंतर बताइए।
3. Explain Adjacency Matrix and Adjacency List representation. / एडजेसेंसी मैट्रिक्स और लिस्ट प्रतिनिधित्व समझाइए।
4. Explain BFS algorithm with example. / BFS एल्गोरिदम उदाहरण सहित समझाइए।
5. Explain DFS algorithm with example. / DFS एल्गोरिदम उदाहरण सहित समझाइए।
6. Compare BFS and DFS. / BFS और DFS की तुलना करें।
7. What is Spanning Tree? What is Minimum Spanning Tree? / स्पैनिंग ट्री क्या है? MST क्या है?
8. Explain Dijkstra's algorithm with example. / डिज्कस्ट्रा एल्गोरिदम उदाहरण सहित समझाइए।
9. What is a Weighted Graph? Give examples. / भारित ग्राफ क्या है? उदाहरण दीजिए।
10. Write applications of Graphs. / ग्राफ के अनुप्रयोग लिखिए।
