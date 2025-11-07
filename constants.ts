import { User, Challenge, Pillar, MapPoint, MapPointType, CommunityPost, Mutirao } from './types';

export const MOCK_USER: User = {
  name: 'Ana Silva',
  ecoName: '@AnaDaHorta',
  email: 'ana.silva@email.com',
  cep: '01000-000',
  level: 'Árvore',
  ecoCoins: 1250,
  xp: 450,
  xpToNextLevel: 1000,
  avatarUrl: 'https://picsum.photos/seed/ecovizinha1/100/100',
  stats: {
    co2SavedKg: 15,
    waterSavedLiters: 300,
    recycledKg: 25,
  },
  badges: ['Mestre da Reciclagem', 'Líder Comunitário', 'Amigo das Árvores'],
};

export const MOCK_CHALLENGES: Challenge[] = [
  { id: 'c1', title: 'Faça compostagem por uma semana', description: 'Transforme seus resíduos orgânicos em adubo.', pillar: Pillar.EnvironmentalManagement, ecoCoins: 50, isCompleted: true },
  { id: 'c2', title: 'Descarte 1 litro de óleo de cozinha', description: 'Leve seu óleo usado a um ponto de coleta.', pillar: Pillar.EnvironmentalManagement, ecoCoins: 30, isCompleted: false },
  { id: 'c3', title: 'Tome um banho de 5 min por 3 dias', description: 'Economize água e energia.', pillar: Pillar.EnergyEfficiency, ecoCoins: 40, isCompleted: false },
  { id: 'c4', title: 'Vá de bike ao trabalho 1x na semana', description: 'Reduza sua pegada de carbono e exercite-se.', pillar: Pillar.UrbanPlanning, ecoCoins: 60, isCompleted: true },
  { id: 'c5', title: 'Compre em 1 comércio local esta semana', description: 'Apoie a economia do seu bairro.', pillar: Pillar.SustainableEconomy, ecoCoins: 35, isCompleted: false },
  { id: 'c6', title: 'Participe de um mutirão de limpeza', description: 'Ajude a deixar seu bairro mais bonito.', pillar: Pillar.SocialGovernance, ecoCoins: 100, isCompleted: false },
  { id: 'c7', title: 'Desligue os aparelhos em standby', description: 'Economize energia desligando completamente os eletrônicos.', pillar: Pillar.EnergyEfficiency, ecoCoins: 25, isCompleted: true },
];

export const MOCK_MAP_POINTS: MapPoint[] = [
  { id: 'p1', name: 'Ponto de Coleta de Eletrônicos', type: MapPointType.Recycling, position: { top: '20%', left: '30%' }, details: 'Coleta de pilhas, baterias e pequenos eletrônicos.' },
  { id: 'p2', name: 'Horta Comunitária da Praça', type: MapPointType.GreenArea, position: { top: '40%', left: '60%' }, details: 'Participe do cultivo de hortaliças para a comunidade.' },
  { id: 'p3', name: 'Bicicletário Estação Central', type: MapPointType.Energy, position: { top: '75%', left: '25%' }, details: 'Estacione sua bicicleta com segurança.' },
  { id: 'p4', name: 'Feira Orgânica Semanal', type: MapPointType.LocalEconomy, position: { top: '50%', left: '15%' }, details: 'Produtos frescos e locais todos os sábados.' },
  { id: 'p5', name: 'Alerta: Descarte Irregular', type: MapPointType.Alert, position: { top: '60%', left: '80%' }, details: 'Acúmulo de entulho em terreno baldio. Reportado há 2 dias.' },
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
    { id: 'post1', author: 'Carlos Pereira', authorAvatar: 'https://picsum.photos/seed/ecovizinho2/40/40', content: 'Pessoal, alguém tem dicas de como começar uma composteira em apartamento?', timestamp: '2h atrás' },
    { id: 'post2', author: 'Juliana Costa', authorAvatar: 'https://picsum.photos/seed/ecovizinha3/40/40', content: 'A feira orgânica esse fim de semana estava ótima! Recomendo as geleias da barraca "Sabor da Terra".', timestamp: '5h atrás' },
    { id: 'post3', author: 'Marcos Lima', authorAvatar: 'https://picsum.photos/seed/ecovizinho4/40/40', content: 'Notei que a iluminação da Praça das Flores está com algumas lâmpadas queimadas. Alguém sabe como reportar à prefeitura?', timestamp: '1 dia atrás' },
];

export const MOCK_MUTIROES: Mutirao[] = [
    { id: 'm1', title: 'Mutirão de Limpeza do Córrego Limpo', date: 'Sábado, 28/09, 9h', location: 'Início na Ponte da Av. Principal', participants: 12, description: 'Vamos juntos remover o lixo das margens do nosso córrego. Traga luvas e sacos de lixo!' },
    { id: 'm2', title: 'Plantio de Árvores na Praça Central', date: 'Domingo, 29/09, 10h', location: 'Praça Central', participants: 8, description: 'Recebemos 20 mudas de ipês e queremos deixar nossa praça mais verde. Venha ajudar!' },
];

export const PILLAR_COLORS: Record<Pillar, string> = {
    [Pillar.EnvironmentalManagement]: 'text-green-600',
    [Pillar.EnergyEfficiency]: 'text-blue-600',
    [Pillar.UrbanPlanning]: 'text-yellow-600',
    [Pillar.SustainableEconomy]: 'text-orange-600',
    [Pillar.SocialGovernance]: 'text-purple-600',
};

export const PILLAR_BG_COLORS: Record<Pillar, string> = {
    [Pillar.EnvironmentalManagement]: 'bg-green-100',
    [Pillar.EnergyEfficiency]: 'bg-blue-100',
    [Pillar.UrbanPlanning]: 'bg-yellow-100',
    [Pillar.SustainableEconomy]: 'bg-orange-100',
    [Pillar.SocialGovernance]: 'bg-purple-100',
};
