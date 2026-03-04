import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, Input } from '@angular/core';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-investment-results',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css'
})
export class InvestmentResultsComponent {
  // @Input() results?: {
  //     year: number,
  //     interest: number,
  //     valueEndOfYear: number,
  //     annualInvestment: number,
  //     totalInterest: number,
  //     totalAmountInvested: number,
  // }[];

  //   results = input<{
  //     year: number;
  //     interest: number;
  //     valueEndOfYear: number;
  //     annualInvestment: number;
  //     totalInterest: number;
  //     totalAmountInvested: number;
  // }[] | undefined>();
  private investmentService = inject(InvestmentService);

  // get results(){
  //   return this.investmentService.resultsData;
  // }
  results = computed(() => this.investmentService.resultsData());  //used computed to create a reactive connection to the service's signal, so that the component will automatically update when the resultsData signal changes in the service.
  // or use readonly property without computed, but then we need to manually subscribe to the signal in the service and update the property whenever the signal changes, which is less efficient and more error-prone than using computed.
}
