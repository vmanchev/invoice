import { Injectable } from '@angular/core';
import { Invoice } from '../models/invoice.model';

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private key = 'invoices';

  save(invoice: Invoice) {
    localStorage.setItem(this.key, JSON.stringify([...this.getAll(), invoice]));
  }

  getAll(): Invoice[] {
    return localStorage.getItem(this.key)
      ? JSON.parse(localStorage.getItem(this.key) as string)
      : [];
  }

  getById(id: number): Invoice {
    return this.getAll().find(invoice => invoice.idx === id) as Invoice;
  }

  getNextId(): number {
    const invoiceIdxs = this.getAll()
      .map((invoice: Invoice) => Number(invoice.idx))
      .sort();

    if (!invoiceIdxs.length) {
      return 1;
    }

    return Math.max(...invoiceIdxs) + 1;
  }
}
