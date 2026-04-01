import { Component, OnInit, VERSION } from '@angular/core';
import { DataService } from './data.service';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  name = 'Angular ' + VERSION.major;

  carsinfoArray;
  carTypes: any[] = [];
  carmodels = [];
  showcarmodels = false;
  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.carTypes = this.dataService.getCarsInfo();
  }

  getModelsList(carinfo) {
    this.carmodels = carinfo.models;
  }
}
