import { ExternalLink, Lock } from 'lucide-react';
import { Typography } from '../../components/Typography';

type Project = {
  title: string;
  description: string;
  stack: string[];
  link?: string;
};

const data: Project[] = [
  {
    title: 'Reporte Aqui',
    description:
      "Plataforma para reportar problemas públicos nas cidades — como um 'reclame aqui', mas para a esfera pública. Full stack com React, Express, Prisma e PostgreSQL.",
    stack: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    link: 'https://github.com/Fillip14/reporte-aqui',
  },
  {
    title: 'Delivery Assistant',
    description: 'App para ajudar com tarefas básicas do dia a dia de um entregador.',
    stack: ['React Native', 'Expo', 'TypeScript'],
    link: 'https://github.com/Fillip14/delivery-assistant',
  },
  {
    title: 'Bot para Tibia',
    description:
      'Bot de automação para o jogo Tibia: cavebot, auto-heal/mana, targeting inteligente e painel de controle via web.',
    stack: ['Python', 'OpenCV', 'PySide6 (Qt)', 'PyAutoGUI', 'pywinauto'],
  },
];

export const Projects = () => {
  return (
    <section id="projetos" className="p-2 md:px-8 shadow rounded-md bg-olive-700 flex flex-col gap-4">
      <Typography variant="bodyHeader" text="Projetos" />
      <div className="grid grid-cols-1 gap-4">
        {data.map((project, index) => (
          <div
            key={index}
            className="flex flex-col gap-2 p-3 rounded-md bg-olive-800/60 shadow-sm"
          >
            <Typography variant="bodyHeader" text={project.title} />
            <Typography variant="text" text={project.description} />
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[0.65rem] md:text-sm font-semibold px-2 py-0.5 rounded-full bg-olive-700 text-olive-300 border border-olive-600"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 self-start text-xs md:text-lg font-semibold text-amber-400 hover:text-amber-300 focus-visible:text-amber-300 outline-none transition-colors"
              >
                Ver projeto
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="flex items-center gap-1 self-start text-xs md:text-lg font-semibold text-olive-300">
                Privado
                <Lock className="size-4" aria-hidden="true" />
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
