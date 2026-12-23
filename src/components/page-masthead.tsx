type PageMastheadProps = {
  title: string;
  lede?: string;
  variant?: 'light' | 'hero';
};

export function PageMasthead({
  title,
  lede,
  variant = 'light',
}: PageMastheadProps) {
  const hero = variant === 'hero';

  return (
    <section
      className={
        hero ? 'bg-navy-2 text-white' : 'border-rule bg-paper-2 border-b'
      }
    >
      <div className="mx-auto max-w-[1040px] px-[18px] py-10 md:px-6 md:py-14 lg:px-8 lg:py-16">
        <h1
          className={`max-w-3xl text-[clamp(1.75rem,6vw,3.5rem)] leading-tight font-bold tracking-tight break-words ${
            hero ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h1>
        {lede ? (
          <p
            className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${
              hero ? 'text-white' : 'text-ink-2'
            }`}
          >
            {lede}
          </p>
        ) : null}
      </div>
    </section>
  );
}
