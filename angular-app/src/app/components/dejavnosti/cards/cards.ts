import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Activity, ActivityService } from '../../../services/activity.service';

@Component({
  selector: 'app-cards',
  imports: [FormsModule, RouterLink],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards implements OnInit {
  private readonly activityService = inject(ActivityService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  protected activities: Activity[] = [];
  protected loading = true;
  protected error = '';
  protected search = '';
  protected category = '';
  protected maxPrice = 60;
  protected availability = '';
  protected sort = 'title-asc';

  ngOnInit(): void {
    this.activityService.getActivities().subscribe({
      next: (activities) => {
        this.activities = activities;
        this.loading = false;
        this.changeDetector.detectChanges();
      },
      error: () => {
        this.error = 'Dejavnosti trenutno ni mogoče naložiti. Preverite Node API.';
        this.loading = false;
        this.changeDetector.detectChanges();
      },
    });
  }

  protected get filteredActivities(): Activity[] {
    const found = this.activities.filter((activity) => {
      const matchesSearch = activity.title.toLowerCase().includes(this.search.toLowerCase().trim());
      const matchesCategory = this.category === '' || activity.category === this.category;
      const matchesPrice = activity.price <= this.maxPrice;
      const matchesAvailability =
        this.availability === '' ||
        (this.availability === 'available' && activity.available) ||
        (this.availability === 'unavailable' && !activity.available);
      return matchesSearch && matchesCategory && matchesPrice && matchesAvailability;
    });

    return [...found].sort((a, b) => {
      if (this.sort === 'title-desc') return b.title.localeCompare(a.title, 'sl');
      if (this.sort === 'price-asc') return a.price - b.price;
      if (this.sort === 'price-desc') return b.price - a.price;
      return a.title.localeCompare(b.title, 'sl');
    });
  }

  protected resetFilters(): void {
    this.search = '';
    this.category = '';
    this.maxPrice = 60;
    this.availability = '';
    this.sort = 'title-asc';
  }
}