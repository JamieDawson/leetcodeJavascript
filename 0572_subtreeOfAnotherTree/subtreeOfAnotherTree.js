const helper = (node, subNode) => {
    if (!node && !subNode) return true;

    if (node && subNode && node.val === subNode.val) {
        return (helper(node.left, subNode.left) && helper(node.right, subNode.right))
    } else {
        return false;
    }
}

const mainLoop = (node, subRoot) => {
    if (!node) return;

    if (node.val === subRoot.val) {
        if(helper(node, subRoot) === true) return true;
    }

    let left = mainLoop(node.left, subRoot);
    if (left === true) return true;
    let right = mainLoop(node.right, subRoot);
    if (right === true) return true;

    return false;
}

function isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
    if (!root) return true

    return mainLoop(root, subRoot)
};

/*
Time Complexity: O(n * m) worst case

n = nodes in root
m = nodes in subRoot

Space Complexity: O(h) recursion stack (h is tree height, technically O(max(h1, h2)) during comparisons).
*/

