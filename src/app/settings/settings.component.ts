import {
  Component,
  ElementRef,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Settings } from '../models/settings.model';
import { SettingsService } from '../services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
})
export class SettingsComponent implements OnInit {
  form = new FormGroup({
    name: new FormControl('', [Validators.required]),
    eik: new FormControl('', [
      Validators.required,
      Validators.minLength(9),
      Validators.maxLength(9),
    ]),
    vat: new FormControl('', [
      Validators.minLength(11),
      Validators.maxLength(11),
    ]),
    address: new FormControl('', [Validators.required]),
    mol: new FormControl('', [Validators.required]),
  });

  isSubmitted = false;
  modalRef?: BsModalRef;
  @ViewChild('successDialog') successDialog!: TemplateRef<any>;

  constructor(
    private settingsService: SettingsService,
    private modalService: BsModalService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form.patchValue(this.settingsService.get());
  }

  onSubmit() {
    this.isSubmitted = true;

    if (!this.form.valid) {
      return;
    }

    this.settingsService.save(this.form.value as Settings);

    this.modalService.show(this.successDialog, {
      backdrop: false,
    });

    setTimeout(() => this.modalService.hide(), 1500);

    this.router.navigate(['/']);
  }
}
