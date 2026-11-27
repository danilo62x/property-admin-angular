import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Imovel {
  id: string;
  codigo: string;
  endereco: string;
  tipo: string;
  cidade: string;
  unidades: number;
  proprietario: string;
  status: string;
}

const IMOVEIS: Imovel[] = [
  { id: '1', codigo: 'IMV-001', endereco: 'Av. Paulista, 1500 — Apto 302', tipo: 'Apartamento', cidade: 'São Paulo / SP', unidades: 1, proprietario: 'Roberto Faria', status: 'Ocupado' },
  { id: '2', codigo: 'IMV-002', endereco: 'R. das Acácias, 45', tipo: 'Casa', cidade: 'Campinas / SP', unidades: 1, proprietario: 'Fátima Moreira', status: 'Disponível' },
  { id: '3', codigo: 'IMV-003', endereco: 'Ed. Central — Sala 12B', tipo: 'Comercial', cidade: 'São Paulo / SP', unidades: 3, proprietario: 'Grupo Imobiliário Serra', status: 'Ocupado' },
  { id: '4', codigo: 'IMV-004', endereco: 'Condomínio Vista Mar, Bl. C', tipo: 'Apartamento', cidade: 'Santos / SP', unidades: 8, proprietario: 'André Castilho', status: 'Ocupado' },
  { id: '5', codigo: 'IMV-005', endereco: 'R. Industrial Norte, 300', tipo: 'Galpão', cidade: 'Sorocaba / SP', unidades: 1, proprietario: 'Logística SP Ltda.', status: 'Disponível' },
  { id: '6', codigo: 'IMV-006', endereco: 'Praça XV, 22 — Sala 5', tipo: 'Comercial', cidade: 'Santos / SP', unidades: 2, proprietario: 'Maria José Costa', status: 'Manutenção' },
  { id: '7', codigo: 'IMV-007', endereco: 'Rua dos Jacarandás, 89', tipo: 'Casa', cidade: 'Jundiaí / SP', unidades: 1, proprietario: 'Pedro Alcântara', status: 'Disponível' },
  { id: '8', codigo: 'IMV-008', endereco: 'Ed. Flores, Torre A — Apto 501', tipo: 'Apartamento', cidade: 'São Paulo / SP', unidades: 1, proprietario: 'Fernanda Barros', status: 'Ocupado' },
];

@Component({
  selector: 'app-imoveis',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Imóveis</h1>
          <p class="mt-1 text-sm text-muted">Carteira completa de imóveis administrados.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo imóvel
        </button>
      </div>

      <app-card title="Listagem de imóveis" subtitle="Filtre por tipo, cidade ou status" icon="home" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Endereço ou proprietário..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="tipoFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os tipos</option>
            <option value="Apartamento">Apartamento</option>
            <option value="Casa">Casa</option>
            <option value="Comercial">Comercial</option>
            <option value="Galpão">Galpão</option>
          </select>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Ocupado">Ocupado</option>
            <option value="Disponível">Disponível</option>
            <option value="Manutenção">Manutenção</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'imóvel selecionado' : 'imóveis selecionados' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
            </div>
          </div>
        }

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="w-12 py-3">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleAll()" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th class="py-3 pr-4 font-medium">Código</th>
                <th class="py-3 pr-4 font-medium">Endereço</th>
                <th class="py-3 pr-4 font-medium">Tipo</th>
                <th class="py-3 pr-4 font-medium">Cidade</th>
                <th class="py-3 pr-4 font-medium">Proprietário</th>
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
                  <td class="py-3 pr-4 font-medium text-heading max-w-[220px] truncate">{{ row.endereco }}</td>
                  <td class="py-3 pr-4">{{ row.tipo }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.cidade }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.proprietario }}</td>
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
                  <td colspan="8" class="py-8 text-center text-sm text-muted">Nenhum imóvel encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="mt-4 flex items-center justify-between text-sm text-muted">
          <span>{{ filtered().length }} de {{ imoveis.length }} imóveis</span>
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
export class ImoveisPageComponent implements OnInit {
  private ui = inject(UiService);

  protected imoveis = IMOVEIS;
  search = '';
  tipoFilter = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return this.imoveis.filter((r) => {
      if (this.search && !r.endereco.toLowerCase().includes(this.search.toLowerCase()) && !r.proprietario.toLowerCase().includes(this.search.toLowerCase())) return false;
      if (this.tipoFilter && r.tipo !== this.tipoFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Imóveis');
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
