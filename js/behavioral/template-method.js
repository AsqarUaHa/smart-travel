class ReceiptTemplate {
  generate(booking) {
    const tour = booking.tour;
    const q = booking.quote;
    const parts = [
      this.header(booking),
      this.tourInfo(booking, tour),
      ...q.lines.map((l) => this.line(l.name, l.amount)),
      this.total(q.total)
    ];
    const footer = this.footer(booking);
    if (footer) parts.push(footer);
    return this.wrap(parts);
  }

  header(b) { throw new Error('header() іске асырылмаған'); }
  tourInfo(b, tour) { throw new Error('tourInfo() іске асырылмаған'); }
  line(name, amount) { throw new Error('line() іске асырылмаған'); }
  total(sum) { throw new Error('total() іске асырылмаған'); }
  wrap(parts) { return parts.join('\n'); }
  footer(b) { return ''; }
}

class HtmlReceipt extends ReceiptTemplate {
  header(b) {
    return `<div class="receipt-head">Чек № ${Utils.escapeHtml(b.id)}<span class="muted"> · ${Utils.escapeHtml(b.createdAt)}</span></div>`;
  }
  tourInfo(b, t) {
    const pkg = PackageFactory.for(b.packageLevel).createPackage();
    return `<div class="receipt-info"><b>${Utils.escapeHtml(t.name)}</b> · ${Utils.escapeHtml(b.date)} · ${b.travelers} адам · пакет: ${Utils.escapeHtml(pkg.label)}<br><span class="muted">${pkg.items.map((i) => Utils.escapeHtml(i.name)).join(' · ')}</span></div>`;
  }
  line(name, amount) {
    const cls = amount < 0 ? ' class="minus"' : '';
    return `<div class="receipt-line"><span>${Utils.escapeHtml(name)}</span><span${cls}>${Utils.money(amount)}</span></div>`;
  }
  total(sum) {
    return `<div class="receipt-line receipt-total"><span>Жалпы төлем</span><span>${Utils.money(sum)}</span></div>`;
  }
  wrap(parts) { return `<div class="receipt">${parts.join('')}</div>`; }
}

class TextReceipt extends ReceiptTemplate {
  header(b) { return `SMART TRAVEL — ЧЕК № ${b.id}\nКүні: ${b.createdAt}\n${'='.repeat(44)}`; }
  tourInfo(b, t) {
    const pkg = PackageFactory.for(b.packageLevel).createPackage();
    return `Тур: ${t.name} (${t.country.name})\nСапар күні: ${b.date}\nАдам саны: ${b.travelers}\nПакет: ${pkg.label}\nКлиент: ${b.customer.name}, ${b.customer.phone}\n${'-'.repeat(44)}`;
  }
  line(name, amount) { return `${name}: ${Utils.money(amount)}`; }
  total(sum) { return `${'-'.repeat(44)}\nЖАЛПЫ ТӨЛЕМ: ${Utils.money(sum)}`; }
  footer(b) { return `Күйі: ${b.state.label}\nТөлем: ${PaymentMethods.get(b.paymentMethod).label}\n\nБұл оқу жобасының демо-чегі.`; }
}
