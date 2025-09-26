import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CreateInvoiceComponent } from './create-invoice/create-invoice.component';
import { HaveSettingsGuard } from './guards/have-settings.guard';
import { InvoicesListComponent } from './invoices-list/invoices-list.component';
import { PreviewInvoiceComponent } from './preview-invoice/preview-invoice.component';
import { SettingsComponent } from './settings/settings.component';

const routes: Routes = [
  {
    path: '',
    component: InvoicesListComponent,
    canActivate: [HaveSettingsGuard]
  },
  {
    path: 'create',
    component: CreateInvoiceComponent,
    canActivate: [HaveSettingsGuard]
  },
  {
    path: 'invoice/:id',
    component: PreviewInvoiceComponent,
  },
  {
    path: 'settings',
    component: SettingsComponent,
  },
  {
    path: '**',
    redirectTo: '/',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
