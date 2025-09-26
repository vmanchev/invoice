import { Client } from './client.model';
import { InvoiceItem } from './invoice-item.model';
import { Settings } from './settings.model';

export interface Invoice {
  client: Client;
  seller: Settings;
  date: string;
  idx: number;
  items: InvoiceItem[];
  subTotal: number;
  vat?: number;
  total: number;
}
