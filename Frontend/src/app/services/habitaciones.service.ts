
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Habitacion } from '../models';

@Injectable({ providedIn: 'root' })
export class HabitacionesService {
  private base = `${environment.apiUrl}/Habitaciones`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<Habitacion[]> { return this.http.get<Habitacion[]>(this.base); }
  create(h: Habitacion): Observable<Habitacion> { return this.http.post<Habitacion>(this.base, h); }
  update(h: Habitacion): Observable<void> { return this.http.put<void>(`${this.base}/${h.habitacionId}`, h); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/${id}`); }
  disponibles(desde: string, hasta: string): Observable<Habitacion[]> {
    const url = `${this.base}/disponibles?desde=${encodeURIComponent(desde)}&hasta=${encodeURIComponent(hasta)}`;
    return this.http.get<Habitacion[]>(url);
  }
}
