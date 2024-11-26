import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  constructor(private location: Location) {    
    this.barChartData = {
    labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
    datasets: [
      {
        label: 'Ads',
        backgroundColor: '#4285F4',
        borderColor: '#357ABD',
        data: [50, 100, 75, 120, 200, 150, 100, 180, 200, 250, 300, 400],
      },
    ],
  };

  this.barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
      },
    },
  }; }
  activeIndex: number = 1;
  isComingSoon: boolean = false;
  guideKeys:any =[{icon:'pi pi-eye', label:'View'},{icon:'pi pi-window-maximize', label:'Extend Order'},{icon:'pi pi-sync', label:'Rerun Order'}];
  goBack(): void {
    this.location.back();
  }

  backFromComingSoon(){
    this.isComingSoon = false;
  }

  barChartData: any;
  barChartOptions: any;

 
}
