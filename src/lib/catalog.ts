import type { Bundle, Category, CategoryId, Template } from "@/types/store";

export const STORE_NAME = "Andamio";

export const categories: Category[] = [
  {
    id: "dashboard",
    name: "Dashboards",
    description: "Paneles de control con gráficos, tablas y filtros listos.",
  },
  {
    id: "tienda",
    name: "Tiendas",
    description: "Catálogo, ficha de producto, cesta y pago maquetados.",
  },
  {
    id: "landing",
    name: "Landings",
    description: "Páginas de presentación para productos y servicios.",
  },
  {
    id: "login",
    name: "Acceso",
    description: "Pantallas de inicio de sesión y registro con carácter.",
  },
];

export const templates: Template[] = [
  {
    slug: "brisa",
    name: "Brisa",
    tagline: "Panel de finanzas personales con presupuestos por categoría",
    description:
      "Controla ingresos, gastos y ahorro desde una sola pantalla. Incluye gráfico de flujo mensual, metas de ahorro animadas y un listado de movimientos con búsqueda.",
    category: "dashboard",
    price: 59,
    oldPrice: 79,
    hue: 190,
    pages: 6,
    sizeKb: 132,
    features: ["Gráficos animados", "Modo oscuro", "Tablas con búsqueda", "Responsive"],
    tags: ["finanzas", "presupuesto"],
    salesThisWeek: 7,
  },
  {
    slug: "taller",
    name: "Taller",
    tagline: "Agenda para estudios y talleres que reprograma sesiones en cadena",
    description:
      "Calendario semanal con arrastrar y soltar: al mover una sesión, las siguientes se recolocan solas. Pensado para estudios de yoga, academias y talleres creativos.",
    category: "dashboard",
    price: 69,
    oldPrice: 89,
    hue: 35,
    pages: 5,
    sizeKb: 148,
    features: ["Arrastrar y soltar", "Vista semanal y diaria", "Fichas de clientes", "Responsive"],
    tags: ["agenda", "reservas"],
    salesThisWeek: 5,
  },
  {
    slug: "pulso",
    name: "Pulso",
    tagline: "Analítica de ventas para equipos comerciales B2B",
    description:
      "Embudo de oportunidades, previsión trimestral y ranking de comerciales. Cada widget es independiente y se puede quitar sin romper el resto.",
    category: "dashboard",
    price: 69,
    hue: 265,
    pages: 8,
    sizeKb: 176,
    features: ["Embudo interactivo", "Previsión por trimestre", "Exportar a CSV", "Modo oscuro"],
    tags: ["crm", "ventas"],
    salesThisWeek: 4,
  },
  {
    slug: "vatio",
    name: "Vatio",
    tagline: "Panel de consumo energético con franjas horarias editables",
    description:
      "Visualiza el consumo por horas, compara con el mes anterior y arrastra la franja de precio punta para ver el ahorro estimado al momento.",
    category: "dashboard",
    price: 59,
    hue: 140,
    pages: 4,
    sizeKb: 118,
    features: ["Franja horaria arrastrable", "Comparativa mensual", "Alertas", "Responsive"],
    tags: ["energía", "iot"],
    salesThisWeek: 2,
    isNew: true,
  },
  {
    slug: "aula",
    name: "Aula",
    tagline: "Panel para alumnos de idiomas con progreso y racha diaria",
    description:
      "Lecciones pendientes, racha de días, vocabulario repasado y próximas clases en vivo. Tono tranquilo y monocromo para no distraer.",
    category: "dashboard",
    price: 49,
    hue: 300,
    pages: 5,
    sizeKb: 104,
    features: ["Anillo de progreso", "Calendario de clases", "Modo oscuro", "Responsive"],
    tags: ["educación", "idiomas"],
    salesThisWeek: 1,
    isNew: true,
  },
  {
    slug: "mercado",
    name: "Mercado",
    tagline: "Tienda online completa para productos de alimentación",
    description:
      "Portada, catálogo con filtros, ficha de producto, cesta lateral y pasos de pago. Solo tienes que cambiar fotos, textos y colores.",
    category: "tienda",
    price: 89,
    oldPrice: 119,
    hue: 75,
    pages: 7,
    sizeKb: 210,
    features: ["Cesta lateral", "Filtros de catálogo", "Checkout en 3 pasos", "Responsive"],
    tags: ["ecommerce", "alimentación"],
    salesThisWeek: 6,
  },
  {
    slug: "telar",
    name: "Telar",
    tagline: "Tienda de moda con galería a pantalla completa",
    description:
      "Galería de producto con zoom, selector de talla y color, y páginas de colección editoriales. Pensada para marcas pequeñas de ropa y complementos.",
    category: "tienda",
    price: 89,
    hue: 15,
    pages: 6,
    sizeKb: 196,
    features: ["Zoom de producto", "Selector de talla", "Colecciones", "Responsive"],
    tags: ["ecommerce", "moda"],
    salesThisWeek: 3,
    isNew: true,
  },
  {
    slug: "faro",
    name: "Faro",
    tagline: "Landing para apps con secciones animadas al hacer scroll",
    description:
      "Hero con maqueta de móvil, ventajas, precios, testimonios y preguntas frecuentes. Todas las animaciones respetan la preferencia de movimiento reducido.",
    category: "landing",
    price: 39,
    oldPrice: 49,
    hue: 220,
    pages: 1,
    sizeKb: 64,
    features: ["Animaciones al scroll", "Tabla de precios", "Testimonios", "Responsive"],
    tags: ["saas", "app"],
    salesThisWeek: 4,
  },
  {
    slug: "obrador",
    name: "Obrador",
    tagline: "Web para panaderías y cafeterías con carta y reservas",
    description:
      "Carta por secciones, horario, mapa y formulario de reserva. Tipografía cálida y fotos grandes para abrir el apetito.",
    category: "landing",
    price: 35,
    hue: 50,
    pages: 3,
    sizeKb: 72,
    features: ["Carta por secciones", "Formulario de reserva", "Mapa", "Responsive"],
    tags: ["restauración", "local"],
    salesThisWeek: 2,
  },
  {
    slug: "umbral",
    name: "Umbral",
    tagline: "Pantalla de acceso con fondo de cristal y luz que sigue al cursor",
    description:
      "Inicio de sesión, registro y recuperar contraseña con un efecto de cristal esmerilado. Validación de campos incluida.",
    category: "login",
    price: 15,
    hue: 250,
    pages: 3,
    sizeKb: 28,
    features: ["Efecto cristal", "Validación de campos", "Modo oscuro", "Responsive"],
    tags: ["auth", "formulario"],
    salesThisWeek: 3,
  },
  {
    slug: "nido",
    name: "Nido",
    tagline: "Acceso con un búho que se tapa los ojos al escribir la contraseña",
    description:
      "Un detalle simpático para apps de consumo: el búho sigue lo que escribes y se tapa los ojos en el campo de contraseña.",
    category: "login",
    price: 15,
    hue: 160,
    pages: 2,
    sizeKb: 34,
    features: ["Personaje animado", "Validación de campos", "Accesible", "Responsive"],
    tags: ["auth", "animación"],
    salesThisWeek: 2,
  },
  {
    slug: "cimiento",
    name: "Cimiento",
    tagline: "Panel de gestión de alquileres para pequeños propietarios",
    description:
      "Pisos, inquilinos, cobros y gastos en un solo sitio. Avisos de recibos pendientes y resumen anual listo para la declaración.",
    category: "dashboard",
    price: 69,
    oldPrice: 89,
    hue: 110,
    pages: 7,
    sizeKb: 158,
    features: ["Avisos de cobro", "Resumen anual", "Fichas de inmuebles", "Modo oscuro"],
    tags: ["inmobiliaria", "alquiler"],
    salesThisWeek: 3,
  },
];

export const bundles: Bundle[] = [
  {
    id: "todo",
    name: "Todas las plantillas",
    description: "Todo el catálogo de una vez, incluidas las que salgan este año.",
    category: "todo",
    discount: 0.4,
  },
  {
    id: "dashboards",
    name: "Todos los dashboards",
    description: "Cada panel de control de la tienda con el mayor descuento.",
    category: "dashboard",
    discount: 0.3,
  },
  {
    id: "tiendas",
    name: "Tiendas online",
    description: "Tiendas completas listas para tu marca.",
    category: "tienda",
    discount: 0.25,
  },
  {
    id: "acceso",
    name: "Pantallas de acceso",
    description: "Logins y registros con personalidad.",
    category: "login",
    discount: 0.2,
  },
];

const priceFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(value: number): string {
  return priceFormatter.format(value);
}

export function getTemplate(slug: string): Template | undefined {
  return templates.find((t) => t.slug === slug);
}

export function getCategory(id: CategoryId): Category {
  const category = categories.find((c) => c.id === id);
  if (!category) throw new Error(`Unknown category: ${id}`);
  return category;
}

export function isCategoryId(value: string | undefined): value is CategoryId {
  return categories.some((c) => c.id === value);
}

export function bestSellers(limit = 6): Template[] {
  return [...templates].sort((a, b) => b.salesThisWeek - a.salesThisWeek).slice(0, limit);
}

export function newArrivals(limit = 4): Template[] {
  return templates.filter((t) => t.isNew).slice(0, limit);
}

export function relatedTemplates(template: Template, limit = 3): Template[] {
  return templates
    .filter((t) => t.slug !== template.slug && t.category === template.category)
    .slice(0, limit);
}

export function bundleItems(bundle: Bundle): Template[] {
  return bundle.category === "todo"
    ? templates
    : templates.filter((t) => t.category === bundle.category);
}

export function bundlePricing(bundle: Bundle) {
  const items = bundleItems(bundle);
  const full = items.reduce((sum, t) => sum + t.price, 0);
  const price = Math.round(full * (1 - bundle.discount));
  return { count: items.length, full, price };
}
