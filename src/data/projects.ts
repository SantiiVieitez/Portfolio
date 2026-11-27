import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export interface Project {
  title: Localized;
  type: Localized;
  description: Localized;
  highlights: Record<Lang, string[]>;
  tags: string[];
  /** URL en vivo (opcional). Dejar null si no aplica. */
  liveUrl?: string | null;
  /** Repositorio (opcional). */
  repoUrl?: string | null;
  year?: string;
}

export const projects: Project[] = [
  {
    title: {
      es: 'Kanna Cocina',
      en: 'Kanna Cocina',
    },
    type: {
      es: 'Sitio web y app de pedidos · Node.js',
      en: 'Website & ordering web app · Node.js',
    },
    description: {
      es: 'Landing page y web app para un negocio gastronómico de Buenos Aires (viandas, picadas y catering). Los clientes piden viandas semanales y pagan online, y el negocio se gestiona desde un panel de administración.',
      en: 'Landing page and web app for a Buenos Aires food business (meal plans, platters and catering). Customers order weekly meal plans and pay online, and the business is run from an admin panel.',
    },
    highlights: {
      es: [
        'Pagos online integrados con Mercado Pago.',
        'Panel de administración para catálogo, pedidos y operación.',
        'Cuentas de cliente con historial de pedidos y solicitud de cotizaciones.',
        'Deploy en Vercel con base de datos PostgreSQL en Supabase.',
      ],
      en: [
        'Online payments integrated with Mercado Pago.',
        'Admin panel for catalog, orders and operations.',
        'Customer accounts with order history, plus quote requests.',
        'Deployed on Vercel with a PostgreSQL database on Supabase.',
      ],
    },
    tags: ['Node.js', 'JavaScript', 'PostgreSQL', 'Supabase', 'Mercado Pago', 'Vercel'],
    liveUrl: 'https://kannacocina.com.ar',
    // Repositorio privado: no se enlaza.
    repoUrl: null,
    year: '2026',
  },
  {
    title: {
      es: 'Sistema de Gestión de Repuestos',
      en: 'Auto Parts Management System',
    },
    type: {
      es: 'Aplicación de escritorio · C# / .NET',
      en: 'Desktop application · C# / .NET',
    },
    description: {
      es: 'Sistema de gestión de compra y venta de repuestos de automóviles. Administra inventario, clientes y operaciones, con control de acceso por roles y generación de reportes.',
      en: 'Management system for buying and selling car parts. Handles inventory, customers and operations, with role-based access control and report generation.',
    },
    highlights: {
      es: [
        'Autenticación de usuarios con sistema de roles y permisos.',
        'Persistencia en base de datos relacional (SQL Server).',
        'Módulo de reportes sobre ventas e inventario.',
      ],
      en: [
        'User authentication with a roles and permissions system.',
        'Relational database persistence (SQL Server).',
        'Reporting module for sales and inventory.',
      ],
    },
    tags: ['C#', '.NET', 'SQL Server'],
    liveUrl: null,
    repoUrl: 'https://github.com/SantiiVieitez/TRABAJO-DE-DIPLOMA',
    year: '2025',
  },
  {
    title: {
      es: 'Tienda de Camperas',
      en: 'Jackets Store',
    },
    type: {
      es: 'Sitio web',
      en: 'Website',
    },
    description: {
      es: 'Sitio web para una tienda de camperas, con catálogo de productos y una experiencia de navegación cuidada en escritorio y móvil.',
      en: 'Website for a jackets store, featuring a product catalog and a polished browsing experience across desktop and mobile.',
    },
    highlights: {
      es: [
        'Catálogo de productos con diseño responsivo.',
        'Interfaz orientada a la conversión y a la claridad.',
      ],
      en: [
        'Product catalog with responsive design.',
        'Interface focused on clarity and conversion.',
      ],
    },
    tags: ['Next.js', 'React'],
    liveUrl: 'https://web-mass-importadores.vercel.app',
    // Repositorio privado: no se enlaza para no mostrar un 404 a los visitantes.
    // Si lo hacés público, agregá aquí: 'https://github.com/SantiiVieitez/Web-MassImportadores'
    repoUrl: null,
    year: '2025',
  },
];
