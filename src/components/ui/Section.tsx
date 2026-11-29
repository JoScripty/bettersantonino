import { cn } from '../../lib/utils';

/**
 * A page section with the standard container and side gutter.
 * `className` styles the outer <section> (spacing, background);
 * `containerClassName` styles the inner container.
 */
export default function Section({
  children,
  className,
  containerClassName,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}) {
  return (
    <section className={cn('py-12 bg-white', className)} id={id}>
      <div className={cn('container mx-auto px-4', containerClassName)}>
        {children}
      </div>
    </section>
  );
}
