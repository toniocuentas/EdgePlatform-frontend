import {
  Component,
  OnInit,
  Input,
  forwardRef,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: forwardRef(() => SelectComponent),
    },
  ],
})
export class SelectComponent implements OnInit  {

  @Input() items:any;
  @Input() formControlName = '';
  @Input() isValid = false;
  @Input() clientError = '';
  @Input() serverError = '';
  @Input() label = '';
  @Input() parentForm!: FormGroup;
  @Input() bindLabel = '';
  @Input() bindValue:any = '';
  @Input() multi = false;
  @Input() closeOnSelect = true;
  @Input() isNormal = false;
  @Input() selectedValue = '';
  @Input() name = '';
  @Output() handleChange = new EventEmitter();
  @Input() labelType= '';
  @Input() pageType = ''
  @Input() labelInput:boolean = false;
  @Input() placeholder = ''
  @Input() editable = false;
  @Output() selectionChange = new EventEmitter<any>();



  @Output() change = new EventEmitter<any>();

  onChangeVale(event: any) {
    this.change.emit(event);
  }

  constructor() {}

  ngOnInit(): void {
    console.log(this.items)
  }
  onChange: any = () => {};
  onTouch: any = () => {};
  val = ''; // this is the updated value that the class accesses
  set value(val:any) {
    // this value is updated by programmatic changes if( val !== undefined && this.val !== val){
    this.val = val;
    this.onChange(val);
    this.onTouch(val);
  }
  // this method sets the value programmatically
  writeValue(value: any) {
    this.value = value;
  }

  // upon UI element value changes, this method gets triggered
  registerOnChange(fn: any) {
    this.onChange = fn;
  }
  // upon touching the element, this method gets triggered
  registerOnTouched(fn: any) {
    this.onTouch = fn;
  }

  changeValue(event:any) {
    this.handleChange.emit(event);
  }

  changeInput(event:any) {
    this.handleChange.emit(event);
  }
  get control() {
    return this.parentForm.get(this.formControlName);
  }

  get isInvalid() {
    return this.control?.invalid && (this.control.touched || this.control.dirty);
  }

  onSelectionChange(event:any) {
    this.selectionChange.emit(event.value);
  }
}
