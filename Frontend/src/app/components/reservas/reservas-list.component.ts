
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ReservasService } from '../../services/reservas.service';
import { HabitacionesService } from '../../services/habitaciones.service';
import { HuespedesService } from '../../services/huespedes.service';
import { Reserva, Habitacion, Huesped } from '../../models';

function toIso(d: string | Date){
  const dt = typeof d === 'string' ? new Date(d) : d;
  return dt.toISOString().split('T')[0];
}

@Component({
  standalone: true,
  selector: 'app-reservas-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reservas-list.component.html',
  styleUrls: ['./reservas-list.component.css']
})
export class ReservasListComponent implements OnInit {
  reservas = signal<Reserva[]>([]);
  habitaciones = signal<Habitacion[]>([]);
  huespedes = signal<Huesped[]>([]);

  form = this.fb.group({
    reservaId: [0],
    habitacionId: [0, Validators.required],
    huespedId: [0, Validators.required],
    checkIn: ['', Validators.required],
    checkOut: ['', Validators.required],
    estado: ['confirmada']
  });

  constructor(
    private api: ReservasService,
    private habApi: HabitacionesService,
    private gueApi: HuespedesService,
    private fb: FormBuilder
  ){}

  ngOnInit(): void {
    this.load();
    this.habApi.getAll().subscribe(r => this.habitaciones.set(r));
    this.gueApi.getAll().subscribe(r => this.huespedes.set(r));
  }

  load(){
    this.api.getAll().subscribe(r => this.reservas.set(r));
  }

  edit(r: Reserva){
    this.form.patchValue({
      reservaId: r.reservaId ?? 0,
      habitacionId: r.habitacionId,
      huespedId: r.huespedId,
      checkIn: toIso(r.checkIn),
      checkOut: toIso(r.checkOut),
      estado: r.estado
    });
  }

  clear(){
    this.form.reset({ reservaId:0, habitacionId:0, huespedId:0, checkIn:'', checkOut:'', estado:'confirmada' });
  }

  save(){
    const d = this.form.value as Reserva;
    if(!d.habitacionId || !d.huespedId || !d.checkIn || !d.checkOut) return;
    const op$ = (d.reservaId && d.reservaId > 0 ? this.api.update(d) : this.api.create(d)) as any;
    op$.subscribe(() => { this.load(); this.clear(); });
  }

  remove(id:number){
    if(!confirm('¿Eliminar reserva?')) return;
    this.api.delete(id).subscribe(() => this.load());
  }
}
