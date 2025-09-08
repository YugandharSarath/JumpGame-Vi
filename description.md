
---

## Jump Game VI 

### Problem

You are given a 0-indexed integer array `nums` and an integer `k`.

* You start at index `0`.
* In one move, you may jump to any index between `i+1` and `i+k` (inclusive), staying inside the array.
* Your **score** is the sum of elements at all visited indices.
* You must end at index `n-1`.

Return the **maximum score** you can get.

---

### Requirements

* Start from index `0` and end at index `n-1`.
* At each step, jump to any index in `[i+1, i+k]`.
* Find the **maximum sum path**.
* Support negative values in `nums`.
* Handle large arrays efficiently (`O(n)` or `O(n log k)`).

---

### Edge Cases & Constraints

* **Edge Cases:**

  * Single element array → return that element.
  * `k ≥ nums.length` → can jump directly to last index.
  * `k = 1` → must take all elements sequentially.
  * All negative numbers → choose path with least negative sum.
  * Empty array → return `0`.
* **Constraints:**

  * `1 ≤ nums.length, k ≤ 10^5`
  * `-10^4 ≤ nums[i] ≤ 10^4`

---

### data-testId's

* `nums-input` – Input for array values
* `k-input` – Input for max jump distance
* `calculate-button` – Button to compute result
* `reset-button` – Button to reset inputs/results
* `result-display` – Container showing maximum score
* `path-display` – Container showing chosen path
* `error-message` – Container for input validation errors
* `visualization` – Container for array visualization
* `array-cell-{index}` – Individual array elements in visualization
* `jump-{from}-{to}` – Visual representation of jumps
* `example-1`, `example-2`, `example-3` – Buttons to load sample cases

---

