import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Inquilino {
  id: string;
  nome: string;
  initials: string;
  cpf: string;
  email: string;
  telefone: string;
  contratos: number;
  status: string;
}

const INQUILINOS: Inquilino[] = [
  { id: '1', nome: 'Maria Oliveira', initials: 'MO', cpf: '123.456.789-00', email: 'maria.oliveira@email.com', telefone: '(11) 98765-4321', contratos: 1, status: 'Ativo' },
  { id: '2', nome: 'João Santos', initials: 'JS', cpf: '234.567.890-11', email: 'joao.santos@email.com', telefone: '(19) 97654-3210', contratos: 1, status: 'Pendente' },
  { id: '3', nome: 'Ana Lima', initials: 'AL', cpf: '345.678.901-22', email: 'ana.lima@email.com', telefone: '(13) 96543-2109', contratos: 2, status: 'Ativo' },
  { id: '4', nome: 'Carlos Souza', initials: 'CS', cpf: '456.789.012-33', email: 'carlos.souza@empresa.com', telefone: '(11) 95432-1098', contratos: 0, status: 'Inativo' },
  { id: '5', nome: 'Beatriz Pinto', initials: 'BP', cpf: '567.890.123-44', email: 'beatriz.pinto@email.com', telefone: '(13) 94321-0987', contratos: 1, status: 'Ativo' },
  { id: '6', nome: 'Ricardo Ferreira', initials: 'RF', cpf: '678.901.234-55', email: 'ricardo.ferreira@email.com', telefone: '(11) 93210-9876', contratos: 1, status: 'Ativo' },
  { id: '7', nome: 'Claudia Nunes', initials: 'CN', cpf: '789.012.345-66', email: 'claudia.nunes@email.com', telefone: '(15) 92109-8765', contratos: 0, status: 'Pendente' },
  { id: '8', nome: 'Felipe Barbosa', initials: 'FB', cpf: '890.123.456-77', email: 'felipe.barbosa@empresa.com', telefone: '(11) 91098-7654', contratos: 3, status: 'Ativo' },
];

@Component({
  selector: 'app-inquilinos',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-title-sm font-bold text-heading">Inquilinos</h1>
          <p class="mt-1 text-sm text-muted">Cadastro de locatários e histórico de contratos.</p>
        </div>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <app-icon name="plus" [size]="16" /> Novo inquilino
        </button>
      </div>

      <app-card title="Listagem de inquilinos" subtitle="Pesquise por nome, e-mail ou CPF" icon="users" [hasHeaderSlot]="true">
        <div card-toolbar class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <app-icon name="search" [size]="16" />
            </span>
            <input
              [(ngModel)]="search"
              placeholder="Nome, e-mail ou CPF..."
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
            <option value="Inativo">Inativo</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span class="font-medium text-brand-700 dark:text-brand-400">
              {{ selected().length }} {{ selected().length === 1 ? 'inquilino selecionado' : 'inquilinos selecionados' }}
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
                <th class="py-3 pr-4 font-medium">Nome</th>
                <th class="py-3 pr-4 font-medium">CPF</th>
                <th class="py-3 pr-4 font-medium">E-mail</th>
                <th class="py-3 pr-4 font-medium">Telefone</th>
                <th class="py-3 pr-4 font-medium">Contratos</th>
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
                  <td class="py-3 pr-4">
                    <div class="flex items-center gap-3">
                      <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{{ row.initials }}</span>
                      <span class="font-medium text-heading">{{ row.nome }}</span>
                    </div>
                  </td>
                  <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cpf }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.email }}</td>
                  <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
                  <td class="py-3 pr-4">
                    <span class="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                      [class]="row.contratos > 0 ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-800'">
                      {{ row.contratos }}
                    </span>
                  </td>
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
                  <td colspan="8" class="py-8 text-center text-sm text-muted">Nenhum inquilino encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="mt-4 flex items-center justify-between text-sm text-muted">
          <span>{{ filtered().length }} de {{ inquilinos.length }} inquilinos</span>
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
export class InquilinosPageComponent implements OnInit {
  private ui = inject(UiService);

  protected inquilinos = INQUILINOS;
  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return this.inquilinos.filter((r) => {
      if (this.search) {
        const q = this.search.toLowerCase();
        if (!r.nome.toLowerCase().includes(q) && !r.email.toLowerCase().includes(q) && !r.cpf.includes(q)) return false;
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
    this.ui.setPageTitle('Inquilinos');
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
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  }
}
