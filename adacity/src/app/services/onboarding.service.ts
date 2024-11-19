import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class OnboardingService {
  progress = signal(
    new Map<string, boolean>([
      ['catalog_item', false],
      ['personalized_order', false],
      ['easy_order', false],
      ['bulk_order', false],
      ['automation_rule', false],
    ])
  );

  percent = computed(() => {
    let total = 0;
    const m = this.progress();
    for (const value of m.values()) {
      if (value) {
        total++;
      }
    }
    return Math.round((total / m.size) * 100);
  });

  private completeProgress(key: string) {
    this.progress.update((m) => {
      m.set(key, true);
      // Have to create a new map, otherwise, the signal would not detect
      return new Map(m);
    });
  }
  completeCatalogItem() {
    this.completeProgress('catalog_item');
  }
  completePersonalizedOrder() {
    this.completeProgress('personalized_order');
  }
  completeSingleEasyOrder() {
    this.completeProgress('easy_order');
  }
  completeBulkOrder() {
    this.completeProgress('bulk_order');
  }
  completeAutomationRule() {
    this.completeProgress('automation_rule');
  }
}
