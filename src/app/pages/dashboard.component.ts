import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { StatsCardComponent } from '@app/components/ui/stats-card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

const RECEITAS = [
  { label: 'Jan', value: 68, amount: '74.280' },
  { label: 'Fev', value: 72, amount: '79.350' },
  { label: 'Mar', value: 65, amount: '71.120' },
  { label: 'Abr', value: 85, amount: '88.940' },
  { label: 'Mai', value: 91, amount: '95.680' },
  { label: 'Jun', value: 88, amount: '94.720' },
];

const TIPOS_IMOVEL = [
  { label: 'Apartamento', quantidade: '89 unid.', delta: '+4,2%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Casa', quantidade: '54 unid.', delta: '+1,8%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Comercial', quantidade: '23 unid.', delta: '+12,5%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Galpão', quantidade: '8 unid.', delta: '-0,5%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Sala', quantidade: '14 unid.', delta: '+3,1%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
];

const CONTRATOS_RECENTES = [
  { id: 1, inquilino: 'Maria Oliveira', initials: 'MO', imovel: 'Apto 302 — Ed. Flores', aluguel: '2.800,00', status: 'Ativo', data: 'Hoje, 10:15' },
  { id: 2, inquilino: 'João Santos', initials: 'JS', imovel: 'Casa R. das Acácias 45', aluguel: '3.500,00', status: 'Pendente', data: 'Ontem, 16:30' },
  { id: 3, inquilino: 'Ana Lima', initials: 'AL', imovel: 'Sala Comercial 12B', aluguel: '1.900,00', status: 'Ativo', data: 'Ontem, 09:00' },
  { id: 4, inquilino: 'Carlos Souza', initials: 'CS', imovel: 'Apto 501 — Ed. Central', aluguel: '4.200,00', status: 'Encerrado', data: '25 jun' },
  { id: 5, inquilino: 'Beatriz Pinto', initials: 'BP', imovel: 'Apto 105 — Ed. Vista Mar', aluguel: '2.200,00', status: 'Ativo', data: '24 jun' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardComponent, StatsCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
          <p class="mt-1 text-sm text-muted">Visão geral da carteira de imóveis — últimos 30 dias.</p>
        </div>
        <div class="flex items-center gap-2">
          <select class="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <app-icon name="plus" [size]="16" /> Novo contrato
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <app-stats-card title="Imóveis Ativos" value="48" icon="home" accent="brand" trend="up" trendValue="2,3%" />
        <app-stats-card title="Unidades Ocupadas" value="156 / 180" icon="key" accent="success" trend="up" trendValue="5,1%" />
        <app-stats-card title="Receita Mensal" value="R$ 94.720" icon="dollar" accent="warning" trend="up" trendValue="8,4%" />
        <app-stats-card title="Manutenções Abertas" value="12" icon="wrench" accent="error" trend="down" trendValue="3,2%" />
      </div>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <app-card title="Receitas mensais" subtitle="Evolução de aluguéis recebidos" icon="chart" class="xl:col-span-2 block">
          <div class="space-y-4">
            @for (row of receitas; track row.label) {
              <div class="flex items-center gap-4">
                <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
                <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div class="bg-brand-500 transition-all" [style.width.%]="row.value"></div>
                </div>
                <span class="w-24 text-right text-sm font-medium text-heading">R$ {{ row.amount }}</span>
              </div>
            }
          </div>
        </app-card>

        <app-card title="Tipos de imóvel" subtitle="Distribuição da carteira" icon="home">
          <ul class="space-y-4">
            @for (tipo of tiposImovel; track tipo.label) {
              <li class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold" [class]="tipo.bg">
                    {{ tipo.label.charAt(0) }}
                  </span>
                  <div>
                    <p class="text-sm font-medium text-heading">{{ tipo.label }}</p>
                    <p class="text-xs text-muted">{{ tipo.quantidade }}</p>
                  </div>
                </div>
                <span class="text-xs font-semibold" [class]="tipo.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'">{{ tipo.delta }}</span>
              </li>
            }
          </ul>
        </app-card>
      </div>

      <app-card title="Contratos recentes" subtitle="Últimos contratos registrados" icon="file-text">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th class="py-3 pr-4 font-medium">Inquilino</th>
                <th class="py-3 pr-4 font-medium">Imóvel</th>
                <th class="py-3 pr-4 font-medium">Aluguel</th>
                <th class="py-3 pr-4 font-medium">Status</th>
                <th class="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-themed">
              @for (row of contratosRecentes; track row.id) {
                <tr class="text-body">
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-3">
                      <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ row.initials }}</span>
                      <span class="text-heading">{{ row.inquilino }}</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.imovel }}</td>
                  <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.aluguel }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class DashboardPageComponent implements OnInit {
  private ui = inject(UiService);

  protected receitas = RECEITAS;
  protected tiposImovel = TIPOS_IMOVEL;
  protected contratosRecentes = CONTRATOS_RECENTES;

  ngOnInit() {
    this.ui.setPageTitle('Dashboard');
  }

  statusClass(status: string) {
    if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500';
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
  }
}
