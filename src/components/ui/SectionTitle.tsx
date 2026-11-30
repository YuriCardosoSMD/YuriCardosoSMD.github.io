interface SectionTitleProps {
  title: string;
  as?: 'h1' | 'h2';
}

export function SectionTitle({ title, as: Heading = 'h2' }: SectionTitleProps) {
  return (
    <Heading className="text-center text-4xl font-black tracking-tight text-slate-900 dark:text-white">
      {title}
    </Heading>
  );
}
