import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { StreakService } from '../../services/streak.service';
import { StreakWithDays } from '../../models/streak.interface';
import { StreakCardComponent } from '../streak-card/streak-card.component';
import { AddStreakModalComponent } from '../add-streak-modal/add-streak-modal.component';

@Component({
  selector: 'app-streaks-dashboard',
  templateUrl: './streaks-dashboard.component.html',
  styleUrls: ['./streaks-dashboard.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, StreakCardComponent, AddStreakModalComponent]
})
export class StreaksDashboardComponent implements OnInit {
  streaks: StreakWithDays[] = [];
  showAddModal = false;
  totalDays = 0;

  constructor(public streakService: StreakService) {}

  ngOnInit(): void {
    this.loadStreaks();
  }

  loadStreaks(): void {
    this.streaks = this.streakService.getStreaks();
    this.totalDays = this.streakService.getTotalDays();
  }

  onAddStreak(): void {
    this.showAddModal = true;
  }

  onStreakAdded(): void {
    setTimeout(() => {
      this.loadStreaks();
      this.showAddModal = false;
    }, 300);
  }

  onCloseModal(): void {
    this.showAddModal = false;
  }

  onStreakDeleted(): void {
    this.loadStreaks();
  }

  onStreakReset(): void {
    this.loadStreaks();
  }
}
