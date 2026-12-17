import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Activity, ActivityService } from '../../../services/activity.service';

@Component({
  selector: 'app-activity-details',
  imports: [RouterLink],
  templateUrl: './activity-details.html',
  styleUrl: './activity-details.css',
})
export class ActivityDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly activityService = inject(ActivityService);
  protected activity: Activity | null = null;
  protected loading = true;
  protected error = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'ID dejavnosti ni bil podan.';
      this.loading = false;
      return;
    }

    this.activityService.getActivity(id).subscribe({
      next: (activity) => {
        this.activity = activity;
        this.loading = false;
      },
      error: () => {
        this.error = 'Zahtevana dejavnost ne obstaja ali podatkov ni mogoče naložiti.';
        this.loading = false;
      },
    });
  }
}
