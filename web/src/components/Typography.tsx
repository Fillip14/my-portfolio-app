const TypeTexts = {
  bodyHeader: { class: 'font-semibold text-xs text-olive-300 font-sans md:text-lg', tag: 'p' },
  titleHeader: { class: 'font-semibold text-lg text-olive-300 font-sans md:text-2xl', tag: 'h1' },
} as const;

type TypographyProps = { text: string; variant: keyof typeof TypeTexts };

export const Typography = ({ text, variant }: TypographyProps) => {
  const Tag = TypeTexts[variant].tag;
  return <Tag className={TypeTexts[variant].class}>{text}</Tag>;
};
