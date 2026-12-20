import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Activity, ActivityService } from '../../../services/activity.service';

@Component({
  selector: 'app-activity-details',
  imports: [RouterLink],
  templateUrl: './activity-details.html',
  styleUrl: './activity-details.css',
})
export class ActivityDetails implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly activityService = inject(ActivityService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  protected activity: Activity | null = null;
  protected loading = true;
  protected error = '';
  private routeSubscription?: Subscription;

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.loadActivity(id);
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }

  private loadActivity(id: string | null): void {
    this.activity = null;
    this.error = '';
    this.loading = true;

    if (!id) {
      this.error = 'ID dejavnosti ni bil podan.';
      this.loading = false;
      return;
    }

    this.activityService.getActivity(id).subscribe({
      next: (activity) => {
        this.activity = activity;
        this.loading = false;
        this.changeDetector.detectChanges();
      },
      error: (requestError) => {
        this.error = requestError.status === 404
          ? 'Dejavnost s tem ID-jem ne obstaja.'
          : 'Dejavnosti ni bilo mogoče naložiti. Preverite, ali Node API teče.';
        this.loading = false;
        this.changeDetector.detectChanges();
      },
    });
  }
}
