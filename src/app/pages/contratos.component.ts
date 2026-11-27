import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Contrato {
  id: string;
  numero: string;
  inquilino: string;
  initials: string;
  imovel: string;
  inicio: string;
  vencimento: string;
  aluguel: string;
  status: string;
}

const CONTRATOS: Contrato[] = [
  { id: '1', numero: 'CTR-2026-001', inquilino: 'Maria Oliveira', initials: 'MO', imovel: 'Apto 302 — Ed. Flores', inicio: '01/01/2026', vencimento: '31/12/2026', aluguel: '2.800,00', status: 'Ativo' },
  { id: '2', numero: 'CTR-2026-002', inquilino: 'João Santos', initials: 'JS', imovel: 'Casa R. das Acácias 45', inicio: '15/06/2026', vencimento: '14/06/2027', aluguel: '3.500,00', status: 'Pendente' },
  { id: '3', numero: 'CTR-2026-003', inquilino: 'Ana Lima', initials: 'AL', imovel: 'Sala Comercial 12B', inicio: '01/03/2026', vencimento: '28/02/2027', aluguel: '1.900,00', status: 'Ativo' },
  { id: '4', numero: 'CTR-2025-015', inquilino: 'Carlos Souza', initials: 'CS', imovel: 'Apto 501 — Ed. Central', inicio: '01/07/2025', vencimento: '30/06/2026', aluguel: '4.200,00', status: 'Encerrado' },
  { id: '5', numero: 'CTR-2026-004', inquilino: 'Beatriz Pinto', initials: 'BP', imovel: 'Apto 105 — Ed. Vista Mar', inicio: '01/04/2026', vencimento: '31/03/2027', aluguel: '2.200,00', status: 'Ativo' },
  { id: '6', numero: 'CTR-2026-005', inquilino: 'Ricardo Ferreira', initials: 'RF', imovel: 'Galpão R. Industrial Norte', inicio: '01/02/2026', vencimento: '31/01/2027', aluguel: '8.500,00', status: 'Ativo' },
  { id: '7', numero: 'CTR-2026-006', inquilino: 'Felipe Barbosa', initials: 'FB', imovel: 'Sala Comercial — Ed. Central', inicio: '01/05/2026', vencimento: '30/04/2027', aluguel: '3.400,00', status: 'Ativo' },
  { id: '8', numero: 'CTR-2025-010', inquilino: 'Claudia Nunes', initials: 'CN', imovel: 'Sala Praça XV, 22', inicio: '01/06/2025', vencimento: '31/05/2026', aluguel: '1.500,00', status: 'A vencer' },
];

@Component({
  selector: 'app-contratos',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Contratos</h1>
          <p class="mt-1 text-sm text-muted">Gestão de contratos de locação ativos e histórico.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo contrato
        </button>
      </div>

      <app-card title="Listagem de contratos" subtitle="Filtre por inquilino, imóvel ou status" icon="file-text" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Nº contrato ou inquilino..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="Pendente">Pendente</option>
            <option value="A vencer">A vencer</option>
            <option value="Encerrado">Encerrado</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'contrato selecionado' : 'contratos selecionados' }}
            </span>
            <div class="flex gap-2">
              <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar PDF</button>
              <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Encerrar</button>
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
                <th class="py-3 pr-4 font-medium">Nº Contrato</th>
                <th class="py-3 pr-4 font-medium">Inquilino</th>
                <th class="py-3 pr-4 font-medium">Imóvel</th>
                <th class="py-3 pr-4 font-medium">Início</th>
                <th class="py-3 pr-4 font-medium">Vencimento</th>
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
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.numero }}</td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-2">
                      <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ row.initials }}</span>
                      <span class="font-medium text-heading">{{ row.inquilino }}</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4 text-muted max-w-[180px] truncate">{{ row.imovel }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.inicio }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.vencimento }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.aluguel }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <div class="flex items-center justify-end gap-1">
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Visualizar"><app-icon name="eye" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Editar"><app-icon name="edit" [size]="16" /></button>
                      <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Download PDF"><app-icon name="download" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhum contrato encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="mt-4 flex items-center justify-between text-sm text-muted">
          <span>{{ filtered().length }} de {{ contratos.length }} contratos</span>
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
export class ContratosPageComponent implements OnInit {
  private ui = inject(UiService);

  protected contratos = CONTRATOS;
  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return this.contratos.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.numero.toLowerCase().includes(q) && !r.inquilino.toLowerCase().includes(q)) return false;
      }
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Contratos');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    if (status === 'A vencer') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500';
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  }
}
