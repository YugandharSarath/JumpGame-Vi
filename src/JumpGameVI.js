const { useState, useEffect } = React;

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

function JumpGameVI() {
    const [numsInput, setNumsInput] = useState('[1,-1,-2,4,-7,3]');
    const [kInput, setKInput] = useState('2');
    const [result, setResult] = useState(null);
    const [path, setPath] = useState([]);
    const [error, setError] = useState('');
    const [isCalculating, setIsCalculating] = useState(false);

    const handleCalculate = () => {
        setError('');
        setIsCalculating(true);

        try {

            const nums = JSON.parse(numsInput);
            const k = parseInt(kInput);

            if (!Array.isArray(nums)) {
                throw new Error('Numbers must be an array');
            }

            if (nums.length === 0) {
                throw new Error('Array cannot be empty');
            }

            if (nums.length > 100000 || k > 100000) {
                throw new Error('Array length and k must be ≤ 100,000');
            }

            if (k < 1) {
                throw new Error('k must be at least 1');
            }

            if (!nums.every(num => Number.isInteger(num) && num >= -10000 && num <= 10000)) {
                throw new Error('All numbers must be integers between -10,000 and 10,000');
            }

            const maxScore = maxResult(nums, k);
            const optimalPath = findOptimalPath(nums, k);

            setResult(maxScore);
            setPath(optimalPath);

        } catch (err) {
            setError(err.message);
            setResult(null);
            setPath([]);
        } finally {
            setIsCalculating(false);
        }
    };

    const handleReset = () => {
        setNumsInput('[1,-1,-2,4,-7,3]');
        setKInput('2');
        setResult(null);
        setPath([]);
        setError('');
    };

    const parseNums = () => {
        try {
            return JSON.parse(numsInput);
        } catch {
            return [];
        }
    };

    const nums = parseNums();

    return (
        <div className="jump-game-vi">
            <div className="controls">
                <div className="input-group">
                    <label htmlFor="nums-input">Array (JSON format):</label>
                    <input
                        id="nums-input"
                        data-testid="nums-input"
                        type="text"
                        value={numsInput}
                        onChange={(e) => setNumsInput(e.target.value)}
                        placeholder="[1,-1,-2,4,-7,3]"
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="k-input">Max Jump Distance (k):</label>
                    <input
                        id="k-input"
                        data-testid="k-input"
                        type="number"
                        value={kInput}
                        onChange={(e) => setKInput(e.target.value)}
                        min="1"
                        placeholder="2"
                    />
                </div>

                <div className="button-group">
                    <button
                        data-testid="calculate-button"
                        onClick={handleCalculate}
                        disabled={isCalculating}
                        className="calculate-btn"
                    >
                        {isCalculating ? 'Calculating...' : 'Calculate Maximum Score'}
                    </button>

                    <button
                        data-testid="reset-button"
                        onClick={handleReset}
                        className="reset-btn"
                    >
                        Reset
                    </button>
                </div>
            </div>

            {error && (
                <div className="error" data-testid="error-message">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {result !== null && !error && (
                <div className="result-section">
                    <div className="result" data-testid="result-display">
                        <h3>Maximum Score: <span className="score">{result}</span></h3>
                    </div>

                    {path.length > 0 && (
                        <div className="path-section" data-testid="path-display">
                            <h4>Optimal Path:</h4>
                            <div className="path-info">
                                <p>Indices: [{path.join(' → ')}]</p>
                                <p>Values: [{path.map(i => nums[i]).join(' → ')}]</p>
                                <p>Path Sum: {path.map(i => nums[i]).reduce((sum, val) => sum + val, 0)}</p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            <div className="visualization" data-testid="visualization">
                <h4>Array Visualization:</h4>
                <div className="array-display">
                    {Array.isArray(nums) && nums.length > 0 && nums.map((num, index) => (
                        <div
                            key={index}
                            className={`array-cell ${path.includes(index) ? 'highlighted' : ''} ${num >= 0 ? 'positive' : 'negative'}`}
                            data-testid={`array-cell-${index}`}
                        >
                            <div className="cell-index">{index}</div>
                            <div className="cell-value">{num}</div>
                        </div>
                    ))}
                </div>

                {path.length > 0 && (
                    <div className="jump-arrows">
                        {path.slice(0, -1).map((fromIndex, i) => {
                            const toIndex = path[i + 1];
                            return (
                                <div
                                    key={`${fromIndex}-${toIndex}`}
                                    className="jump-arrow"
                                    style={{
                                        left: `${(fromIndex / Math.max(nums.length - 1, 1)) * 100}%`,
                                        width: `${((toIndex - fromIndex) / Math.max(nums.length - 1, 1)) * 100}%`
                                    }}
                                    data-testid={`jump-${fromIndex}-${toIndex}`}
                                >
                                    <span className="arrow">→</span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <div className="examples">
                <h4>Quick Examples:</h4>
                <div className="example-buttons">
                    <button
                        className="example-btn"
                        onClick={() => {
                            setNumsInput('[1,-1,-2,4,-7,3]');
                            setKInput('2');
                        }}
                        data-testid="example-1"
                    >
                        Example 1 (k=2)
                    </button>
                    <button
                        className="example-btn"
                        onClick={() => {
                            setNumsInput('[10,-5,-2,4,0,3]');
                            setKInput('3');
                        }}
                        data-testid="example-2"
                    >
                        Example 2 (k=3)
                    </button>
                    <button
                        className="example-btn"
                        onClick={() => {
                            setNumsInput('[1,-5,-20,4,-1,3,-6,-3]');
                            setKInput('2');
                        }}
                        data-testid="example-3"
                    >
                        Example 3 (k=2)
                    </button>
                </div>
            </div>
        </div>
    );
}

export default JumpGameVI;