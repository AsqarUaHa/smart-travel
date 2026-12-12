class FormMemento {
  #state;
  constructor(state) {
    this.#state = Object.freeze(Utils.deepCopy(state));
    this.savedAt = new Date();
  }
  getState() { return Utils.deepCopy(this.#state); }
}

class FormHistory {
  constructor(limit = 20) {
    this.stack = [];
    this.limit = limit;
  }
  push(memento) {
    this.stack.push(memento);
    if (this.stack.length > this.limit) this.stack.shift();
  }
  pop() { return this.stack.pop() || null; }
  get size() { return this.stack.length; }
}
