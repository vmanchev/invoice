import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { InvoiceItem } from '../models/invoice-item.model';
import { InvoiceService } from '../services/invoice.service';
import { SettingsService } from '../services/settings.service';

@Component({
  selector: 'app-create-invoice',
  templateUrl: './create-invoice.component.html',
  styleUrls: ['./create-invoice.component.css'],
})
export class CreateInvoiceComponent implements OnInit {
  form = new FormGroup({
    client: new FormGroup({
      name: new FormControl(null, [Validators.required]),
      eik: new FormControl(null, [
        Validators.required,
        Validators.minLength(9),
        Validators.maxLength(9),
      ]),
      vat: new FormControl(null, [
        Validators.required,
        Validators.minLength(11),
        Validators.maxLength(11),
      ]),
      address: new FormControl(null, [Validators.required]),
      mol: new FormControl(null, [Validators.required]),
    }),
    seller: new FormGroup({
      name: new FormControl(),
      eik: new FormControl(),
      vat: new FormControl(),
      address: new FormControl(),
      mol: new FormControl(),
    }),
    items: new FormArray([]),
  });

  isSubmitted = false;
  modalRef?: BsModalRef;
  @ViewChild('successDialog') successDialog!: TemplateRef<any>;

  constructor(
    private settingsService: SettingsService,
    private invoiceService: InvoiceService,
    private modalService: BsModalService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.setSellerData();

    this.addItem();
  }

  onSubmit() {
    this.isSubmitted = true;

    if (this.form.invalid) {
      return;
    }

    const subTotal = (this.form.value.items as InvoiceItem[])
      .map((item: InvoiceItem) => Number(item.totalPrice))
      .reduce((a, b) => a + b, 0);

    this.invoiceService.save({
      ...this.form.value,
      idx: this.invoiceService.getNextId(),
      date: new Date().toISOString().slice(0, 10),
      subTotal,
      vat: (subTotal * 0.2).toFixed(2),
      total: (subTotal * 1.2).toFixed(2),
    } as any);

    this.modalService.show(this.successDialog, {
      backdrop: false,
    });

    setTimeout(() => this.modalService.hide(), 1500);

    this.router.navigate(['/']);
  }

  onCancel() {
    this.router.navigate(['/']);
  }

  addItem() {
    this.items.push(
      new FormGroup({
        name: new FormControl(null, [Validators.required]),
        unitPrice: new FormControl(null, [
          Validators.required,
          Validators.min(0),
        ]),
        quantity: new FormControl(null, [
          Validators.required,
          Validators.min(0),
        ]),
        totalPrice: new FormControl(null, [Validators.required]),
      })
    );
  }

  deleteItem(i: number) {
    this.items.removeAt(i);
  }

  get items(): any {
    return this.form.controls.items;
  }

  calculateItemTotal(idx: number) {
    const controls = this.items.at(idx).controls;

    if (controls.unitPrice.value !== null && controls.quantity.value !== null) {
      controls.totalPrice.setValue(
        (controls.unitPrice.value * controls.quantity.value).toFixed(2)
      );
    }
  }

  private setSellerData() {
    this.form.patchValue({
      seller: this.settingsService.get() as any,
    });
  }
}
