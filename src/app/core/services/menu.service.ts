import { Injectable } from '@angular/core';

export interface MenuItem {
  label: string;
  icon: string;
  href?: string;
  children?: MenuItem[];
  badge?: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly sections: MenuSection[] = [
    {
      title: 'Menu Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
        { label: 'Relatórios', icon: 'chart', href: '/charts' },
      ],
    },
    {
      title: 'Gestão',
      items: [
        { label: 'Imóveis', icon: 'home', href: '/imoveis' },
        { label: 'Unidades', icon: 'key', href: '/unidades' },
        { label: 'Inquilinos', icon: 'users', href: '/inquilinos' },
        { label: 'Contratos', icon: 'file-text', href: '/contratos' },
        { label: 'Manutenções', icon: 'wrench', href: '/manutencoes', badge: '4' },
      ],
    },
    {
      title: 'Financeiro',
      items: [
        {
          label: 'Cobranças',
          icon: 'dollar',
          children: [
            { label: 'Faturas', icon: 'dollar', href: '/invoice' },
            { label: 'Recebimentos', icon: 'tag', href: '/billing' },
          ],
        },
        { label: 'Mensagens', icon: 'mail', href: '/inbox', badge: '2' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ];
}
