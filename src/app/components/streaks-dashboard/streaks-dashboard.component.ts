import { Component, OnInit, signal, computed } from '@angular/core';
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
  showAddModal = signal(false);
  
  streaks = computed(() => this.streakService.streaks());
  totalDays = computed(() => this.streakService.getTotalDays());

  constructor(public streakService: StreakService) {}

  ngOnInit(): void {
    this.loadStreaks();
  }

  async loadStreaks(): Promise<void> {
    await this.streakService.loadStreaksFromStorage();
  }

  onAddStreak(): void {
    this.showAddModal.set(true);
  }

  onStreakAdded(): void {
    setTimeout(() => {
      this.loadStreaks();
      this.showAddModal.set(false);
    }, 300);
  }

  onCloseModal(): void {
    this.showAddModal.set(false);
  }

  onStreakDeleted(): void {
    this.loadStreaks();
  }

  onStreakReset(): void {
    this.loadStreaks();
  }
}

