import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { INominatimResponse } from '../models/interfaces/nominatim-response.interface';

@Injectable({
  providedIn: 'root'
})
export class NominatimService {
  private readonly API_URL = 'https://nominatim.openstreetmap.org/search';

  constructor(private http: HttpClient) {}

  search(query: string, limit: number = 10): Observable<INominatimResponse[]> {
    const params = new HttpParams()
      .set('q', query)
      .set('format', 'json')
      .set('addressdetails', '1')
      .set('limit', limit.toString())
      .set('accept-language', 'pt-BR');

    return this.http.get<INominatimResponse[]>(this.API_URL, { params });
  }

  searchByCoordinates(lat: number, lon: number): Observable<INominatimResponse[]> {
    const params = new HttpParams()
      .set('lat', lat.toString())
      .set('lon', lon.toString())
      .set('format', 'json')
      .set('addressdetails', '1')
      .set('accept-language', 'pt-BR');

    return this.http.get<INominatimResponse[]>(
      'https://nominatim.openstreetmap.org/reverse',
      { params }
    );
  }
}