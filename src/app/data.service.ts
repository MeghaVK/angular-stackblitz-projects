import { Injectable } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

@Injectable()
export class DataService {
  private carsInfo = {
    car_types: [
      {
        type: 'Sedan',
        description: 'Four-door passenger car with a separate trunk.',
        models: [
          { make: 'Toyota', model: 'Camry' },
          { make: 'Honda', model: 'Accord' },
          { make: 'BMW', model: '3 Series' },
        ],
      },
      {
        type: 'SUV',
        description: 'Sport Utility Vehicle with high ground clearance.',
        models: [
          { make: 'Toyota', model: 'RAV4' },
          { make: 'Ford', model: 'Explorer' },
          { make: 'Jeep', model: 'Grand Cherokee' },
        ],
      },
      {
        type: 'Truck',
        description: 'Pickup truck with an open cargo bed.',
        models: [
          { make: 'Ford', model: 'F-150' },
          { make: 'Chevrolet', model: 'Silverado' },
          { make: 'RAM', model: '1500' },
        ],
      },
      {
        type: 'Electric',
        description: 'Battery electric vehicles.',
        models: [
          { make: 'Tesla', model: 'Model S' },
          { make: 'Hyundai', model: 'IONIQ 5' },
          { make: 'Ford', model: 'Mustang Mach-E' },
        ],
      },
      {
        type: 'Coupe',
        description: 'Two-door passenger car with a closed roof.',
        models: [
          { make: 'Ford', model: 'Mustang' },
          { make: 'Porsche', model: '911' },
          { make: 'Chevrolet', model: 'Camaro' },
        ],
      },
    ],
  };

  constructor(private http: HttpClientModule) {}

  getCarsInfo() {
    return this.carsInfo.car_types;
  }
}
