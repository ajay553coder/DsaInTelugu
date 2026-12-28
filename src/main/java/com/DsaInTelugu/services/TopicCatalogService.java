package com.DsaInTelugu.services;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class TopicCatalogService {

    public record TopicGroup(String name, List<String> topics) {}

    private static final List<TopicGroup> GROUPS = List.of(
        new TopicGroup("Foundations", List.of(
            "Arrays",
            "Strings",
            "Matrices",
            "Linked Lists",
            "Stack",
            "Queue",
            "Deque",
            "Hashing",
            "Hash Map",
            "Hash Set",
            "Recursion",
            "Sorting",
            "Complexity Analysis"
        )),
        new TopicGroup("Patterns", List.of(
            "Two Pointers",
            "Sliding Window",
            "Prefix Sum",
            "Difference Array",
            "Monotonic Stack",
            "Monotonic Queue",
            "Fast and Slow Pointers",
            "Divide and Conquer",
            "Sweep Line",
            "Coordinate Compression"
        )),
        new TopicGroup("Searching", List.of(
            "Linear Search",
            "Binary Search",
            "Binary Search on Answer",
            "Binary Search on Rotated Array",
            "Ternary Search"
        )),
        new TopicGroup("Trees", List.of(
            "Trees",
            "Binary Trees",
            "Binary Search Tree",
            "Binary Tree DFS",
            "Binary Tree BFS",
            "Tree Traversal", "Inorder Traversal", "Preorder Traversal", "Postorder Traversal", "Level Order Traversal", "Bottom-Up Tree DFS",
            "Lowest Common Ancestor",
            "Tree DP",
            "Segment Tree",
            "Fenwick Tree",
            "Lazy Propagation",
            "Sparse Table",
            "Trie"
        )),
        new TopicGroup("Graphs", List.of(
            "Graphs",
            "Graph DFS",
            "Graph BFS",
            "Topological Sort",
            "Cycle Detection",
            "Disjoint Set Union",
            "Shortest Path",
            "Dijkstra's Algorithm",
            "Bellman-Ford",
            "Floyd-Warshall",
            "Minimum Spanning Tree",
            "Kruskal's Algorithm",
            "Prim's Algorithm",
            "Strongly Connected Components",
            "Bridges and Articulation Points",
            "Bipartite Graphs"
        )),
        new TopicGroup("Dynamic Programming", List.of(
            "Dynamic Programming",
            "Top-Down DP",
            "Bottom-Up DP",
            "1D DP",
            "2D DP",
            "Knapsack DP",
            "Longest Increasing Subsequence",
            "Longest Common Subsequence",
            "Interval DP",
            "Bitmask DP",
            "Digit DP",
            "DP on Trees",
            "DP on Graphs"
        )),
        new TopicGroup("Greedy and Backtracking", List.of(
            "Greedy",
            "Backtracking",
            "Subsets",
            "Permutations",
            "Combinations",
            "N-Queens",
            "Sudoku Solver"
        )),
        new TopicGroup("Bits and Math", List.of(
            "Bit Manipulation",
            "Bitmasking",
            "XOR",
            "Math",
            "Number Theory",
            "GCD and LCM",
            "Prime Sieve",
            "Modular Arithmetic",
            "Combinatorics"
        )),
        new TopicGroup("Advanced Structures", List.of(
            "Heap",
            "Priority Queue",
            "Ordered Set",
            "Ordered Map",
            "Disjoint Intervals",
            "Binary Indexed Tree",
            "Suffix Array",
            "KMP",
            "Rabin-Karp",
            "Z Algorithm",
            "Rolling Hash"
        )),
        new TopicGroup("Intervals", List.of(
            "Intervals",
            "Merge Intervals",
            "Meeting Rooms",
            "Interval Scheduling"
        ))
    );

    public List<TopicGroup> getTopicGroups() {
        return GROUPS;
    }
}
