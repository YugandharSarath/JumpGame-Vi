# Jump Game VI - Complete Solution

## Step-by-Step Explanation

### Problem Analysis
We need to find the maximum score path from index 0 to index n-1, where we can jump at most k steps in each move. This is a classic dynamic programming problem that can be optimized using sliding window maximum technique.

### Solution Approach

**Step 1: Define the State**
- `dp[i]` = maximum score to reach index i
- Base case: `dp[0] = nums[0]`
- Goal: Find `dp[n-1]`

**Step 2: State Transition**
- For each position i, we can come from any position j where `i-k ≤ j < i`
- `dp[i] = max(dp[j] for j in [i-k, i-1]) + nums[i]`

**Step 3: Optimization**
- Use a monotonic deque to maintain the maximum in sliding window
- This reduces time complexity from O(n*k) to O(n)

## Detailed Implementation

```javascript
function maxResult(nums, k) {
    if (!nums || nums.length === 0) return 0;
    if (nums.length === 1) return nums[0];

    const n = nums.length;
    const dp = new Array(n).fill(-Infinity);
    dp[0] = nums[0];

    const deque = [0];

    for (let i = 1; i < n; i++) {

        while (deque.length > 0 && deque[0] < i - k) {
            deque.shift();
        }

        if (deque.length > 0) {
            dp[i] = dp[deque[0]] + nums[i];
        }

        while (deque.length > 0 && dp[deque[deque.length - 1]] <= dp[i]) {
            deque.pop();
        }

        deque.push(i);
    }

    return dp[n - 1];
}
```

## Dry Run Example

Let's trace through Example 1: `nums = [1,-1,-2,4,-7,3]`, `k = 2`

**Initialization:**
- `dp = [1, -∞, -∞, -∞, -∞, -∞]`
- `deque = [0]`

**i = 1:**
- Window range: [max(0, 1-2), 0] = [0, 0]
- deque[0] = 0 is in range
- `dp[1] = dp[0] + nums[1] = 1 + (-1) = 0`
- Update deque: dp[0] = 1 > dp[1] = 0, so keep both
- `dp = [1, 0, -∞, -∞, -∞, -∞]`
- `deque = [0, 1]`

**i = 2:**
- Window range: [max(0, 2-2), 1] = [0, 1]
- Both deque elements are in range
- `dp[2] = dp[0] + nums[2] = 1 + (-2) = -1`
- Update deque: dp[0] = 1 > dp[2] = -1, keep 0; dp[1] = 0 > dp[2] = -1, keep 1
- `dp = [1, 0, -1, -∞, -∞, -∞]`
- `deque = [0, 1, 2]`

**i = 3:**
- Window range: [max(0, 3-2), 2] = [1, 2]
- Remove deque[0] = 0 (out of range)
- `dp[3] = dp[1] + nums[3] = 0 + 4 = 4`
- Update deque: dp[1] = 0 < dp[3] = 4, remove 1; dp[2] = -1 < dp[3] = 4, remove 2
- `dp = [1, 0, -1, 4, -∞, -∞]`
- `deque = [3]`

**i = 4:**
- Window range: [max(0, 4-2), 3] = [2, 3]
- deque[0] = 3 is in range
- `dp[4] = dp[3] + nums[4] = 4 + (-7) = -3`
- Update deque: dp[3] = 4 > dp[4] = -3, keep both
- `dp = [1, 0, -1, 4, -3, -∞]`
- `deque = [3, 4]`

**i = 5:**
- Window range: [max(0, 5-2), 4] = [3, 4]
- Both deque elements are in range
- `dp[5] = dp[3] + nums[5] = 4 + 3 = 7`
- Update deque: dp[3] = 4 < dp[5] = 7, remove 3; dp[4] = -3 < dp[5] = 7, remove 4
- `dp = [1, 0, -1, 4, -3, 7]`
- `deque = [5]`

**Result:** `dp[5] = 7`

**Path Reconstruction:** The optimal path visits indices [0, 1, 3, 5] with values [1, -1, 4, 3], sum = 7.

## Path Reconstruction Implementation

```javascript
function findOptimalPath(nums, k) {
    if (!nums || nums.length === 0) return [];
    if (nums.length === 1) return [0];

    const n = nums.length;
    const dp = new Array(n).fill(-Infinity);
    const parent = new Array(n).fill(-1);
    dp[0] = nums[0];

    const deque = [0];

    for (let i = 1; i < n; i++) {
        while (deque.length > 0 && deque[0] < i - k) {
            deque.shift();
        }

        if (deque.length > 0) {
            dp[i] = dp[deque[0]] + nums[i];
            parent[i] = deque[0];  
        }

        while (deque.length > 0 && dp[deque[deque.length - 1]] <= dp[i]) {
            deque.pop();
        }

        deque.push(i);
    }

    const path = [];
    let current = n - 1;
    while (current !== -1) {
        path.unshift(current);
        current = parent[current];
    }

    return path;
}
```

## Complexity Analysis

### Time Complexity: O(n)
- We iterate through each position once: O(n)
- Each element is added and removed from deque at most once: O(1) amortized per operation
- Total: O(n)

### Space Complexity: O(n)
- DP array: O(n)
- Deque: O(k) in worst case, which is at most O(n)
- Total: O(n)

## Alternative Approaches

### 1. Basic DP (Time Limit Exceeded)
```javascript
function maxResultBasic(nums, k) {
    const n = nums.length;
    const dp = new Array(n).fill(-Infinity);
    dp[0] = nums[0];

    for (let i = 1; i < n; i++) {
        for (let j = Math.max(0, i - k); j < i; j++) {
            dp[i] = Math.max(dp[i], dp[j] + nums[i]);
        }
    }

    return dp[n - 1];
}
```
**Time:** O(n*k), **Space:** O(n) - Too slow for large inputs

### 2. Segment Tree Approach
```javascript

```

## Key Insights

1. **Monotonic Deque Pattern:** This problem demonstrates the classic "sliding window maximum" optimization using a monotonic decreasing deque.

2. **State Space Optimization:** Instead of checking all previous k positions (O(k) per position), we maintain the maximum in O(1) amortized time.

3. **Path Reconstruction:** By storing parent pointers, we can reconstruct the actual optimal path, not just the maximum score.

4. **Handling Edge Cases:** The solution gracefully handles single elements, empty arrays, and cases where k ≥ array length.

This optimized solution efficiently handles the maximum constraints (n ≤ 10^5) and provides both the maximum score and the path that achieves it.