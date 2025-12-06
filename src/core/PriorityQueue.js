class PriorityQueue {
  constructor() {
    this.queue = [];
  }

  push(item) {
    this.queue.push(item);
    this._bubbleUp(this.queue.length - 1);
  }

  pop() {
    const item = this.queue[0];
    swap(this.queue, 0, this.queue.length - 1);
    this.queue.pop();
    this._bubbleDown(0);
    return item;
  }

  peek() {
    return this.queue[0];
  }

  _bubbleUp(index) {
    let ParentIndex =  Math.floor((index - 1) / 2);
    while (index > 0 && this.queue[index].priority > this.queue[ParentIndex].priority) {
      swap(this.queue, index, ParentIndex);
      index = ParentIndex;
      ParentIndex = Math.floor((index - 1) / 2);
    }
  }

  _bubbleDown(index) {
    let childrenLeftIndex = index * 2 + 1;
    let childrenRightIndex = index * 2 + 2;

    let existsLeft = childrenLeftIndex < this.queue.length;
    let existsRight = childrenRightIndex < this.queue.length;

    while (existsLeft) {
      let wichChildBigger = existsRight && this.queue[childrenRightIndex].priority > this.queue[childrenLeftIndex].priority ? childrenRightIndex : childrenLeftIndex;
      if (this.queue[index].priority >= this.queue[wichChildBigger].priority) {
        break;
      }
      swap(this.queue, index, wichChildBigger);
      index = wichChildBigger;
      childrenLeftIndex = index * 2 + 1;
      childrenRightIndex = index * 2 + 2;
      existsLeft = childrenLeftIndex < this.queue.length;
      existsRight = childrenRightIndex < this.queue.length;
    }
  }
}

function swap(arr, index1, index2) {
  [arr[index1], arr[index2]] = [arr[index2], arr[index1]];
}

export default PriorityQueue