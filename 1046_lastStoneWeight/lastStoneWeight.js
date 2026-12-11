function lastStoneWeight(stones: number[]): number {
    let maxPri = new MaxPriorityQueue<number>();

    for(let num of stones){
        maxPri.enqueue(num)
    }

    while(maxPri.size() > 1) {
        let stone1 = maxPri.dequeue();
        let stone2 = maxPri.dequeue();

        if(stone1 !== stone2) {
            maxPri.enqueue(stone1 - stone2);
        }
    }

    return maxPri.size() === 1 ? maxPri.dequeue() : 0;
};

