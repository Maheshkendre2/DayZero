import { Component } from '@angular/core';
import { StreaksDashboardComponent } from '../components/streaks-dashboard/streaks-dashboard.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [StreaksDashboardComponent]
})
export class HomePage {
  constructor() {}
}
