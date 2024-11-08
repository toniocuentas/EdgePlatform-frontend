import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import cardValidator from 'card-validator';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss']
})
export class BillingComponent implements OnInit {
  addBank!: FormGroup;
  isNewCardPayment: boolean = false;
  selectedCard: any = '';
  maxLength: number = 19;
  maxCvvLength: number = 3;
  imask: any;
  issuerIconUrl: string | null = null;
  cardname: string | null = null;
  cards: any[] = [];
  

  tableColumns = [
    { field: 'date', header: 'Date' },
    { field: 'name', header: 'Card Holder Name' },
    { field: 'type', header: 'Card Type' },
    { field: 'amount', header: 'Amount' }
  ];

  tableData = [
    { date: '2024-10-01', name: 'John Doe', type: 'Visa', amount: '$150.00' }
  ];

  month = [
    { name: 'January' }, { name: 'February' }, { name: 'March' }, { name: 'April' },
    { name: 'May' }, { name: 'June' }, { name: 'July' }, { name: 'August' },
    { name: 'September' }, { name: 'October' }, { name: 'November' }, { name: 'December' }
  ];
  
  years = Array.from({ length: 17 }, (_, i) => ({ name: 2024 + i }));

  constructor(private fb: FormBuilder, private messageService: MessageService) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCards();
  }

  initForm() {
    this.addBank = this.fb.group({
      nameOnCard: ['', Validators.required],
      cardNumber: ['', [Validators.required]],
      month: ['', Validators.required],
      year: ['', Validators.required],
      cvc: ['', [
        Validators.required,
        Validators.pattern('^[0-9]*$'), // Ensures only digits
        Validators.maxLength(3)         // Limits input to 3 characters
      ]],
      isPrimary: [false]
    });
  }

  loadCards() {
    const storedCards = localStorage.getItem('paymentMethod');
    if (storedCards) {
      this.cards = JSON.parse(storedCards);
    }
  }

  editBankDetails(card: any) {
    this.selectedCard = card;
    this.addBank.patchValue({
      nameOnCard: card.nameOnCard,
      cardNumber: card.cardNumber,
      month: card.month,
      year: card.year,
      cvc: card.cvc,
      isPrimary: card.isPrimary
    });
    this.issuerIconUrl= card.issuerIconUrl
    this.isNewCardPayment = true;
  }

  addCard() {
    if (this.addBank.valid) {
      const cardData = {
        id: this.selectedCard ? this.selectedCard.id : this.cards.length + 1,
        nameOnCard: this.addBank.value.nameOnCard,
        cardNumber: this.addBank.value.cardNumber,
        month: this.addBank.value.month,
        year: this.addBank.value.year,
        cvc: this.addBank.value.cvc,
        isPrimary: this.addBank.value.isPrimary,
        issuerIconUrl: this.issuerIconUrl,
        name: this.cardname
      };

      if (this.selectedCard) {
        this.cards = this.cards.map(card => (card.id === this.selectedCard.id ? cardData : card));
        this.messageService.add({ severity: 'success', summary: 'Update', detail: 'Bank Detail Updated successfully' });
      } else {
        this.cards.push(cardData);
        this.messageService.add({ severity: 'success', summary: 'Add', detail: 'New Bank Detail Added successfully' });
      }

      localStorage.setItem('paymentMethod', JSON.stringify(this.cards));
      this.resetForm();
    }
  }

  handleDialogClose() {
    this.resetForm();
  }

  deleteBankDetails(card: any) {
    this.cards = this.cards.filter(c => c.id !== card.id);
    localStorage.setItem('paymentMethod', JSON.stringify(this.cards));
    this.messageService.add({ severity: 'success', summary: 'Delete', detail: 'Bank Detail Deleted successfully' });
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.addBank.reset();
    this.selectedCard = '';
    this.addBank.markAsPristine();
    this.addBank.markAsUntouched();
    this.issuerIconUrl = null;
    this.isNewCardPayment = false;
  }

  validateCardNumber() {
    const cardNumber = this.addBank.controls['cardNumber'].value;
    const validationRes = cardValidator.number(cardNumber);

    if (validationRes.card) {
      this.maxLength = validationRes.card.lengths?.[0] + (validationRes.card.gaps?.length || 0) || 19;
      this.maxCvvLength = validationRes.card.code?.size || 3;
      let maskArray = new Array(this.maxLength).fill('0');
      validationRes.card.gaps?.reverse().forEach(gap => {
        maskArray.splice(gap, 0, ' ');
      });
      this.imask = { mask: maskArray.join('') };
      this.cardname = validationRes.card.niceType;
      this.issuerIconUrl = `https://cdn.flnf.hu/assets/${validationRes.card.type}.svg`;
    } else {
      this.maxLength = 19;
      this.maxCvvLength = 3;
      this.issuerIconUrl = null;
    }
  }




  getMonthNumber(month: string): string {
    const monthMap: Record<string, number> = {
        January: 1,
        February: 2,
        March: 3,
        April: 4,
        May: 5,
        June: 6,
        July: 7,
        August: 8,
        September: 9,
        October: 10,
        November: 11,
        December: 12
    };
    
    const monthNumber = monthMap[month];
    return monthNumber ? monthNumber.toString().padStart(2, '0') : '00';
  }
  keyPress(event: any) {
    const cvcValue = this.addBank.value.cvc;
    if (cvcValue && cvcValue.length >= 3 && event.keyCode !== 8 && event.keyCode !== 46) {
      event.preventDefault();
      return;
    }
    const pattern = /[0-9]/;
    let inputChar = String.fromCharCode(event.charCode);
    if (!pattern.test(inputChar)) {
      event.preventDefault();
    }
  }
  
  
  onPrimaryCardChange(event: any) {
    const isPrimarySelected = event.checked;
    if (isPrimarySelected) {
      const primaryCard = this.cards.find(card => card.isPrimary);
      if (primaryCard) {
        this.messageService.add({severity: 'error',
        summary: 'Error', detail: 'A primary card already exists. You cannot select another card as primary' });
        this.addBank.get('isPrimary')?.setValue(false); 
      } else {
      }
    } else {
    }
  }


  
}
