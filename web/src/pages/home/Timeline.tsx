import { Typography } from '../../components/Typography';

type TimelineEntry = {
  date: string;
  description: string;
};

const data: TimelineEntry[] = [
  { date: '2020', description: 'Início dos estudos em desenvolvimento de software.' },
  { date: '2021', description: 'Primeiro projeto pessoal publicado.' },
  { date: '2022', description: 'Primeiro emprego como desenvolvedor.' },
  { date: 'Hoje', description: 'Construindo novos projetos e aprendendo sempre mais.' },
];

export const Timeline = () => {
  return (
    <section className="p-2 md:px-8 shadow rounded-md bg-olive-700 flex flex-col gap-4">
      <Typography variant="bodyHeader" text="Minha trajetória" />
      <ol className="flex flex-col">
        {data.map((entry, index) => (
          <li key={index} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="shrink-0 size-4 rounded-full bg-amber-400 border-2 border-amber-600" />
              {index < data.length - 1 && <span className="w-0.5 flex-1 bg-olive-300 my-1" />}
            </div>
            <div className="flex flex-col gap-1 pb-6">
              <Typography variant="bodyHeader" text={entry.date} />
              <Typography variant="text" text={entry.description} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
