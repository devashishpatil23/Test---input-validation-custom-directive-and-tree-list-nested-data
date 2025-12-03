import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputValidationComponent } from './components/input-validation/input-validation.component';
import { TreeListComponent } from './components/tree-list/tree-list.component';
import { companyData } from './data';

@Component({
  selector: 'app-root',
  imports: [InputValidationComponent, TreeListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'siemens-test';
  data = companyData.organization;
}
