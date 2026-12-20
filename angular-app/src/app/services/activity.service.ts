import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  image: string;
  available: boolean;
  distanceKm?: number;
  meetingPoint: string;
  duration?: string;
  serviceType?: string;
  participants?: number;
  host?: string;
}

@Injectable({ providedIn: 'root' })
export class ActivityService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3001/activities';

  getActivities(): Observable<Activity[]> {
    return this.http.get<Activity[]>(this.apiUrl);
  }

  getActivity(id: string): Observable<Activity> {
    return this.http.get<Activity>(`${this.apiUrl}/${id}`);
  }
}
