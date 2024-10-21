import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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

  tableColumns = [
    { field: 'date', header: 'Date' },
    { field: 'name', header: 'Cart Holder Name' },
    { field: 'type', header: 'Cart Type' },
    { field: 'amount', header: 'Amount' },
  ];

  month = [
    { name: 'January' },
    { name: 'February' },
    { name: 'March' },
    { name: 'April' },
    { name: 'May' },
    { name: 'June' },
    { name: 'July' },
    { name: 'August' },
    { name: 'September' },
    { name: 'October' },
    { name: 'November' },
    { name: 'December' }
  ];
  
  years = [
    { name: 2024 },
    { name: 2025 },
    { name: 2026 },
    { name: 2027 },
    { name: 2028 },
    { name: 2029 },
    { name: 2030 },
    { name: 2031 },
    { name: 2032 },
    { name: 2033 },
    { name: 2034 },
    { name: 2035 },
    { name: 2036 },
    { name: 2037 },
    { name: 2038 },
    { name: 2039 },
    { name: 2040 }
  ];
  
  cards: any[] = [];

  tableData = [
    { date: '2024-10-01', name: 'John Doe', type: 'Visa', amount: '$150.00' },
  ];

  constructor(private fb: FormBuilder, private messageService: MessageService) {}

  ngOnInit(): void {
    this.addBank = this.fb.group({
      nameOnCard: ['', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      month: ['', Validators.required],
      year: ['', Validators.required],
      cvc: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]],
      isPrimary: [false]
    });

    this.loadCards();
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
        isPrimary: this.addBank.value.isPrimary
      };

      if (this.selectedCard) {
        this.cards = this.cards.map(card => (card.id === this.selectedCard.id ? cardData : card));
        this.messageService.add({ severity: 'success', summary: 'Update', detail: 'Bank Detail Updated successfully' });
      } else {
        this.cards.push(cardData);
        this.messageService.add({ severity: 'success', summary: 'Add', detail: 'New Bank Detail Added successfully' });
      }

      localStorage.setItem('paymentMethod', JSON.stringify(this.cards));
      this.resetForm()
      this.isNewCardPayment = false;
      this.selectedCard = null;
    }
  }

  deleteBankDetails(card: any) {
    this.cards = this.cards.filter(c => c.id !== card.id);
    localStorage.setItem('paymentMethod', JSON.stringify(this.cards));
    this.messageService.add({ severity: 'success', summary: 'Delete', detail: 'Bank Detail Deleted successfully' });
  }

  cancelEdit() {
     this.resetForm()
    this.isNewCardPayment = false;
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

  resetForm(){
    this.addBank.reset()
    this.selectedCard = ''
    this.addBank.markAsPristine();
    this.addBank.markAsUntouched()
  }
}
