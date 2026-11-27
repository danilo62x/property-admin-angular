import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Unidade {
  id: string;
  codigo: string;
  imovel: string;
  tipo: string;
  area: string;
  andar: string;
  aluguel: string;
  status: string;
}

const UNIDADES: Unidade[] = [
  { id: '1', codigo: 'UND-001', imovel: 'Ed. Flores — IMV-001', tipo: 'Apartamento', area: '72 m²', andar: '3º', aluguel: '2.800,00', status: 'Ocupado' },
  { id: '2', codigo: 'UND-002', imovel: 'Ed. Flores — IMV-001', tipo: 'Apartamento', area: '68 m²', andar: '5º', aluguel: '2.650,00', status: 'Disponível' },
  { id: '3', codigo: 'UND-003', imovel: 'Ed. Central — IMV-003', tipo: 'Sala', area: '45 m²', andar: '1º', aluguel: '1.900,00', status: 'Ocupado' },
  { id: '4', codigo: 'UND-004', imovel: 'Ed. Central — IMV-003', tipo: 'Sala', area: '90 m²', andar: '2º', aluguel: '3.400,00', status: 'Ocupado' },
  { id: '5', codigo: 'UND-005', imovel: 'Vista Mar Bl. C — IMV-004', tipo: 'Apartamento', area: '85 m²', andar: '7º', aluguel: '3.900,00', status: 'Disponível' },
  { id: '6', codigo: 'UND-006', imovel: 'Vista Mar Bl. C — IMV-004', tipo: 'Apartamento', area: '85 m²', andar: '8º', aluguel: '3.900,00', status: 'Ocupado' },
  { id: '7', codigo: 'UND-007', imovel: 'R. Industrial Norte — IMV-005', tipo: 'Galpão', area: '500 m²', andar: 'Térreo', aluguel: '8.500,00', status: 'Disponível' },
  { id: '8', codigo: 'UND-008', imovel: 'Praça XV — IMV-006', tipo: 'Sala', area: '38 m²', andar: 'Térreo', aluguel: '1.500,00', status: 'Manutenção' },
];

@Component({
  selector: 'app-unidades',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Unidades</h1>
          <p class="mt-1 text-sm text-muted">Todas as unidades locáveis da carteira.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Nova unidade
        </button>
      </div>

      <app-card title="Listagem de unidades" subtitle="Filtre por tipo ou status de ocupação" icon="key" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Imóvel ou código..."
              class="h-9 w-48 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos</option>
            <option value="Ocupado">Ocupado</option>
            <option value="Disponível">Disponível</option>
            <option value="Manutenção">Manutenção</option>
          </select>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="w-12 py-3">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleAll()" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th class="py-3 pr-4 font-medium">Código</th>
                <th class="py-3 pr-4 font-medium">Imóvel</th>
                <th class="py-3 pr-4 font-medium">Tipo</th>
                <th class="py-3 pr-4 font-medium">Área</th>
                <th class="py-3 pr-4 font-medium">Andar</th>
                <th class="py-3 pr-4 font-medium">Aluguel</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.codigo }}</td>
                  <td class="py-3 pr-4 font-medium text-heading max-w-[180px] truncate">{{ row.imovel }}</td>
                  <td class="py-3 pr-4">{{ row.tipo }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.area }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.andar }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.aluguel }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center justify-end gap-1">
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Visualizar"><app-icon name="eye" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Editar"><app-icon name="edit" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15" title="Excluir"><app-icon name="trash" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhuma unidade encontrada.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="mt-4 flex items-center justify-between text-sm text-muted">
          <span>{{ filtered().length }} de {{ unidades.length }} unidades</span>
          <div class="flex gap-1">
            <button class="rounded-md border border-themed px-3 py-1.5 text-xs hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md border border-brand-500 bg-brand-500 px-3 py-1.5 text-xs text-white">1</button>
            <button class="rounded-md border border-themed px-3 py-1.5 text-xs hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </app-card>
    </div>
  `,
})
export class UnidadesPageComponent implements OnInit {
  private ui = inject(UiService);

  protected unidades = UNIDADES;
  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return this.unidades.filter((r) => {
      if (this.search && !r.imovel.toLowerCase().includes(this.search.toLowerCase()) && !r.codigo.toLowerCase().includes(this.search.toLowerCase())) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Unidades');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Ocupado') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Disponível') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400';
    return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
  }
}
