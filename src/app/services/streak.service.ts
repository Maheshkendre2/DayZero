import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { v4 as uuidv4 } from 'uuid';
import { Streak, StreakWithDays } from '../models/streak.interface';

const STORAGE_KEY = 'dayzeor_streaks';

@Injectable({
  providedIn: 'root'
})
export class StreakService {
  // Signal to store reactive streak data
  streaks = signal<StreakWithDays[]>([]);

  constructor() {
    this.initializeStreaks();
  }

  /**
   * Initialize streaks from device storage on app launch
   */
  private async initializeStreaks(): Promise<void> {
    try {
      const result = await Preferences.get({ key: STORAGE_KEY });
      if (result.value) {
        const loadedStreaks: Streak[] = JSON.parse(result.value);
        const streaksWithDays = this.calculateDaysForStreaks(loadedStreaks);
        this.streaks.set(streaksWithDays);
      }
    } catch (error) {
      console.error('Error initializing streaks:', error);
    }
  }

  /**
   * Publicly reload streaks from device storage
   */
  async loadStreaksFromStorage(): Promise<void> {
    await this.initializeStreaks();
  }

  /**
   * Calculate days elapsed for streak based on formula:
   * Days = floor((CurrentDate - StartDate) / 86400000)
   */
  private calculateDaysElapsed(startDateString: string): number {
    const startDate = new Date(startDateString).getTime();
    const currentDate = new Date().getTime();
    return Math.floor((currentDate - startDate) / 86400000);
  }

  /**
   * Determine milestone badge based on days count
   */
  private getMilestone(days: number): 'bronze' | 'silver' | 'gold' | 'platinum' | undefined {
    if (days >= 365) return 'platinum';
    if (days >= 100) return 'gold';
    if (days >= 30) return 'silver';
    if (days >= 7) return 'bronze';
    return undefined;
  }

  /**
   * Enrich streaks with calculated days and milestones
   */
  private calculateDaysForStreaks(streaks: Streak[]): StreakWithDays[] {
    return streaks.map((streak) => {
      const daysCount = this.calculateDaysElapsed(streak.startDate);
      return {
        ...streak,
        daysCount,
        milestone: this.getMilestone(daysCount)
      };
    });
  }

  /**
   * Create a new streak
   */
  async createStreak(title: string, category: Streak['category'], color: string, icon?: string): Promise<void> {
    const newStreak: Streak = {
      id: uuidv4(),
      title,
      category,
      color,
      icon,
      startDate: new Date().toISOString()
    };

    const currentStreaks = this.streaks();
    const updatedStreaks = [...currentStreaks, { ...newStreak, daysCount: 0, milestone: undefined }];
    
    this.streaks.set(updatedStreaks);
    await this.persistStreaks(updatedStreaks);
  }

  /**
   * Get all streaks with calculated days
   */
  getStreaks(): StreakWithDays[] {
    // Recalculate days on each call to ensure accuracy
    const updatedStreaks = this.calculateDaysForStreaks(this.streaks());
    this.streaks.set(updatedStreaks);
    return updatedStreaks;
  }

  /**
   * Get a single streak by ID
   */
  getStreakById(id: string): StreakWithDays | undefined {
    return this.getStreaks().find((s) => s.id === id);
  }

  /**
   * Update a streak's details (title, category, color, icon)
   */
  async updateStreak(id: string, updates: Partial<Omit<Streak, 'id' | 'startDate'>>): Promise<void> {
    const currentStreaks = this.streaks();
    const updatedStreaks = currentStreaks.map((s) =>
      s.id === id ? { ...s, ...updates } : s
    );

    this.streaks.set(updatedStreaks);
    // Convert back to Streak format for storage
    const streaksForStorage = updatedStreaks.map(({ daysCount, milestone, ...rest }) => rest);
    await this.persistStreaks(streaksForStorage);
  }

  /**
   * Reset a streak (I Slipped Up button)
   * Updates startDate to now and resets counter to 0
   */
  async resetStreak(id: string): Promise<void> {
    const currentStreaks = this.streaks();
    const updatedStreaks = currentStreaks.map((s) =>
      s.id === id
        ? {
            ...s,
            startDate: new Date().toISOString(),
            daysCount: 0,
            milestone: undefined
          }
        : s
    );

    this.streaks.set(updatedStreaks);
    // Convert back to Streak format for storage
    const streaksForStorage = updatedStreaks.map(({ daysCount, milestone, ...rest }) => rest);
    await this.persistStreaks(streaksForStorage);
  }

  /**
   * Delete a streak
   */
  async deleteStreak(id: string): Promise<void> {
    const currentStreaks = this.streaks();
    const updatedStreaks = currentStreaks.filter((s) => s.id !== id);

    this.streaks.set(updatedStreaks);
    // Convert back to Streak format for storage
    const streaksForStorage = updatedStreaks.map(({ daysCount, milestone, ...rest }) => rest);
    await this.persistStreaks(streaksForStorage);
  }

  /**
   * Delete all streaks (clear all data)
   */
  async clearAllStreaks(): Promise<void> {
    this.streaks.set([]);
    await Preferences.remove({ key: STORAGE_KEY });
  }

  /**
   * Persist streaks to device storage
   */
  private async persistStreaks(streaks: (StreakWithDays | Streak)[]): Promise<void> {
    try {
      // Filter out calculated fields for storage
      const streaksForStorage = streaks.map((streak) => {
        const { daysCount, milestone, ...rest } = streak as StreakWithDays;
        return rest;
      });
      await Preferences.set({
        key: STORAGE_KEY,
        value: JSON.stringify(streaksForStorage)
      });
    } catch (error) {
      console.error('Error persisting streaks:', error);
      throw error;
    }
  }

  /**
   * Get streak count by category
   */
  getStreaksByCategory(category: Streak['category']): StreakWithDays[] {
    return this.getStreaks().filter((s) => s.category === category);
  }

  /**
   * Get total combined days across all streaks
   */
  getTotalDays(): number {
    return this.getStreaks().reduce((sum, s) => sum + s.daysCount, 0);
  }
}
