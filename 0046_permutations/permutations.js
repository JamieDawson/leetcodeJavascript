function permute(nums: number[]): number[][] {
    let res = [];
    let curr = [];
    let used = new Set();

    const backtrack = () => {
        if (curr.length === nums.length) {
            res.push([...curr]);
            return;
        }

        for (let i = 0; i < nums.length; i++) {
            if (used.has(nums[i])) continue;

            curr.push(nums[i]);
            used.add(nums[i])
            backtrack();
            curr.pop();
            used.delete(nums[i])

        }
    }

    backtrack();

    return res;
};