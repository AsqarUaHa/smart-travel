class Command {
  get label() { return ''; }
  execute() { throw new Error('execute() іске асырылмаған'); }
  undo() { throw new Error('undo() іске асырылмаған'); }
}

class BookingStatusCommand extends Command {
  constructor(facade, bookingId) {
    super();
    this.facade = facade;
    this.bookingId = bookingId;
    this.before = null;
  }
  execute() {
    this.before = this.facade.repository.findById(this.bookingId).toJSON();
    this.run();
  }
  undo() {
    this.facade.repository.save(new Booking(this.before));
  }
}

class PayBookingCommand extends BookingStatusCommand {
  get label() { return `${this.bookingId} төлемі`; }
  run() { this.facade.payBooking(this.bookingId); }
}

class CancelBookingCommand extends BookingStatusCommand {
  get label() { return `${this.bookingId} болдырмау`; }
  run() { this.facade.cancelBooking(this.bookingId); }
}

class DeleteBookingCommand extends Command {
  constructor(facade, bookingId) { super(); this.facade = facade; this.bookingId = bookingId; }
  get label() { return `${this.bookingId} жою`; }
  execute() {
    this.removed = this.facade.repository.findById(this.bookingId);
    this.facade.repository.remove(this.bookingId);
  }
  undo() { if (this.removed) this.facade.repository.save(this.removed); }
}

class ClearHistoryCommand extends Command {
  constructor(facade) { super(); this.facade = facade; }
  get label() { return 'Тарихты тазалау'; }
  execute() {
    this.snapshot = this.facade.repository.getAll();
    this.facade.repository.replaceAll([]);
  }
  undo() { this.facade.repository.replaceAll(this.snapshot || []); }
}

class CommandInvoker {
  constructor() { this.history = []; }
  run(command) {
    command.execute();
    this.history.push(command);
    return command;
  }
  undo() {
    const command = this.history.pop();
    if (command) command.undo();
    return command;
  }
  get canUndo() { return this.history.length > 0; }
  get lastLabel() { return this.canUndo ? this.history[this.history.length - 1].label : ''; }
}
