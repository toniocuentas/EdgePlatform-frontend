import {
  Component,
  OnInit,
  Input,
  forwardRef,
  Output,
  EventEmitter,
} from '@angular/core';
import { FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CalendarTypeView } from 'primeng/calendar';

@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: forwardRef(() => DatePickerComponent),
    },
  ],
})
export class DatePickerComponent implements OnInit {
  @Input() formControlName = '';
  @Input() isValid = false;
  @Input() clientError = '';
  @Input() serverError = '';
  @Input() label = '';
  @Input() parentForm!: FormGroup;
  @Output() handleChange = new EventEmitter();
  @Input() hideFormGroup = false;
  @Input() placeholder = '';
  @Input() view!: CalendarTypeView;
  @Input() dateFormat = '';
  @Input() yearNavigator = false; 
  @Input() pickerType = ''
  // Declare yearNavigator as an Input

  currentYear: number = new Date().getFullYear();

  constructor() {}

  ngOnInit(): void {}

  onChange: any = () => {};
  onTouch: any = () => {};
  val = '';

  set value(val: any) {
    this.val = val;
    this.onChange(val);
    this.onTouch(val);
  }

  writeValue(value: any) {
    this.value = value;
  }

  registerOnChange(fn: any) {
    this.onChange = fn;
  }

  registerOnTouched(fn: any) {
    this.onTouch = fn;
  }

  changeValue(event: any) {
    this.handleChange.emit(event);
  }

  get control() {
    return this.parentForm.get(this.formControlName);
  }

  get isInvalid() {
    return this.control?.invalid && (this.control.touched || this.control.dirty);
  }
}
