
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HabitacionesService } from '../../services/habitaciones.service';
import { Habitacion } from '../../models';

@Component({
  standalone: true,
  selector: 'app-habitaciones-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './habitaciones-list.component.html',
  styleUrls: ['./habitaciones-list.component.css']
})
export class HabitacionesListComponent implements OnInit {
  habitaciones = signal<Habitacion[]>([]);
  form = this.fb.group({
    habitacionId: [0],
    numero: ['', Validators.required],
    tipo: ['', Validators.required],
    precio: [0, [Validators.required, Validators.min(0)]],
    disponible: [true]
  });

  // disponibilidad
  dispDesde = signal<string>('');
  dispHasta = signal<string>('');
  disponiblesList = signal<Habitacion[]>([]);

  constructor(private api: HabitacionesService, private fb: FormBuilder) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.api.getAll().subscribe(res => this.habitaciones.set(res));
  }

  edit(h: Habitacion) {
    this.form.patchValue(h);
  }

  clear() {
    this.form.reset({ habitacionId: 0, numero: '', tipo: '', precio: 0, disponible: true });
  }

  save() {
    const data = this.form.value as Habitacion;
    if (!data.numero || !data.tipo) return;
    const op$ = (data.habitacionId && data.habitacionId > 0 ? this.api.update(data) : this.api.create(data)) as any;
    op$.subscribe(() => { this.load(); this.clear(); });
  }

  remove(id: number) {
  if (!confirm('¿Eliminar habitación?')) return;

  this.api.delete(id).subscribe({
    next: () => this.load(),
    error: (err) => {
      // 409 = Conflicto: tiene reservas asociadas (ideal del backend)
      if (err?.status === 409) {
        alert('No se puede eliminar la habitación porque tiene reservas asociadas.');
        return;
      }

      // Algunos backends devuelven 500 por restricción FK de MySQL
      const raw = (err?.error?.detail || err?.error || err?.message || '').toString().toLowerCase();
      if (err?.status === 500 && (raw.includes('foreign key') || raw.includes('constraint') || raw.includes('fk'))) {
        alert('No se puede eliminar la habitación: está referenciada por una o más reservas.');
        return;
      }

      // Fallback genérico
      alert('Error al eliminar la habitación.');
      console.error(err);
    }
  });
}


  buscarDisponibles() {
    if (!this.dispDesde() || !this.dispHasta()) return;
    this.api.disponibles(this.dispDesde(), this.dispHasta()).subscribe(r => this.disponiblesList.set(r));
  }
}
