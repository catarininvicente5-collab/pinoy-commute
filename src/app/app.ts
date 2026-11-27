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

  // MRT-3 STATIONS
  mrtStations = [
    'North Avenue',
    'Quezon Avenue',
    'GMA Kamuning',
    'Araneta Center-Cubao',
    'Santolan-Annapolis',
    'Ortigas',
    'Shaw Boulevard',
    'Boni',
    'Guadalupe',
    'Buendia',
    'Ayala',
    'Magallanes',
    'Taft Avenue'
  ];

  // LRT-1 STATIONS
  lrt1Stations = [
    'Fernando Poe Jr.',
    'Balintawak',
    'Monumento',
    '5th Avenue',
    'R. Papa',
    'Abad Santos',
    'Blumentritt',
    'Tayuman',
    'Bambang',
    'Doroteo Jose',
    'Carriedo',
    'Central Terminal',
    'United Nations',
    'Pedro Gil',
    'Quirino',
    'Vito Cruz',
    'Gil Puyat',
    'Libertad',
    'EDSA',
    'Baclaran',
    'Redemptorist-Aseana',
    'MIA Road',
    'PITX',
    'Ninoy Aquino Avenue',
    'Dr. Santos'
  ];

  // LRT-1 BEEP FARE MATRIX
  // Rows = Starting station
  // Columns = Destination station
  lrt1FareMatrix: number[][] = [
    [0,19,22,24,25,26,28,29,30,30,31,33,34,35,37,38,39,40,42,43,45,46,48,50,52],
    [19,0,20,21,23,24,25,26,27,28,29,30,32,33,34,35,37,38,39,40,42,43,45,47,49],
    [22,20,0,18,19,20,22,23,23,24,25,27,28,29,31,32,33,34,36,37,39,40,42,44,46],
    [24,21,18,0,18,19,20,21,22,23,24,25,27,28,29,30,32,33,34,35,37,38,40,42,45],
    [25,23,19,18,0,17,19,20,20,21,22,23,25,26,28,29,30,31,33,34,36,37,39,41,43],
    [26,24,20,19,17,0,18,19,20,20,21,23,24,25,27,28,29,30,32,33,35,36,38,40,42],
    [28,25,22,20,19,18,0,17,18,19,20,21,23,24,25,26,28,29,31,31,34,35,37,38,41],
    [29,26,23,21,20,19,17,0,17,18,19,20,22,23,24,25,27,28,30,30,33,34,36,37,40],
    [30,27,23,22,20,20,18,17,0,17,18,19,21,22,23,25,26,27,29,30,32,33,35,36,39],
    [30,28,24,23,21,20,19,18,17,0,17,18,20,21,22,24,25,26,28,29,31,32,34,36,38],
    [31,29,25,24,22,21,20,19,18,17,0,17,19,20,21,23,24,25,27,28,30,31,33,35,37],
    [33,30,27,25,23,23,21,20,19,18,17,0,18,19,20,22,23,24,26,27,29,30,32,33,36],
    [34,32,28,27,25,24,23,22,21,20,19,18,0,17,19,20,21,22,24,25,27,28,30,32,34],
    [35,33,29,28,26,25,24,23,22,21,20,19,17,0,17,19,20,21,23,24,26,27,29,31,33],
    [37,34,31,29,28,27,25,24,23,22,21,20,19,17,0,17,19,20,22,22,25,26,28,29,32],
    [38,35,32,30,29,28,26,25,25,24,23,22,20,19,17,0,18,19,20,21,23,25,27,28,31],
    [39,37,33,32,30,29,28,27,26,25,24,23,21,20,19,18,0,17,19,20,22,23,25,27,29],
    [40,38,34,33,31,30,29,28,27,26,25,24,22,21,20,19,17,0,18,19,21,22,24,26,28],
    [42,39,36,34,33,32,31,30,29,28,27,26,24,23,22,20,19,18,0,17,19,20,22,24,27],
    [43,40,37,35,34,33,31,30,30,29,28,27,25,24,22,21,20,19,17,0,18,20,22,23,26],
    [45,42,39,37,36,35,34,33,32,31,30,29,27,26,25,23,22,21,19,18,0,17,19,21,23],
    [46,43,40,38,37,36,35,34,33,32,31,30,28,27,26,25,23,22,20,20,17,0,18,20,22],
    [48,45,42,40,39,38,37,36,35,34,33,32,30,29,28,27,25,24,22,22,19,18,0,18,20],
    [50,47,44,42,41,40,38,37,36,36,35,33,32,31,29,28,27,26,24,23,21,20,18,0,19],
    [52,49,46,45,43,42,41,40,39,38,37,36,34,33,32,31,29,28,27,26,23,22,20,19,0]
  ];

  // LRT-2 STATIONS
  lrt2Stations = [
    'Recto',
    'Legarda',
    'Pureza',
    'V. Mapa',
    'J. Ruiz',
    'Gilmore',
    'Betty Go-Belmonte',
    'Araneta Center-Cubao',
    'Anonas',
    'Katipunan',
    'Santolan',
    'Marikina-Pasig',
    'Antipolo'
  ];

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

    const origin = this.origin().trim();
    const destination = this.destination().trim();
    const transport = this.transport();
    const passenger = this.passenger();

    if (!origin || !destination || !transport) {
      this.errorMessage.set('Please complete all trip details.');
      return;
    }

    if (origin.toLowerCase() === destination.toLowerCase()) {
      this.errorMessage.set(
        'Origin and destination must be different.'
      );
      return;
    }

    let baseFare: number | null = null;

    // LRT-1 FARE CALCULATION
    if (transport === 'LRT-1') {
      const start = this.lrt1Stations.indexOf(origin);
      const end = this.lrt1Stations.indexOf(destination);

      if (start === -1 || end === -1) {
        this.errorMessage.set('Please select valid LRT-1 stations.');
        return;
      }

      baseFare = this.lrt1FareMatrix[start][end];

      // 50% DISCOUNT
      if (['Student', 'Senior Citizen', 'PWD'].includes(passenger)) {
        baseFare = baseFare * 0.50;
      }
    }

    // MRT-3 FARE CALCULATION
    else if (transport === 'MRT-3') {
      const start = this.mrtStations.indexOf(origin);
      const end = this.mrtStations.indexOf(destination);

      if (start === -1 || end === -1) {
        this.errorMessage.set('Please select valid MRT-3 stations.');
        return;
      }

      const stationCount = Math.abs(end - start);

      if (stationCount <= 2) {
        baseFare = 6.50;
      } else if (stationCount <= 5) {
        baseFare = 8;
      } else if (stationCount <= 8) {
        baseFare = 10;
      } else if (stationCount <= 11) {
        baseFare = 12;
      } else {
        baseFare = 14;
      }
    }

    // LRT-2 FARE CALCULATION
    else if (transport === 'LRT-2') {
      const lrt2Fares: Record<string, number> = {
        'Legarda': 7.50,
        'Pureza': 9,
        'V. Mapa': 9,
        'J. Ruiz': 10,
        'Gilmore': 10,
        'Betty Go-Belmonte': 11,
        'Araneta Center-Cubao': 11.50,
        'Anonas': 12,
        'Katipunan': 13,
        'Santolan': 14,
        'Marikina-Pasig': 15.50,
        'Antipolo': 16.50
      };

      if (origin === 'Recto' && lrt2Fares[destination] !== undefined) {
        baseFare = lrt2Fares[destination];
      } else if (destination === 'Recto' && lrt2Fares[origin] !== undefined) {
        baseFare = lrt2Fares[origin];
      } else {
        this.errorMessage.set(
          'Fare data for this LRT-2 route is not available yet.'
        );
        return;
      }
    }

    // BUS FARES NOT YET IMPLEMENTED
    else {
      this.errorMessage.set(
        'This bus route needs a route-specific fare or distance before we can calculate its fare accurately.'
      );
      return;
    }

    if (baseFare === null) {
      this.errorMessage.set('Unable to calculate the fare for this route.');
      return;
    }

    const finalFare = Number(baseFare.toFixed(2));
    const roundTrip = finalFare * 2;
    const weekly = roundTrip * 5;
    const monthly = roundTrip * 22;

    this.fare.set(finalFare);
    this.roundTripFare.set(roundTrip);
    this.weeklyFare.set(weekly);
    this.monthlyFare.set(monthly);

    this.saveHistory();
  }

  // SAVE COMMUTE HISTORY
  saveHistory(): void {
    const newTrip = {
      id: Date.now(),
      origin: this.origin().trim(),
      destination: this.destination().trim(),
      transport: this.transport(),
      passenger: this.passenger(),
      fare: this.fare(),
      date: new Date().toLocaleString()
    };

    const updatedHistory = [
      newTrip,
      ...this.history()
    ];

    this.history.set(updatedHistory);
    this.updateLocalStorage(updatedHistory);
  }

  // DELETE ONE HISTORY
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
    localStorage.removeItem('pinoy-commute-history');
  }

  // UPDATE LOCAL STORAGE
  updateLocalStorage(history: any[]): void {
    localStorage.setItem(
      'pinoy-commute-history',
      JSON.stringify(history)
    );
  }
}