import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reporting-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reporting-demo-section.html',
  styleUrls: ['./reporting-demo-section.scss']
})
export class ReportingDemoSectionComponent implements OnInit, OnDestroy {
  currentStep = 1;
  private autoCycleInterval: any;

  steps = [
    { id: 1, title: 'Enable Location', desc: 'Auto-detect the issue site', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' },
    { id: 2, title: 'Capture Image', desc: 'Snap or upload the evidence', icon: 'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z' },
    { id: 3, title: 'Submit Report', desc: 'AI verifies & routes instantly', icon: 'M5 13l4 4L19 7' }
  ];

  ngOnInit() {
    this.startAutoCycle();
  }

  ngOnDestroy() {
    this.stopAutoCycle();
  }

  private startAutoCycle() {
    this.autoCycleInterval = setInterval(() => {
      this.nextStep();
    }, 4000); // 4 seconds for comfortable viewing
  }

  private stopAutoCycle() {
    if (this.autoCycleInterval) {
      clearInterval(this.autoCycleInterval);
    }
  }

  nextStep() {
    this.currentStep = this.currentStep === 3 ? 1 : this.currentStep + 1;
  }

  setStep(id: number) {
    this.currentStep = id;
    this.stopAutoCycle();
    this.startAutoCycle(); // Reset timer on manual click
  }
}
