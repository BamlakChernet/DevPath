/**
 * DSA topic seed data — the guided LeetCode/interview preparation journey.
 *
 * Topics are ordered by learning progression (displayOrder).
 * Each topic includes why it matters and its interview relevance.
 */

import type { DSATopic } from '../types/dsa.types';

export const ALL_DSA_TOPICS: DSATopic[] = [
  {
    id: 'dsa-001',
    slug: 'arrays',
    name: 'Arrays',
    description:
      'The most fundamental data structure. Arrays store elements in contiguous memory, enabling fast indexed access. Understanding arrays is a prerequisite for everything else in DSA.',
    difficulty: 'beginner',
    displayOrder: 1,
    whyItMatters:
      'Arrays are the building block of almost all other data structures. Mastering array manipulation gives you the foundation for strings, matrices, and many graph algorithms.',
    interviewRelevance:
      'The most common topic in coding interviews. Virtually every company starts with array problems. Understanding time complexity for array operations is expected.',
    typicalProblems: [
      'Two Sum',
      'Best Time to Buy and Sell Stock',
      'Contains Duplicate',
      'Maximum Subarray (Kadane\'s Algorithm)',
      'Rotate Array',
    ],
    prerequisites: [],
    relatedCourses: [
      { id: 'course-001', slug: 'fundamentals-of-programming', name: 'Fundamentals of Programming', shortDescription: '' },
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
    ],
    resources: [
      { id: 'r-001', title: 'NeetCode Arrays & Hashing', type: 'video', url: 'https://neetcode.io', description: 'Curated array problems with video explanations', isFree: true },
    ],
  },
  {
    id: 'dsa-002',
    slug: 'strings',
    name: 'Strings',
    description:
      'Strings are sequences of characters — essentially arrays of chars with additional operations. String manipulation problems test your ability to work with character-level data.',
    difficulty: 'beginner',
    displayOrder: 2,
    whyItMatters:
      'String processing is ubiquitous in software: parsing user input, processing files, building APIs, validating data. String manipulation is a core programming skill.',
    interviewRelevance:
      'Very common in interviews. Many problems involve encoding/decoding, palindromes, anagrams, and pattern matching.',
    typicalProblems: [
      'Valid Anagram',
      'Valid Palindrome',
      'Longest Substring Without Repeating Characters',
      'String Encode and Decode',
      'Reverse Words in a String',
    ],
    prerequisites: [
      { id: 'dsa-001', slug: 'arrays', name: 'Arrays', displayOrder: 1 },
    ],
    relatedCourses: [
      { id: 'course-001', slug: 'fundamentals-of-programming', name: 'Fundamentals of Programming', shortDescription: '' },
    ],
    resources: [
      { id: 'r-002', title: 'NeetCode Roadmap — Arrays & Hashing', type: 'article', url: 'https://neetcode.io/roadmap', description: 'Guided pattern roadmap covering string and character manipulation', isFree: true },
    ],
  },
  {
    id: 'dsa-003',
    slug: 'hash-maps',
    name: 'Hash Maps',
    description:
      'Hash maps (dictionaries) provide O(1) average-time lookup, insertion, and deletion. They are the single most useful data structure for optimizing brute-force solutions.',
    difficulty: 'beginner',
    displayOrder: 3,
    whyItMatters:
      'The most powerful optimization tool in your arsenal. When a brute-force O(n²) solution uses nested loops, a hash map almost always reduces it to O(n). Used in caching, databases, and compilers.',
    interviewRelevance:
      'Extremely common. A huge percentage of Easy and Medium LeetCode problems can be solved with a hash map. Interviewers expect you to recognize when to use one.',
    typicalProblems: [
      'Two Sum (with hash map)',
      'Group Anagrams',
      'Top K Frequent Elements',
      'Valid Sudoku',
      'Longest Consecutive Sequence',
    ],
    prerequisites: [
      { id: 'dsa-001', slug: 'arrays', name: 'Arrays', displayOrder: 1 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
    ],
    resources: [
      { id: 'r-003', title: 'LeetCode Explore — Hash Table', type: 'course', url: 'https://leetcode.com/explore/learn/card/hash-table/', description: 'Interactive guide to hash sets, hash maps, and lookup optimization', isFree: true },
    ],
  },
  {
    id: 'dsa-004',
    slug: 'two-pointers',
    name: 'Two Pointers',
    description:
      'A technique where two indices move through an array to solve problems in O(n) instead of O(n²). Essential for sorted array problems and string manipulation.',
    difficulty: 'beginner',
    displayOrder: 4,
    whyItMatters:
      'Two pointers is a thinking pattern — once you recognize it, a whole class of problems becomes easy. It demonstrates the ability to optimize brute-force solutions through clever traversal.',
    interviewRelevance:
      'Common in interviews. Often appears in combination with sorted arrays or linked lists. A clean two-pointer solution impresses interviewers.',
    typicalProblems: [
      'Valid Palindrome (Two Pointers)',
      'Two Sum II (sorted array)',
      'Container With Most Water',
      '3Sum',
      'Trapping Rain Water',
    ],
    prerequisites: [
      { id: 'dsa-001', slug: 'arrays', name: 'Arrays', displayOrder: 1 },
      { id: 'dsa-002', slug: 'strings', name: 'Strings', displayOrder: 2 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
    ],
    resources: [
      { id: 'r-004', title: 'NeetCode Practice — Two Pointers', type: 'article', url: 'https://neetcode.io/practice', description: 'Curated two-pointer problems ordered from Easy to Hard', isFree: true },
    ],
  },
  {
    id: 'dsa-005',
    slug: 'sliding-window',
    name: 'Sliding Window',
    description:
      'A technique for efficiently solving problems involving subarrays or substrings by maintaining a window that slides across the data, avoiding redundant recomputation.',
    difficulty: 'intermediate',
    displayOrder: 5,
    whyItMatters:
      'Sliding window converts many O(n²) substring/subarray problems into O(n). It is a clear signal of algorithmic maturity in interviews.',
    interviewRelevance:
      'Appears frequently in Medium problems. Interviewers use it to assess optimization thinking. Recognizing the sliding window pattern is a key skill.',
    typicalProblems: [
      'Best Time to Buy and Sell Stock',
      'Longest Substring Without Repeating Characters',
      'Longest Repeating Character Replacement',
      'Minimum Window Substring',
      'Permutation in String',
    ],
    prerequisites: [
      { id: 'dsa-001', slug: 'arrays', name: 'Arrays', displayOrder: 1 },
      { id: 'dsa-002', slug: 'strings', name: 'Strings', displayOrder: 2 },
      { id: 'dsa-004', slug: 'two-pointers', name: 'Two Pointers', displayOrder: 4 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
    ],
    resources: [
      { id: 'r-005', title: 'GeeksforGeeks — Window Sliding Technique', type: 'article', url: 'https://www.geeksforgeeks.org/window-sliding-technique/', description: 'Clear walkthrough of fixed and variable-size sliding window patterns', isFree: true },
    ],
  },
  {
    id: 'dsa-006',
    slug: 'linked-lists',
    name: 'Linked Lists',
    description:
      'Linked lists are node-based structures where each element points to the next. They demonstrate pointer manipulation and recursive thinking, and are foundational to understanding memory.',
    difficulty: 'intermediate',
    displayOrder: 6,
    whyItMatters:
      'Linked lists teach pointer manipulation and recursion in a concrete way. Many advanced structures (trees, graphs) extend this concept. They appear in OS internals, compilers, and browser history.',
    interviewRelevance:
      'A classic interview topic. Problems test pointer manipulation, reversal, cycle detection, and merging. The "fast and slow pointer" (Floyd\'s algorithm) is a must-know pattern.',
    typicalProblems: [
      'Reverse a Linked List',
      'Merge Two Sorted Lists',
      'Reorder List',
      'Remove N-th Node From End',
      'Linked List Cycle (Floyd\'s)',
      'Find the Duplicate Number',
    ],
    prerequisites: [
      { id: 'dsa-001', slug: 'arrays', name: 'Arrays', displayOrder: 1 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
    ],
    resources: [
      { id: 'r-006', title: 'LeetCode Explore — Linked List', type: 'course', url: 'https://leetcode.com/explore/learn/card/linked-list/', description: 'Step-by-step introduction to singly/doubly linked lists and two-pointer patterns', isFree: true },
    ],
  },
  {
    id: 'dsa-007',
    slug: 'stacks-queues',
    name: 'Stacks & Queues',
    description:
      'Stacks (LIFO) and queues (FIFO) are fundamental abstractions used in parsing, BFS/DFS, undo systems, and scheduling. They are often implemented with arrays or linked lists.',
    difficulty: 'intermediate',
    displayOrder: 7,
    whyItMatters:
      'Stacks and queues are fundamental to how computers work: the call stack is a stack, task scheduling uses queues. They are building blocks for graph traversal algorithms.',
    interviewRelevance:
      'Stacks appear in many Medium problems: valid parentheses, next greater element, monotonic stacks. Queues are essential for BFS.',
    typicalProblems: [
      'Valid Parentheses',
      'Min Stack',
      'Evaluate Reverse Polish Notation',
      'Generate Parentheses',
      'Daily Temperatures (Monotonic Stack)',
    ],
    prerequisites: [
      { id: 'dsa-001', slug: 'arrays', name: 'Arrays', displayOrder: 1 },
      { id: 'dsa-006', slug: 'linked-lists', name: 'Linked Lists', displayOrder: 6 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
      { id: 'course-005', slug: 'operating-systems', name: 'Operating Systems', shortDescription: '' },
    ],
    resources: [
      { id: 'r-007', title: 'LeetCode Explore — Queue & Stack', type: 'course', url: 'https://leetcode.com/explore/learn/card/queue-stack/', description: 'Covers LIFO/FIFO concepts, BFS with queues, and DFS with stacks', isFree: true },
    ],
  },
  {
    id: 'dsa-008',
    slug: 'trees',
    name: 'Trees',
    description:
      'Trees are hierarchical data structures used in databases (B-trees), file systems, compilers (ASTs), and search (BSTs). Binary trees and their traversals are the foundation of many interview problems.',
    difficulty: 'intermediate',
    displayOrder: 8,
    whyItMatters:
      'Trees model hierarchical relationships and are fundamental to databases, operating systems, and search algorithms. Understanding tree traversal unlocks graph algorithms.',
    interviewRelevance:
      'One of the most common interview topics. BFS, DFS, inorder/preorder/postorder traversal, and BST operations are all expected knowledge. Tree problems appear in virtually every technical interview.',
    typicalProblems: [
      'Invert a Binary Tree',
      'Maximum Depth of Binary Tree',
      'Same Tree',
      'Binary Tree Level Order Traversal (BFS)',
      'Validate Binary Search Tree',
      'Lowest Common Ancestor',
    ],
    prerequisites: [
      { id: 'dsa-006', slug: 'linked-lists', name: 'Linked Lists', displayOrder: 6 },
      { id: 'dsa-007', slug: 'stacks-queues', name: 'Stacks & Queues', displayOrder: 7 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
      { id: 'course-004', slug: 'database', name: 'Database', shortDescription: '' },
    ],
    resources: [
      { id: 'r-008', title: 'LeetCode Explore — Binary Tree', type: 'course', url: 'https://leetcode.com/explore/learn/card/data-structure-tree/', description: 'Tree traversals (preorder, inorder, postorder, BFS) and recursion patterns', isFree: true },
    ],
  },
  {
    id: 'dsa-009',
    slug: 'graphs',
    name: 'Graphs',
    description:
      'Graphs model relationships between entities: social networks, maps, dependencies, and networks. Graph algorithms (BFS, DFS, Dijkstra, topological sort) are among the most powerful tools in computer science.',
    difficulty: 'advanced',
    displayOrder: 9,
    whyItMatters:
      'Graphs are everywhere: Google Maps uses Dijkstra\'s algorithm, social networks use graph traversal, compilers use topological sort for dependencies, and recommendation systems use graph-based models.',
    interviewRelevance:
      'Graphs are a major interview topic, especially for senior roles. BFS, DFS, cycle detection, shortest path, and topological sort are all testable. Graph problems often appear in the harder portions of coding interviews.',
    typicalProblems: [
      'Number of Islands (BFS/DFS)',
      'Clone Graph',
      'Max Area of Island',
      'Pacific Atlantic Water Flow',
      'Course Schedule (Topological Sort)',
      'Number of Connected Components',
    ],
    prerequisites: [
      { id: 'dsa-008', slug: 'trees', name: 'Trees', displayOrder: 8 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
      { id: 'course-009', slug: 'discrete-mathematics', name: 'Discrete Mathematics', shortDescription: '' },
    ],
    resources: [
      { id: 'r-009', title: 'CP-Algorithms — Graph Algorithms', type: 'article', url: 'https://cp-algorithms.com/graph/breadth-first-search.html', description: 'In-depth explanations of BFS, DFS, shortest paths, and topological sorting', isFree: true },
    ],
  },
  {
    id: 'dsa-010',
    slug: 'dynamic-programming',
    name: 'Dynamic Programming',
    description:
      'DP solves problems by breaking them into overlapping subproblems and caching results. It is the hardest and most rewarding topic in DSA — mastery signals strong algorithmic thinking.',
    difficulty: 'advanced',
    displayOrder: 10,
    whyItMatters:
      'DP problems appear in optimization challenges throughout software: route optimization, text prediction, game AI, bioinformatics. Mastering DP proves you can tackle complex, multi-step problems systematically.',
    interviewRelevance:
      'The hardest and most respected category in technical interviews. DP problems are common at top-tier companies. Solving a DP problem cleanly in an interview is a strong positive signal.',
    typicalProblems: [
      'Climbing Stairs',
      'House Robber',
      'Coin Change',
      'Longest Common Subsequence',
      'Longest Increasing Subsequence',
      'Edit Distance',
      '0/1 Knapsack',
    ],
    prerequisites: [
      { id: 'dsa-009', slug: 'graphs', name: 'Graphs', displayOrder: 9 },
    ],
    relatedCourses: [
      { id: 'course-003', slug: 'data-structures-algorithms', name: 'Data Structures & Algorithms', shortDescription: '' },
      { id: 'course-009', slug: 'discrete-mathematics', name: 'Discrete Mathematics', shortDescription: '' },
    ],
    resources: [
      { id: 'r-010', title: 'CP-Algorithms — Dynamic Programming', type: 'article', url: 'https://cp-algorithms.com/dynamic_programming/intro-to-dp.html', description: 'Foundations of memoization, tabulation, and overlapping subproblems', isFree: true },
    ],
  },
];

export function getDSATopicBySlug(slug: string): DSATopic | undefined {
  return ALL_DSA_TOPICS.find((t) => t.slug === slug);
}

/** Returns the DSA topics in display order */
export function getDSATopicsOrdered(): DSATopic[] {
  return [...ALL_DSA_TOPICS].sort((a, b) => a.displayOrder - b.displayOrder);
}
