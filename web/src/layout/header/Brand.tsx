import { CircleAvatar } from '../../components/circleAvatar';
import { Typography } from '../../components/Typography';

export const Brand = () => {
  const name = 'Fillip';
  return (
    <div className="flex gap-2 md:gap-6 items-center">
      <CircleAvatar />
      <div className="flex flex-col">
        <Typography text={`Olá, me chamo ${name}`} variant="titleHeader" />
        <Typography text={`Seja bem vindo ao meu portfolio!`} variant="bodyHeader" />
      </div>
    </div>
  );
};
