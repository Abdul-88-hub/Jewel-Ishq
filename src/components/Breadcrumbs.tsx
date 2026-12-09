import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items, light = false }: { items: BreadcrumbItem[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide ${
          light ? 'text-on-dark-muted' : 'text-ink-secondary'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className={light ? 'text-champagne/70' : 'text-ink-muted'}>
                  /
                </span>
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors duration-200 hover:underline ${
                    light ? 'hover:text-white' : 'hover:text-plum'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={light ? 'text-white' : 'text-plum'} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
