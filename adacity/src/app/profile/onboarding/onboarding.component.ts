import { Component, inject } from '@angular/core';
import { OnboardingService } from '@services/onboarding.service';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.component.html',
  styleUrl: './onboarding.component.scss',
})
export class OnboardingComponent {
  onboardingService = inject(OnboardingService);
}
