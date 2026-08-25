import { Typography } from '../../components/Typography';

export const Description = () => {
  return (
    <header className="mx-4 p-2 justify-center md:px-8 shadow rounded-md bg-olive-700 flex flex-col gap-2">
      <Typography
        variant="text"
        text="Seja bem-vindo ao meu portfólio pessoal. Aqui você encontra meus principais projetos e minha trajetória até aqui."
      />
      <Typography variant="text" text="Fico à disposição para conversar sobre novas oportunidades." />
    </header>
  );
};
