import { Avatar } from './Avatar';
import { Typography } from '../../components/Typography';

export const Brand = () => {
  const name = 'Fillip';
  return (
    <div className="flex gap-2 md:gap-6 items-center">
      <Avatar />
      <div className="flex flex-col -mt-2 md:mt-0">
        <Typography text={`Olá, me chamo ${name}`} variant="titleHeader" />
        <Typography text={`Seja bem vindo ao meu portfolio!`} variant="bodyHeader" />
      </div>
    </div>
  );
};
