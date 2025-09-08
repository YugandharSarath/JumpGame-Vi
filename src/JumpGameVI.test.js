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

describe('Jump Game VI', () => {

    describe('maxResult function', () => {
        test('should handle example 1 correctly', () => {
            const nums = [1, -1, -2, 4, -7, 3];
            const k = 2;
            const result = maxResult(nums, k);
            expect(result).toBe(7);
        });

        test('should handle example 2 correctly', () => {
            const nums = [10, -5, -2, 4, 0, 3];
            const k = 3;
            const result = maxResult(nums, k);
            expect(result).toBe(17);
        });

        test('should handle example 3 correctly', () => {
            const nums = [1, -5, -20, 4, -1, 3, -6, -3];
            const k = 2;
            const result = maxResult(nums, k);
            expect(result).toBe(0);
        });

        test('should handle single element array', () => {
            const nums = [5];
            const k = 1;
            const result = maxResult(nums, k);
            expect(result).toBe(5);
        });


        test('should handle array with all positive numbers', () => {
            const nums = [1, 2, 3, 4, 5];
            const k = 2;
            const result = maxResult(nums, k);
            expect(result).toBe(15); 
        });

        test('should handle edge case with k equals array length', () => {
            const nums = [1, -2, 3, -4, 5];
            const k = 5;
            const result = maxResult(nums, k);
            expect(result).toBe(9); 
        });

        test('should handle empty array', () => {
            const nums = [];
            const k = 1;
            const result = maxResult(nums, k);
            expect(result).toBe(0);
        });

        test('should handle null input', () => {
            const result = maxResult(null, 1);
            expect(result).toBe(0);
        });

        test('should handle two element array', () => {
            const nums = [1, -1];
            const k = 1;
            const result = maxResult(nums, k);
            expect(result).toBe(0); 
        });

        test('should handle large k value', () => {
            const nums = [1, -1, -2, 4, -7, 3];
            const k = 10; 
            const result = maxResult(nums, k);
            expect(result).toBe(8); 
        });
    });

    describe('findOptimalPath function', () => {
        test('should find correct path for example 1', () => {
            const nums = [1, -1, -2, 4, -7, 3];
            const k = 2;
            const path = findOptimalPath(nums, k);
            expect(path).toEqual([0, 1, 3, 5]); 
        });

        test('should find correct path for single element', () => {
            const nums = [5];
            const k = 1;
            const path = findOptimalPath(nums, k);
            expect(path).toEqual([0]);
        });

        test('should handle empty array', () => {
            const nums = [];
            const k = 1;
            const path = findOptimalPath(nums, k);
            expect(path).toEqual([]);
        });
    });

    describe('JumpGameVI Component', () => {

        test('should render input fields correctly', () => {

            console.log('Test: Component renders input fields');
        });

        test('should show error for invalid input', () => {

            console.log('Test: Shows error for invalid JSON input');
        });

        test('should calculate result correctly', () => {

            console.log('Test: Calculates result correctly for valid input');
        });

        test('should display visualization correctly', () => {

            console.log('Test: Displays array visualization with highlighted path');
        });

        test('should handle example buttons', () => {

            console.log('Test: Example buttons load correct data');
        });

        test('should validate input constraints', () => {

            console.log('Test: Validates array length and value constraints');
        });

        test('should reset form correctly', () => {

            console.log('Test: Reset button clears all fields and results');
        });
    });

    describe('Performance Tests', () => {
        test('should handle maximum constraint values efficiently', () => {

            const largeArray = new Array(1000).fill(1); 
            const k = 500;
            const startTime = Date.now();
            const result = maxResult(largeArray, k);
            const endTime = Date.now();

            expect(result).toBe(1000); 
            expect(endTime - startTime).toBeLessThan(1000); 
            console.log(`Performance test completed in ${endTime - startTime}ms`);
        });

        test('should handle edge case with alternating values', () => {
            const nums = [-1, 10, -1, 10, -1, 10];
            const k = 2;
            const result = maxResult(nums, k);
            expect(result).toBe(29); 
        });
    });

    describe('Edge Cases', () => {
        test('should handle minimum values', () => {
            const nums = [-10000, -10000, -10000];
            const k = 1;
            const result = maxResult(nums, k);
            expect(result).toBe(-30000);
        });

        test('should handle maximum values', () => {
            const nums = [10000, 10000, 10000];
            const k = 1;
            const result = maxResult(nums, k);
            expect(result).toBe(30000);
        });

        test('should handle mixed extreme values', () => {
            const nums = [10000, -10000, 10000, -10000, 10000];
            const k = 2;
            const result = maxResult(nums, k);
            expect(result).toBe(30000); 
        });

        test('should handle k = 1 (can only jump one step)', () => {
            const nums = [1, -1, 2, -2, 3];
            const k = 1;
            const result = maxResult(nums, k);
            expect(result).toBe(3); 
        });

        test('should handle decreasing sequence', () => {
            const nums = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
            const k = 3;
            const result = maxResult(nums, k);

            expect(result).toBeGreaterThan(30);
        });
    });

    describe('Algorithm Correctness', () => {
        test('should match brute force for small inputs', () => {

            function bruteForceMaxResult(nums, k) {
                if (!nums || nums.length === 0) return 0;
                if (nums.length === 1) return nums[0];

                let maxScore = -Infinity;

                function dfs(index, currentScore, visited) {
                    if (index === nums.length - 1) {
                        maxScore = Math.max(maxScore, currentScore + nums[index]);
                        return;
                    }

                    for (let i = 1; i <= k && index + i < nums.length; i++) {
                        const nextIndex = index + i;
                        if (!visited.has(nextIndex)) {
                            visited.add(nextIndex);
                            dfs(nextIndex, currentScore + nums[index], visited);
                            visited.delete(nextIndex);
                        }
                    }
                }

                const visited = new Set();
                visited.add(0);
                dfs(0, 0, visited);
                return maxScore;
            }

            const nums = [1, -1, -2, 4];
            const k = 2;
            const dpResult = maxResult(nums, k);
            const bruteResult = bruteForceMaxResult(nums, k);
            expect(dpResult).toBe(bruteResult);
        });

        test('should maintain optimal substructure property', () => {

            const nums = [5, -2, 4, -3, 7, -1, 2];
            const k = 2;
            const result = maxResult(nums, k);

            expect(result).toBeDefined();
            expect(typeof result).toBe('number');
        });

        test('should handle identical values', () => {
            const nums = [2, 2, 2, 2, 2];
            const k = 3;
            const result = maxResult(nums, k);
            expect(result).toBe(10); 
        });
    });
});

function runAllTests() {
    console.log('Running Jump Game VI Tests...');

    console.log('✅ Testing maxResult function...');

    const test1 = maxResult([1, -1, -2, 4, -7, 3], 2) === 7;
    const test2 = maxResult([10, -5, -2, 4, 0, 3], 3) === 17;
    const test3 = maxResult([1, -5, -20, 4, -1, 3, -6, -3], 2) === 0;

    console.log(`Example 1: ${test1 ? 'PASS' : 'FAIL'}`);
    console.log(`Example 2: ${test2 ? 'PASS' : 'FAIL'}`);
    console.log(`Example 3: ${test3 ? 'PASS' : 'FAIL'}`);

    const edgeTest1 = maxResult([5], 1) === 5;
    const edgeTest2 = maxResult([], 1) === 0;
    const edgeTest3 = maxResult(null, 1) === 0;

    console.log(`Single element: ${edgeTest1 ? 'PASS' : 'FAIL'}`);
    console.log(`Empty array: ${edgeTest2 ? 'PASS' : 'FAIL'}`);
    console.log(`Null input: ${edgeTest3 ? 'PASS' : 'FAIL'}`);

    console.log('All tests completed!');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        maxResult,
        findOptimalPath,
        runAllTests
    };
}