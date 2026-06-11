import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private tripService = inject(TripDataService);

  editForm!: FormGroup;
  submitted = false;
  message = '';
  tripCode = '';

  ngOnInit(): void {
    this.editForm = this.formBuilder.group({
      _id: [],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripCode = this.route.snapshot.queryParamMap.get('tripCode') || '';
    if (this.tripCode) {
      this.tripService.getTrip(this.tripCode).subscribe({
        next: (data: any) => {
          const trip = Array.isArray(data) ? data[0] : data;
          if (trip && trip.start) {
            trip.start = new Date(trip.start).toISOString().substring(0, 10);
          }
          this.editForm.patchValue(trip);
        },
        error: (err) => {
          this.message = 'Error loading trip.';
          console.error(err);
        }
      });
    }
  }

  onSubmit() {
    this.submitted = true;
    if (this.editForm.valid) {
      this.tripService.updateTrip(this.editForm.value).subscribe({
        next: () => this.router.navigate(['']),
        error: (err) => {
          this.message = 'Error updating trip.';
          console.error(err);
        }
      });
    }
  }

  get f() { return this.editForm.controls; }
}
