class ProgramComponent {
  getHours() { throw new Error('getHours() іске асырылмаған'); }
  getActivityCount() { throw new Error('getActivityCount() іске асырылмаған'); }
  render() { throw new Error('render() іске асырылмаған'); }
}

class Activity extends ProgramComponent {
  constructor(title, hours) {
    super();
    this.title = title;
    this.hours = hours;
  }
  getHours() { return this.hours; }
  getActivityCount() { return 1; }
  render() {
    return `<li>${Utils.escapeHtml(this.title)} <span class="muted">(${this.hours} сағ)</span></li>`;
  }
}

class ProgramGroup extends ProgramComponent {
  constructor(title) {
    super();
    this.title = title;
    this.children = [];
  }
  add(component) {
    this.children.push(component);
    return this;
  }
  remove(component) {
    this.children = this.children.filter((c) => c !== component);
    return this;
  }
  getHours() {
    return this.children.reduce((sum, c) => sum + c.getHours(), 0);
  }
  getActivityCount() {
    return this.children.reduce((sum, c) => sum + c.getActivityCount(), 0);
  }
  render() {
    const items = this.children.map((c) => c.render()).join('');
    return `<li><b>${Utils.escapeHtml(this.title)}</b> <span class="muted">(${this.getHours()} сағ)</span><ul>${items}</ul></li>`;
  }

  static fromData(title, days) {
    const root = new ProgramGroup(title);
    (days || []).forEach((d) => {
      const day = new ProgramGroup(d.day);
      d.items.forEach(([name, hours]) => day.add(new Activity(name, hours)));
      root.add(day);
    });
    return root;
  }
}
