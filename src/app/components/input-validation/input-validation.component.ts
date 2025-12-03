import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ChangeColorDirective } from '../../directives/change-color.directive';

@Component({
  selector: 'app-input-validation',
  imports: [ReactiveFormsModule, ChangeColorDirective],
  templateUrl: './input-validation.component.html',
  styleUrl: './input-validation.component.scss',
})
export class InputValidationComponent implements OnInit {
  numberForm!: FormGroup;
  fb = inject(FormBuilder);
  output: number = 0;

  ngOnInit(): void {
    this.numberForm = this.fb.group({
      numberInput: [
        '',
        [Validators.required, Validators.min(1), Validators.max(10)],
      ],
    });
  }

  onSubmit() {
    this.output = this.numberForm.get('numberInput')?.value;
    this.numberForm.reset();
  }
}
