class ListNode {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

function isBalanced(root: TreeNode | null): boolean {
    if(!root) return true;
    
    const recur = (node) => {
        if(!node) return 0;

        let left = recur(node.left);
        if(left === -1) return -1;

        let right = recur(node.right);
        if(right === -1) return -1;

        if(Math.abs(left - right) > 1) return -1;

        return Math.max(right, left) + 1;
    }

    let final = recur(root);

    return final !== -1 ? true : false;
};

let three = new ListNode(3);
let nine = new ListNode(9);
let twenty = new ListNode(20);
let fifteen = new ListNode(15);
let seven = new ListNode(7);

three.left = nine;
three.right = twenty;
twenty.left = fifteen;
twenty.right = seven;

console.log(isBalanced(three));
