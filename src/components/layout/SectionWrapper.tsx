import type { PropsWithChildren } from 'react';

export type TopSalesProps = PropsWithChildren & {
  title?: string;
  className?: string;
};

export function SectionWrapper({ title, className = '', children }: TopSalesProps) {
  return (
    <section className={className}>
      {!!title && <h2 className="text-center">{title}</h2>}
      {children}
    </section>
  );
}
