const Utils = {
  escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  money(amount, currency = '₸') {
    return `${Math.round(amount).toLocaleString('ru-RU')} ${currency}`;
  },

  todayLocal() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  },

  addMonths(isoDate, months) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const date = new Date(y, m - 1 + months, d);
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  },

  uid() {
    return 'ST-' + Date.now().toString(36).toUpperCase() + '-' +
      Math.random().toString(36).slice(2, 6).toUpperCase();
  },

  deepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
  },

  download(filename, text, mime = 'text/plain') {
    const content = typeof I18n !== 'undefined' ? I18n.translateText(text) : text;
    const blob = new Blob(['﻿' + content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
};
