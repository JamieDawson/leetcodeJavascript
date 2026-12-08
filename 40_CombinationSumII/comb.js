function combinationSum2(candidates: number[], target: number): number[][] {
    const dfs = (candidates, target, i, cur, total) => {
        if (total === target) {
            res.push([...cur]);
            return;
        }
        if (total > target || i === candidates.length) {
            return;
        }

        cur.push(candidates[i]);
        dfs(candidates, target, i + 1, cur, total + candidates[i]);
        cur.pop();

        while (i + 1 < candidates.length && candidates[i] === candidates[i + 1]) i++;
        
        dfs(candidates, target, i + 1, cur, total);
    }

    let res = [];
    candidates.sort((a, b) => a - b);
    dfs(candidates, target, 0, [], 0);
    return res;
};