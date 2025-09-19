
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Reserva } from '../models';

@Injectable({ providedIn: 'root' })
export class ReservasService {
  private base = `${environment.apiUrl}/Reservas`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<Reserva[]> { return this.http.get<Reserva[]>(this.base); }
  create(r: Reserva): Observable<Reserva> { return this.http.post<Reserva>(this.base, r); }
  update(r: Reserva): Observable<void> { return this.http.put<void>(`${this.base}/${r.reservaId}`, r); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/${id}`); }
}
