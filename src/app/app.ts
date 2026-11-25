import { Component, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {

  // COMMUTE HISTORY
  history = signal<any[]>([]);

  // TRIP INPUTS
  origin = signal('');
  destination = signal('');
  transport = signal('');
  passenger = signal('Regular');

  // FARE RESULTS
  fare = signal<number | null>(null);
  roundTripFare = signal<number | null>(null);
  weeklyFare = signal<number | null>(null);
  monthlyFare = signal<number | null>(null);

  // ERROR MESSAGE
  errorMessage = signal('');

  // LOAD SAVED HISTORY
  ngOnInit(): void {
    try {
      const savedHistory = localStorage.getItem(
        'pinoy-commute-history'
      );

      if (savedHistory) {
        this.history.set(JSON.parse(savedHistory));
      }
    } catch (error) {
      console.error('Failed to load commute history:', error);
      this.history.set([]);
    }
  }

  // CALCULATE FARE
  calculateFare(): void {

    this.errorMessage.set('');

    this.fare.set(null);
    this.roundTripFare.set(null);
    this.weeklyFare.set(null);
    this.monthlyFare.set(null);

    // VALIDATION
    if (
      !this.origin().trim() ||
      !this.destination().trim() ||
      !this.transport()
    ) {
      this.errorMessage.set(
        'Please complete all trip details.'
      );
      return;
    }

    // CHECK ORIGIN AND DESTINATION
    if (
      this.origin().trim().toLowerCase() ===
      this.destination().trim().toLowerCase()
    ) {
      this.errorMessage.set(
        'Origin and destination must be different.'
      );
      return;
    }

    // DEMONSTRATION FARES
    const sampleFares: Record<string, number> = {
      'MRT-3': 20,
      'LRT-1': 20,
      'LRT-2': 20,
      'EDSA Carousel': 15,
      'City Bus': 15,
      'BGC Bus': 15,
      'P2P Bus': 50,
    };

    const baseFare = sampleFares[this.transport()];

    if (baseFare === undefined) {
      this.errorMessage.set(
        'Invalid transportation selected.'
      );
      return;
    }

    // DEMONSTRATION DISCOUNT
    let discount = 0;

    if (
      ['Student', 'Senior Citizen', 'PWD'].includes(
        this.passenger()
      )
    ) {
      discount = 0.20;
    }

    // FARE COMPUTATION
    const finalFare = baseFare * (1 - discount);

    const roundTrip = finalFare * 2;
    const weekly = roundTrip * 5;
    const monthly = roundTrip * 22;

    // UPDATE FARE RESULTS
    this.fare.set(finalFare);
    this.roundTripFare.set(roundTrip);
    this.weeklyFare.set(weekly);
    this.monthlyFare.set(monthly);

    // SAVE TRIP TO HISTORY
    this.saveHistory();
  }

  // SAVE HISTORY
  saveHistory(): void {

    const newTrip = {
      id: Date.now(),
      origin: this.origin().trim(),
      destination: this.destination().trim(),
      transport: this.transport(),
      passenger: this.passenger(),
      fare: this.fare(),
      date: new Date().toLocaleString(),
    };

    const updatedHistory = [
      newTrip,
      ...this.history(),
    ];

    this.history.set(updatedHistory);

    this.updateLocalStorage(updatedHistory);
  }

  // DELETE ONE TRIP
  deleteHistory(id: number): void {

    const updatedHistory = this.history().filter(
      trip => trip.id !== id
    );

    this.history.set(updatedHistory);

    this.updateLocalStorage(updatedHistory);
  }

  // CLEAR ALL HISTORY
  clearHistory(): void {

    this.history.set([]);

    localStorage.removeItem(
      'pinoy-commute-history'
    );
  }

  // UPDATE LOCAL STORAGE
  updateLocalStorage(history: any[]): void {

    localStorage.setItem(
      'pinoy-commute-history',
      JSON.stringify(history)
    );
  }

}