
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HuespedesService } from '../../services/huespedes.service';
import { Huesped } from '../../models';

@Component({
  standalone: true,
  selector: 'app-huespedes-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './huespedes-list.component.html',
  styleUrls: ['./huespedes-list.component.css']
})
export class HuespedesListComponent implements OnInit {
  lista = signal<Huesped[]>([]);
  form = this.fb.group({
    huespedId: [0],
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    email: [''],
    telefono: ['']
  });

  constructor(private api: HuespedesService, private fb: FormBuilder) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.api.getAll().subscribe(r => this.lista.set(r));
  }

  edit(x: Huesped) { this.form.patchValue(x); }

  clear() {
    this.form.reset({ huespedId: 0, nombre:'', apellido:'', email:'', telefono:'' });
  }

  save() {
    const d = this.form.value as Huesped;
    const op$ = (d.huespedId && d.huespedId > 0 ? this.api.update(d) : this.api.create(d)) as any;
    op$.subscribe(() => { this.load(); this.clear(); });
  }

  remove(id: number) {
  if (!confirm('¿Eliminar huesped')) return;

  this.api.delete(id).subscribe({
    next: () => this.load(),
    error: (err) => {
      // 409 = Conflicto: tiene reservas asociadas (ideal del backend)
      if (err?.status === 409) {
        alert('No se puede eliminar el huésped porque tiene reservas asociadas.');
        return;
      }

      // Algunos backends devuelven 500 por restricción FK de MySQL
      const raw = (err?.error?.detail || err?.error || err?.message || '').toString().toLowerCase();
      if (err?.status === 500 && (raw.includes('foreign key') || raw.includes('constraint') || raw.includes('fk'))) {
        alert('No se puede eliminar el huésped: está referenciado por una o más reservas.');
        return;
      }

      // Fallback genérico
      alert('Error al eliminar el huésped.');
      console.error(err);
    }
  });
}
  
}
