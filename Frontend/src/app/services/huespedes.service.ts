
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Huesped } from '../models';

@Injectable({ providedIn: 'root' })
export class HuespedesService {
  private base = `${environment.apiUrl}/Huespedes`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<Huesped[]> { return this.http.get<Huesped[]>(this.base); }
  create(g: Huesped): Observable<Huesped> { return this.http.post<Huesped>(this.base, g); }
  update(g: Huesped): Observable<void> { return this.http.put<void>(`${this.base}/${g.huespedId}`, g); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/${id}`); }
}
