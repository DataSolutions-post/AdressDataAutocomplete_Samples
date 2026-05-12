import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class AdaService {
  private base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  postCode(postCode: number) {
    return this.http.get<any>(`${this.base}/api/postcode`, {
      params: { postCode }
    });
  }

  city(postCode: number, city: string) {
    return this.http.get<any>(`${this.base}/api/city`, {
      params: { postCode, city }
    });
  }

  street(streetName: string, filterId: number) {
    return this.http.get<any>(`${this.base}/api/street`, {
      params: { streetName, filterId }
    });
  }

  houseNumber(houseNumber: string, filterId: number) {
    return this.http.get<any>(`${this.base}/api/housenumber`, {
      params: { houseNumber, filterId }
    });
  }

  inline(query: string) {
    return this.http.get<any>(`${this.base}/api/inline`, {
      params: { query }
    });
  }

  validate(address: any) {
    return this.http.post<any>(`${this.base}/api/validate`, address);
  }
}
