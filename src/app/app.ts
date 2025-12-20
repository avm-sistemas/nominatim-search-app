import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NominatimService } from './services/nominatim';
import { HttpClient } from '@angular/common/http';
import { INominatimResponse } from './models/interfaces/nominatim-response.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [NominatimService],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  query: string = '';
  results: INominatimResponse[] = [];
  selectedPlace: INominatimResponse | null = null;
  loading: boolean = false;
  error: string = '';

  constructor(private nominatimService: NominatimService, private readonly http: HttpClient) {}

  searchLocation(): void {
    if (!this.query.trim()) return;

    this.loading = true;
    this.error = '';
    this.results = [];
    this.selectedPlace = null;

    this.nominatimService.search(this.query).subscribe({
      next: (data) => {
        this.results = data;
        this.loading = false;
        if (data.length === 0) {
          this.error = 'Nenhum resultado encontrado';
        }
      },
      error: (err) => {
        this.error = 'Erro ao buscar: ' + err.message;
        this.loading = false;
      }
    });
  }

  selectPlace(place: INominatimResponse): void {
    this.selectedPlace = place;
  }

  closeDetails(): void {
    this.selectedPlace = null;
  }

  openInOSM(lat: string, lon: string): void {
    window.open(
      `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}&zoom=15`,
      '_blank'
    );
  }

  getIcon(type: string): string {
    switch (type) {
      case 'house':
      case 'residential':
        return '🏠';
      case 'building':
      case 'commercial':
        return '🏢';
      case 'city':
      case 'town':
        return '🏙️';
      default:
        return '📍';
    }
  }

  formatAddress(address: any): string {
    if (!address) return '';
    const parts: string[] = [];
    if (address.road) parts.push(address.road);
    if (address.house_number) parts.push(address.house_number);
    if (address.suburb) parts.push(address.suburb);
    if (address.city || address.town || address.village) {
      parts.push(address.city || address.town || address.village);
    }
    if (address.state) parts.push(address.state);
    if (address.country) parts.push(address.country);
    return parts.join(', ');
  }

  getAddressEntries(address: any): [string, string][] {
    if (!address) return [];
    return Object.entries(address);
  }
}
