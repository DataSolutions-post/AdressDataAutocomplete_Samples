import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AdaService } from './ada.service';
import { Address } from './interfaces';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.css']
})

/**
 * App component
 */
export class AppComponent {

  selectedMethod = 0; // 0 = Hierarchical, 1 = Inline, 2 = Validation

  // Hierarchical
  postCode = null;
  city = '';
  street = '';
  houseNumber = '';
  streets: Address[] = [];
  houses: Address[] = [];
  postResults: Address[] = [];
  cityResults: Address[] = [];
  finalAddress?: Address;
  filterId?: number;

  // Inline
  inlineQuery = '';
  inlineResults: Address[] = [];

  // Validate
  validateForm = {
    postCode: '',
    cityName: '',
    streetName: '',
    houseNumber: ''
  };
  validated?: any;

  constructor(private ada: AdaService, private cdr: ChangeDetectorRef) { }

  searchPostCodes() {
    this.ada.postCode(this.postCode ?? 0).subscribe(r => {
      this.postResults = r.addresses || [];
      this.cdr.detectChanges();
    });
  }

  selectPostCode(r: any) {
    this.postCode = r.postCode;
    this.city = r.cityName;
    this.filterId = r.filterId;
    this.postResults = [];
  }

  searchCities() {
    this.ada.city(this.postCode ?? 0, this.city).subscribe(r => {
      this.cityResults = r.addresses || [];
      this.cdr.detectChanges();
    });
  }

  selectCity(r: any) {
    this.filterId = r.filterId;
    this.postCode = r.postCode;
    this.city = r.cityName;
    this.cityResults = [];
  }

  searchStreets(value: string) {
    if (!this.filterId) return;
    this.ada.street(value, this.filterId).subscribe(r => {
      this.streets = r.addresses || [];
      this.cdr.detectChanges();
    });
  }

  selectStreet(r: any) {
    this.filterId = r.filterId;
    this.street = r.streetName;
    this.streets = [];
  }

  searchHouseNumbers(value: string) {
    if (!this.filterId) return;
    this.ada.houseNumber(value, this.filterId).subscribe(r => {
      this.houses = r.addresses || [];
      this.cdr.detectChanges();
    });
  }

  selectHouseNumber(r: any) {
    this.houseNumber = r.houseNumber;
    this.selectAddress(r);
    this.houses = [];
  }

  selectAddress(r: any) {
    this.finalAddress = r;
    this.inlineResults = [];
  }

  searchInline() {
    if (this.inlineQuery.length < 3) return;

    this.finalAddress = undefined;
    this.ada.inline(this.inlineQuery).subscribe(r => {
      this.inlineResults = r.addresses || [];
      this.cdr.detectChanges();
    });
  }

  validate() {
    this.ada.validate(this.validateForm).subscribe(r => {
      this.validated = r.addresses?.[0];
      this.cdr.detectChanges();
    });
  }
}
