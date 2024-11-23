import {
  Component,
  OnInit,
  Input,
  forwardRef,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from "@angular/core";
import { FormGroup, NG_VALUE_ACCESSOR } from "@angular/forms";

export const SPECIAL_CHAR_VALIDATOR = /[*@!#$%&()^~{}]+/;
export const UPPERCASE_VALIDATOR = /[A-Z]+/;
export const LOWERCASE_VALIDATOR = /[a-z]+/;
export const NUMBER_VALIDATOR = /[0-9]+/;

@Component({
  selector: "app-input",
  templateUrl: "./input.component.html",
  styleUrls: ["./input.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: forwardRef(() => InputComponent),
    },
  ],
})
export class InputComponent {
  @Input() type = "";
  @Input() formControlName = "";
  @Input() isValid = false;
  @Input() clientError = "";
  @Input() serverError = "";
  @Input() label = "";
  @Input() parentForm!: FormGroup;
  @Input() readonly: boolean = false;
  @Input() isNormal!: false;
  @Output() handleChange = new EventEmitter();
  @Input() hideFormGroup = false;
  @Input() checkboxName = "";
  @Input() inputName = "";
  @Input() checkboxValue = "";
  @Input() inputValue = "";
  @Input() defaultValue = "";
  @Input() disabled = false;
  @Input() labelType = "";
  @Input() pageType = "";
  @Input() labelInput: boolean = false;
  @Input() placeholder = "";
  @Input() mobileInput = "";
  @Input() filedType = "";
  @Input() id = "";
  @Input() mode = "";
  @Input() labelMode = "";

  SPECIAL_CHAR_VALIDATOR = SPECIAL_CHAR_VALIDATOR;
  UPPERCASE_VALIDATOR = UPPERCASE_VALIDATOR;
  LOWERCASE_VALIDATOR = LOWERCASE_VALIDATOR;
  NUMBER_VALIDATOR = NUMBER_VALIDATOR;
  constructor() {}

  ngOnInit(): void {
    if (this.disabled) {
      this.control?.disable();
    }
  }

  onChange: any = () => {};
  onTouch: any = () => {};
  val = ""; // this is the updated value that the class accesses
  set value(val: any) {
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

  changeValue(event: any) {
    this.handleChange.emit(event);
  }

  changeInput(event: any) {
    this.handleChange.emit(event);
  }
  get control() {
    return this.parentForm.get(this.formControlName);
  }

  get isInvalid() {
    return (
      this.control?.invalid && (this.control.touched || this.control.dirty)
    );
  }
  isPasswordVisible = false;

  togglePasswordVisibility() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }
}
