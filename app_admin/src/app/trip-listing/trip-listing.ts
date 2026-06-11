import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  private tripDataService = inject(TripDataService);
  private cdr = inject(ChangeDetectorRef);
  trips: Trip[] = [];
  message: string = 'Loading...';

  ngOnInit(): void {
    this.tripDataService.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value || [];
        this.message = this.trips.length > 0
          ? `There are ${this.trips.length} trips available.`
          : 'No trips available.';
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Error fetching trips:', error);
        this.message = 'Error loading trips from API.';
        this.cdr.detectChanges();
      }
    });
  }
}
