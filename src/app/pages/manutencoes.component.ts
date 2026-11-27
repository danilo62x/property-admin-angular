import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Manutencao {
  id: string;
  codigo: string;
  imovel: string;
  tipo: string;
  descricao: string;
  solicitante: string;
  prioridade: string;
  status: string;
  data: string;
}

const MANUTENCOES: Manutencao[] = [
  { id: '1', codigo: 'MNT-001', imovel: 'Apto 302 — Ed. Flores', tipo: 'Elétrica', descricao: 'Tomada do quarto não funciona', solicitante: 'Maria Oliveira', prioridade: 'Alta', status: 'Em andamento', data: '27/06/2026' },
  { id: '2', codigo: 'MNT-002', imovel: 'Sala Comercial 12B', tipo: 'Hidráulica', descricao: 'Vazamento no banheiro', solicitante: 'Ana Lima', prioridade: 'Alta', status: 'Aberta', data: '26/06/2026' },
  { id: '3', codigo: 'MNT-003', imovel: 'Casa R. das Acácias 45', tipo: 'Pintura', descricao: 'Repintura da fachada', solicitante: 'Fátima Moreira', prioridade: 'Baixa', status: 'Agendada', data: '25/06/2026' },
  { id: '4', codigo: 'MNT-004', imovel: 'Galpão R. Industrial Norte', tipo: 'Estrutural', descricao: 'Portão com defeito', solicitante: 'Ricardo Ferreira', prioridade: 'Média', status: 'Aberta', data: '24/06/2026' },
  { id: '5', codigo: 'MNT-005', imovel: 'Apto 105 — Ed. Vista Mar', tipo: 'Ar-condicionado', descricao: 'Manutenção preventiva do split', solicitante: 'Beatriz Pinto', prioridade: 'Baixa', status: 'Concluída', data: '22/06/2026' },
  { id: '6', codigo: 'MNT-006', imovel: 'Sala Praça XV, 22', tipo: 'Hidráulica', descricao: 'Entupimento na pia da copa', solicitante: 'Claudia Nunes', prioridade: 'Média', status: 'Concluída', data: '20/06/2026' },
  { id: '7', codigo: 'MNT-007', imovel: 'Apto 501 — Ed. Central', tipo: 'Elétrica', descricao: 'Disjuntor disparando', solicitante: 'Felipe Barbosa', prioridade: 'Alta', status: 'Aberta', data: '27/06/2026' },
  { id: '8', codigo: 'MNT-008', imovel: 'Ed. Flores — Área comum', tipo: 'Segurança', descricao: 'Câmera do portão sem imagem', solicitante: 'André Castilho', prioridade: 'Alta', status: 'Em andamento', data: '26/06/2026' },
];

@Component({
  selector: 'app-manutencoes',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Manutenções</h1>
          <p class="mt-1 text-sm text-muted">Ordens de serviço e chamados de manutenção.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Abrir chamado
        </button>
      </div>

      <!-- Summary badges -->
      <div class="flex flex-wrap gap-3">
        <span class="inline-flex items-center gap-1.5 rounded-lg border border-error-200 bg-error-50 px-3 py-1.5 text-xs font-medium text-error-700 dark:border-error-500/30 dark:bg-error-500/10 dark:text-error-400">
          <app-icon name="wrench" [size]="13" /> 4 Abertas / Em andamento
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-lg border border-warning-200 bg-warning-50 px-3 py-1.5 text-xs font-medium text-warning-700 dark:border-warning-500/30 dark:bg-warning-500/10 dark:text-warning-400">
          <app-icon name="bell" [size]="13" /> 1 Agendada
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-lg border border-success-200 bg-success-50 px-3 py-1.5 text-xs font-medium text-success-700 dark:border-success-500/30 dark:bg-success-500/10 dark:text-success-400">
          <app-icon name="check" [size]="13" /> 2 Concluídas
        </span>
      </div>

      <app-card title="Ordens de serviço" subtitle="Filtre por tipo, prioridade ou status" icon="wrench" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Imóvel ou descrição..."
              class="h-9 w-48 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            [(ngModel)]="prioridadeFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todas as prioridades</option>
            <option value="Alta">Alta</option>
            <option value="Média">Média</option>
            <option value="Baixa">Baixa</option>
          </select>
          <select
            [(ngModel)]="statusFilter"
            class="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
          >
            <option value="">Todos os status</option>
            <option value="Aberta">Aberta</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Agendada">Agendada</option>
            <option value="Concluída">Concluída</option>
          </select>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">Código</th>
                <th class="py-3 pr-4 font-medium">Imóvel</th>
                <th class="py-3 pr-4 font-medium">Tipo</th>
                <th class="py-3 pr-4 font-medium">Descrição</th>
                <th class="py-3 pr-4 font-medium">Solicitante</th>
                <th class="py-3 pr-4 font-medium">Prioridade</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Data</th>
                <th class="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of filtered(); track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.codigo }}</td>
                  <td class="py-3 pr-4 font-medium text-heading max-w-[160px] truncate">{{ row.imovel }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.tipo }}</td>
                  <td class="py-3 pr-4 max-w-[180px] truncate text-muted">{{ row.descricao }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.solicitante }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="prioridadeClass(row.prioridade)">{{ row.prioridade }}</span>
                  </td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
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
                  <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhuma manutenção encontrada.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="mt-4 flex items-center justify-between text-sm text-muted">
          <span>{{ filtered().length }} de {{ manutencoes.length }} ordens</span>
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
export class ManutencoesPageComponent implements OnInit {
  private ui = inject(UiService);

  protected manutencoes = MANUTENCOES;
  search = '';
  prioridadeFilter = '';
  statusFilter = '';

  filtered = computed(() => {
    return this.manutencoes.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.imovel.toLowerCase().includes(q) && !r.descricao.toLowerCase().includes(q)) return false;
      }
      if (this.prioridadeFilter && r.prioridade !== this.prioridadeFilter) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  ngOnInit() {
    this.ui.setPageTitle('Manutenções');
  }

  prioridadeClass(prioridade: string) {
    if (prioridade === 'Alta') return 'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-400';
    if (prioridade === 'Média') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  }

  statusClass(status: string) {
    if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Em andamento') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400';
    if (status === 'Agendada') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500';
    return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
  }
}
