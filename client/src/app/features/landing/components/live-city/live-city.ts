import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapViewComponent } from '../../../../shared/components/map-view/map-view.component';

@Component({
  selector: 'app-live-city',
  standalone: true,
  imports: [CommonModule, MapViewComponent],
  templateUrl: './live-city.html',
  styleUrl: './live-city.scss'
})
export class LiveCityComponent {
  categories = ['All', 'Infrastructure', 'Lighting', 'Waste', 'Safety'];
  statuses = ['All', 'Open', 'In Progress', 'Resolved'];
  
  selectedCategory = 'All';
  selectedStatus = 'All';

  setCategory(cat: string) {
    this.selectedCategory = cat;
  }

  setStatus(stat: string) {
    this.selectedStatus = stat;
  }
}
