function combinationSum(candidates: number[], target: number): number[][] {
    let ans = [];
    let cur = [];
    backtrack(candidates, target, ans, cur, 0);
    return ans;
};

const backtrack = (candidates, target, ans, cur, index) => {
    if(target === 0) {
        ans.push([...cur])
    } else if (target < 0 || index >= candidates.length) {
        return ;
    } else {
        cur.push(cur[index]);
        backtrack(candidates, target - candidates[index], ans, cur, index);
        cur.pop();
        backtrack(candidates, target, ans, cur, index + 1)
    }
}