import { Typography } from '../../components/Typography';

export const Description = () => {
  return (
    <header className="mx-4 p-2 justify-center md:px-8 shadow rounded-md bg-olive-700 flex flex-col gap-2">
      <Typography
        variant="text"
        text="Tudo bem? Este é meu portifólio pessoal e está dividido em sessões. Nesta página estão os meus principais projetos e minha caminhada até aqui."
      />
      <Typography variant="text" text="Bom tuor!" />
    </header>
  );
};
