import { Shrine, GameItem, Quest, KorokSeed, MapRegion, Memory } from '../types';
import { ALL_KOROKS as KOROK_LIST } from './korokData';

export const ALL_KOROKS = KOROK_LIST;

export const ALL_SHRINES: Shrine[] = [
    // Great Plateau (4)
    { id: 'sh-1', name: 'Oman Au', region: 'Grande Planalto', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-2', name: 'Ja Baij', region: 'Grande Planalto', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-3', name: 'Keh Namut', region: 'Grande Planalto', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-4', name: 'Owa Daim', region: 'Grande Planalto', completed: false, hasCoffer: false, type: 'Comum' },

    // Dueling Peaks (9)
    { id: 'sh-5', name: 'Bosh Kala', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-6', name: 'Ha Dahamar', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-7', name: 'Hila Rao', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-8', name: 'Ree Dahee', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-9', name: 'Shee Vaneer', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-10', name: 'Shee Venath', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-11', name: 'Ta\'loh Naeg', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-12', name: 'Toto Sah', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-13', name: 'Lakna Rokee', region: 'Picos Gêmeos', completed: false, hasCoffer: false, type: 'Bênção' },

    // Hateno (7)
    { id: 'sh-14', name: 'Myahm Agana', region: 'Necluda', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-15', name: 'Kam Urog', region: 'Necluda', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-16', name: 'Dow Na\'eh', region: 'Necluda', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-17', name: 'Mezza Lo', region: 'Necluda', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-18', name: 'Chaas Qeta', region: 'Necluda', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-19', name: 'Tahno O\'ah', region: 'Necluda', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-20', name: 'Jitan Sa\'mi', region: 'Necluda', completed: false, hasCoffer: false, type: 'Bênção' },

    // Lanayru (9)
    { id: 'sh-21', name: 'Daka Tuss', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-22', name: 'Rucco Maag', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-23', name: 'Kaya Wan', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-24', name: 'Sheh Rata', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-25', name: 'Ne\'ez Yohma', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-26', name: 'Soh Kofi', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-27', name: 'Dagah Keek', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-28', name: 'Shai Yota', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-29', name: 'Kah Mael', region: 'Lanayru', completed: false, hasCoffer: false, type: 'Comum' },

    // Woodland (8)
    { id: 'sh-30', name: 'Keo Ruug', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-31', name: 'Daag Chokah', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-32', name: 'Mirro Shaz', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-33', name: 'Ketoh Wawai', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-34', name: 'Rona Kachta', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-35', name: 'Kuhn Sidajj', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-36', name: 'Maag Halan', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-37', name: 'Monya Toma', region: 'Grande Floresta de Hyrule', completed: false, hasCoffer: false, type: 'Comum' },

    // Central (8)
    { id: 'sh-38', name: 'Wahgo Katta', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-39', name: 'Rota Ooh', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-40', name: 'Kaam Ya\'tak', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-41', name: 'Katah Chuki', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-42', name: 'Noya Neha', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-43', name: 'Dah Kaso', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-44', name: 'Namika Ozz', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-45', name: 'Saas Ko\'sah', region: 'Hyrule Central', completed: false, hasCoffer: false, type: 'Teste de Força' },

    // Lake (6)
    { id: 'sh-46', name: 'Ya Naga', region: 'Lago', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-47', name: 'Ka\'o Makagh', region: 'Lago', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-48', name: 'Pumaag Nitae', region: 'Lago', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-49', name: 'Shae Katha', region: 'Lago', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-50', name: 'Ishto Soh', region: 'Lago', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-51', name: 'Shoqa Tatone', region: 'Lago', completed: false, hasCoffer: false, type: 'Teste de Força' },

    // Faron (8)
    { id: 'sh-52', name: 'Shai Utoh', region: 'Faron', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-53', name: 'Muwo Jeem', region: 'Faron', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-54', name: 'Yah Rin', region: 'Faron', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-55', name: 'Kah Yah', region: 'Faron', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-56', name: 'Korgu Chideh', region: 'Faron', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-57', name: 'Shoda Sah', region: 'Faron', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-58', name: 'Tawa Jinn', region: 'Faron', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-59', name: 'Qukah Nata', region: 'Faron', completed: false, hasCoffer: false, type: 'Bênção' },

    // Eldin (9)
    { id: 'sh-60', name: 'Mo\'a Keet', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-61', name: 'Sah Dahaj', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-62', name: 'Qua Raym', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-63', name: 'Shae Mo\'sah', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-64', name: 'Shora Hah', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-65', name: 'Daqa Koh', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-66', name: 'Tah Muhl', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-67', name: 'Kayra Mah', region: 'Eldin', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-68', name: 'Gorae Torr', region: 'Eldin', completed: false, hasCoffer: false, type: 'Bênção' },

    // Akkala (8)
    { id: 'sh-69', name: 'Katosa Aug', region: 'Akkala', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-70', name: 'Dah Hesho', region: 'Akkala', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-71', name: 'Ze Kasho', region: 'Akkala', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-72', name: 'Tutsuwa Nima', region: 'Akkala', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-73', name: 'Ke\'nai Shakah', region: 'Akkala', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-74', name: 'Tu Ka\'loh', region: 'Akkala', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-75', name: 'Ritaag Zumo', region: 'Akkala', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-76', name: 'Zuna Kai', region: 'Akkala', completed: false, hasCoffer: false, type: 'Bênção' },

    // Hebra (13)
    { id: 'sh-77', name: 'Rin Oyaa', region: 'Hebra', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-78', name: 'Sha Gehma', region: 'Hebra', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-79', name: 'Hia Miu', region: 'Hebra', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-80', name: 'Mozo Shenno', region: 'Hebra', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-81', name: 'Shada Naw', region: 'Hebra', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-82', name: 'Goma Asaagh', region: 'Hebra', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-83', name: 'Maka Rah', region: 'Hebra', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-84', name: 'Dunba Taag', region: 'Hebra', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-85', name: 'Gee Ha\'rah', region: 'Hebra', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-86', name: 'Lanno Kooh', region: 'Hebra', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-87', name: 'Rok Uwog', region: 'Hebra', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-88', name: 'Qaza Tokki', region: 'Hebra', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-89', name: 'To Quomo', region: 'Hebra', completed: false, hasCoffer: false, type: 'Bênção' },

    // Tabantha (6)
    { id: 'sh-90', name: 'Akh Va\'quot', region: 'Tabantha', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-91', name: 'Shae Loya', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Comum' }, // Noted in multiple lists
    { id: 'sh-92', name: 'Bareeda Naag', region: 'Tabantha', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-93', name: 'Tena Ko\'sah', region: 'Tabantha', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-94', name: 'Kah Okeo', region: 'Tabantha', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-95', name: 'Voo Lota', region: 'Tabantha', completed: false, hasCoffer: false, type: 'Comum' },

    // Ridgeland (7)
    { id: 'sh-96', name: 'Mogg Latan', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-97', name: 'Zalta Wa', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-98', name: 'Maag No\'rah', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-99', name: 'Toh Yahsa', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-100', name: 'Sheem Dagoze', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-101', name: 'Mijah Rokee', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-102', name: 'Kee Dafuina', region: 'Ridgeland', completed: false, hasCoffer: false, type: 'Comum' },

    // Gerudo Desert (12 - Wasteland Tower)
    { id: 'sh-103', name: 'Daqo Chisay', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-104', name: 'Jee Noh', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-105', name: 'Kay Noh', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-106', name: 'Dako Tah', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-107', name: 'Tho Kayu', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-108', name: 'Hawa Koth', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-109', name: 'Dila Maag', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-110', name: 'Raqa Zunzo', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-111', name: 'Kema Zoos', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-112', name: 'Sumua Neh', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-113', name: 'Korsh O\'hu', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-114', name: 'Misae Suma', region: 'Deserto Gerudo', completed: false, hasCoffer: false, type: 'Bênção' },

    // Gerudo Highlands (7)
    { id: 'sh-115', name: 'Kuh Takkar', region: 'Terras Altas Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-116', name: 'Sasa Kai', region: 'Terras Altas Gerudo', completed: false, hasCoffer: false, type: 'Teste de Força' },
    { id: 'sh-117', name: 'Sho Dantu', region: 'Terras Altas Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-118', name: 'Joloo Nah', region: 'Terras Altas Gerudo', completed: false, hasCoffer: false, type: 'Comum' },
    { id: 'sh-119', name: 'Keeha Yoog', region: 'Terras Altas Gerudo', completed: false, hasCoffer: false, type: 'Bênção' },
    { id: 'sh-120', name: 'Kema Kosassa', region: 'Terras Altas Gerudo', completed: false, hasCoffer: false, type: 'Teste de Força' },
];

export const ALL_ITEMS: GameItem[] = [
    // Weapons
    { id: 'it-1', name: 'Master Sword', category: 'Arma', location: 'Floresta Korok', collected: false },
    { id: 'it-2', name: 'Hylian Shield', category: 'Escudo', location: 'Prisões do Castelo', collected: false },
    { id: 'it-w1', name: 'Espada de Savage Lynel', category: 'Arma', location: 'Lynels Brancos', collected: false },
    { id: 'it-w2', name: 'Great Flameblade', category: 'Arma', location: 'Coliseum Ruins', collected: false },

    // Bows
    { id: 'it-b1', name: 'Savage Lynel Bow', category: 'Arco', location: 'Lynels Brancos', collected: false },
    { id: 'it-b2', name: 'Great Eagle Bow', category: 'Arco', location: 'Vila Rito', collected: false },

    // Armor Sets
    { id: 'it-3', name: 'Capuz Hylian', category: 'Armadura', location: 'Vila Hateno', collected: false },
    { id: 'it-4', name: 'Túnica Hylian', category: 'Armadura', location: 'Vila Hateno', collected: false },
    { id: 'it-5', name: 'Calças Hylian', category: 'Armadura', location: 'Vila Hateno', collected: false },

    { id: 'it-6', name: 'Capacete de Soldado', category: 'Armadura', location: 'Vila Hateno', collected: false },
    { id: 'it-7', name: 'Armadura de Soldado', category: 'Armadura', location: 'Vila Hateno', collected: false },
    { id: 'it-8', name: 'Grevas de Soldado', category: 'Armadura', location: 'Vila Hateno', collected: false },

    { id: 'it-9', name: 'Máscara Zora', category: 'Armadura', location: 'Lago Toto', collected: false },
    { id: 'it-10', name: 'Armadura Zora', category: 'Armadura', location: 'Domínio Zora', collected: false },
    { id: 'it-11', name: 'Grevas Zora', category: 'Armadura', location: 'Pântano de Lanayru', collected: false },

    { id: 'it-12', name: 'Bandana de Escalada', category: 'Armadura', location: 'Picos Gêmeos', collected: false },
    { id: 'it-13', name: 'Traje de Escalada', category: 'Armadura', location: 'Necluda', collected: false },
    { id: 'it-14', name: 'Botas de Escalada', category: 'Armadura', location: 'Planície de Hyrule', collected: false },

    { id: 'it-15', name: 'Elmo de Bárbaro', category: 'Armadura', location: 'Labirinto de Akkala', collected: false },
    { id: 'it-16', name: 'Armadura de Bárbaro', category: 'Armadura', location: 'Labirinto de Necluda', collected: false },
    { id: 'it-17', name: 'Calças de Bárbaro', category: 'Armadura', location: 'Labirinto de Hebra', collected: false },

    { id: 'it-18', name: 'Ancient Helm', category: 'Armadura', location: 'Laboratório de Akkala', collected: false },
    { id: 'it-19', name: 'Ancient Cuirass', category: 'Armadura', location: 'Laboratório de Akkala', collected: false },
    { id: 'it-20', name: 'Ancient Greaves', category: 'Armadura', location: 'Laboratório de Akkala', collected: false },
];

export const ALL_QUESTS: Quest[] = [
    // Missões Principais
    { id: 'q-1', title: 'Siga a Pedra Guia', type: 'Main', description: 'Ative a primeira torre no Grande Planalto.', location: 'Grande Planalto', completed: false },
    { id: 'q-2', title: 'O Rei Isolado', type: 'Main', description: 'Consiga o Paraglider do Rei de Hyrule.', location: 'Grande Planalto', completed: false },
    { id: 'q-3', title: 'A Caminho de Kakariko', type: 'Main', description: 'Encontre a Impa na Vila Kakariko.', location: 'Vila Kakariko', completed: false },
    { id: 'q-4', title: 'Libertação das Bestas Divinas', type: 'Main', description: 'Ajude as quatro tribos e derrote as Blights.', location: 'Toda Hyrule', completed: false },
    { id: 'q-5', title: 'Memórias Perdidas', type: 'Main', description: 'Recupere todas as 13 memórias fotográficas.', location: 'Toda Hyrule', completed: false },
    { id: 'q-6', title: 'A Espada do Herói', type: 'Main', description: 'Obtenha a Master Sword na Floresta Perdida.', location: 'Grande Floresta de Hyrule', completed: false },
    { id: 'q-7', title: 'Derrote Ganon', type: 'Main', description: 'Invada o castelo e destrua a Calamidade.', location: 'Castelo de Hyrule', completed: false },

    // Missões DLC
    { id: 'q-d1', title: 'Trial of the Sword', type: 'DLC', description: 'Supere os desafios para despertar o poder da Master Sword.', location: 'Floresta Korok', completed: false },
    { id: 'q-d2', title: 'The Champions\' Ballad', type: 'DLC', description: 'Siga os passos dos Campeões e obtenha o Master Cycle Zero.', location: 'Grande Planalto', completed: false },

    // Missões Secundárias (Side Quests)
    { id: 'q-s1', title: 'Expansão da Casa', type: 'Side', description: 'Compre e decore sua própria casa na Vila Hateno.', location: 'Vila Hateno', completed: false },
    { id: 'q-s2', title: 'Tarrey Town (Fundação)', type: 'Side', description: 'Ajude Hudson a construir uma nova vila do zero.', location: 'Akkala', completed: false },
    { id: 'q-s3', title: 'O Tesouro de Misko', type: 'Side', description: 'Encontre os lendários tesouros escondidos pelo bandido Misko.', location: 'Picos Gêmeos', completed: false },
    { id: 'q-s4', title: 'O Conhecedor de Armas', type: 'Side', description: 'Mostre ao garoto Neb as armas específicas que ele deseja ver.', location: 'Vila Hateno', completed: false },
    { id: 'q-s5', title: 'A Gift for My Beloved', type: 'Side', description: 'Ajude Manny a descobrir o que Prima gosta.', location: 'Vila Hateno', completed: false },
    { id: 'q-s6', title: 'Ladrões de Ovelhas', type: 'Side', description: 'Derrote os monstros que roubam ovelhas.', location: 'Vila Hateno', completed: false },
    { id: 'q-s7', title: 'A Barganha da Estátua', type: 'Side', description: 'Recupere seu receptáculo da estátua maligna.', location: 'Vila Hateno', completed: false },
    { id: 'q-s8', title: 'Slated for Upgrades', type: 'Side', description: 'Melhore as runas do seu Sheikah Slate com Purah.', location: 'Laboratório Hateno', completed: false },
    { id: 'q-s9', title: 'The Hero\'s Cache', type: 'Side', description: 'Encontre o tesouro escondido seguindo as pistas de Kass.', location: 'Baía de Kitano', completed: false },
    { id: 'q-s10', title: 'A Shady Customer', type: 'Side', description: 'Encontre Kilton e sua loja Fang and Bone.', location: 'Lago Calavera', completed: false },
    { id: 'q-s11', title: 'Little Girl\'s Big Request', type: 'Side', description: 'Traga libélulas diferentes para Jana.', location: 'Estábulo Akkala Sul', completed: false },
    { id: 'q-s12', title: 'The Incomplete Masterpiece', type: 'Side', description: 'Ajude Pikango a encontrar a Grande Fonte de Fada.', location: 'Vila Kakariko', completed: false },
    { id: 'q-s13', title: 'Missing in Action', type: 'Side', description: 'Resgate os amigos de Sesami no Cânion Gerudo.', location: 'Cânion Gerudo', completed: false },
    { id: 'q-s14', title: 'Royal Guard\'s Gear', type: 'Side', description: 'Encontre equipamentos da Guarda Real no Castelo.', location: 'Estábulo do Rio', completed: false },
    { id: 'q-s15', title: 'A Rare Find', type: 'Side', description: 'Traga carne gourmet para o viajante faminto.', location: 'Estábulo Outskirt', completed: false },
    { id: 'q-s16', title: 'The Giant of Eludin', type: 'Side', description: 'Derrote o Hinox gigante na região de Eldin.', location: 'Eldin', completed: false },
    { id: 'q-s17', title: 'Diving Is Beauty!', type: 'Side', description: 'Mostre suas habilidades de mergulho para Gruve.', location: 'Domínio Zora', completed: false },
    { id: 'q-s18', title: 'Fireproof Lizard Hunt', type: 'Side', description: 'Capture 10 lagartos à prova de fogo.', location: 'Mina do Sul', completed: false },
    { id: 'q-s19', title: 'Balloon Flight', type: 'Side', description: 'Faça balões de Octo flutuarem para Shai.', location: 'Estábulo Woodland', completed: false },
    { id: 'q-s20', title: 'Luminous Stone Gathering', type: 'Side', description: 'Traga 10 pedras luminosas para Ledo.', location: 'Domínio Zora', completed: false },
    { id: 'q-s21', title: 'The Eighth Heroine', type: 'Side', description: 'Fotografe a estátua da oitava heroína nas montanhas.', location: 'Gerudo', completed: false },
    { id: 'q-s22', title: 'The Forgotten Sword', type: 'Side', description: 'Encontre a espada da oitava heroína no topo das montanhas.', location: 'Gerudo', completed: false },
    { id: 'q-s23', title: 'Tools of the Trade', type: 'Side', description: 'Traga 10 pedaços de Flint para Isha.', location: 'Cidade Gerudo', completed: false },
    { id: 'q-s24', title: 'The Thunder Helm', type: 'Side', description: 'Ganhe a confiança das Gerudo para usar o elmo sagrado.', location: 'Cidade Gerudo', completed: false },
    { id: 'q-s25', title: 'Medicinal Molduga', type: 'Side', description: 'Traga o coração de um Molduga para curar o marido de Malena.', location: 'Cidade Gerudo', completed: false },
    { id: 'q-s26', title: 'The Search for Barta', type: 'Side', description: 'Encontre Barta que se perdeu nas Areias de Gerudo.', location: 'Cidade Gerudo', completed: false },
    { id: 'q-s27', title: 'The Mystery Polluter', type: 'Side', description: 'Descubra quem está poluindo a água da cidade.', location: 'Cidade Gerudo', completed: false },
    { id: 'q-s28', title: 'The Secret Club\'s Secret', type: 'Side', description: 'Descubra a senha secreta para entrar na loja de roupas.', location: 'Cidade Gerudo', completed: false },
    { id: 'q-s29', title: 'The Apple of My Eye', type: 'Side', description: 'Traga uma maçã assada para a esposa de Juney.', location: 'Vila Rito', completed: false },
    { id: 'q-s30', title: 'The Spark of Romance', type: 'Side', description: 'Traga Flint para Jini começar um fogo.', location: 'Vila Rito', completed: false },
    { id: 'q-s31', title: 'Face the Frost Talus', type: 'Side', description: 'Derrote o Frost Talus no Vale Gisa.', location: 'Vila Rito', completed: false },
    { id: 'q-s32', title: 'Curry for What Ails You', type: 'Side', description: 'Traga Goron Spice para Lester no Estábulo Rito.', location: 'Estábulo Rito', completed: false },
    { id: 'q-s33', title: 'Find the Fairy Fountain', type: 'Side', description: 'Fotografe a Fonte da Fada para Pikango.', location: 'Vila Kakariko', completed: false },
    { id: 'q-s34', title: 'Flown the Coop', type: 'Side', description: 'Encontre os Cuccos perdidos de Cado.', location: 'Vila Kakariko', completed: false },
    { id: 'q-s35', title: 'By Firefly\'s Light', type: 'Side', description: 'Solte pirilampos na casa de Lasli à noite.', location: 'Vila Kakariko', completed: false },
    { id: 'q-s36', title: 'Playtime with Cottla', type: 'Side', description: 'Brinque de esconde-esconde ou pega-pega com Cottla.', location: 'Vila Kakariko', completed: false },
    { id: 'q-s37', title: 'Koko\'s Specialty', type: 'Side', description: 'Ajude Koko a encontrar ingredientes para suas receitas.', location: 'Vila Kakariko', completed: false },
    { id: 'q-s38', title: 'Arrows of Burning Heat', type: 'Side', description: 'Acenda as tochas na loja de Rola.', location: 'Vila Kakariko', completed: false },
    { id: 'q-s39', title: 'Frog Catching', type: 'Side', description: 'Traga sapos para Tumane.', location: 'Domínio Zora', completed: false },
    { id: 'q-s40', title: 'The Giant Horse', type: 'Side', description: 'Capture o cavalo gigante para Straia.', location: 'Faron', completed: false },
    { id: 'q-s41', title: 'Horseback Hurdles', type: 'Side', description: 'Complete a prova de obstáculos a cavalo.', location: 'Faron', completed: false },

    // Missões de Santuário (Shrine Quests)
    { id: 'q-sq1', title: 'A Estátua Amaldiçoada', type: 'Shrine', description: 'Atire no olho da estátua que brilha à noite.', location: 'Necluda', completed: false },
    { id: 'q-sq2', title: 'O Teste da Tempestade', type: 'Shrine', description: 'Atraia um raio para destruir o monte de pedras.', location: 'Faron', completed: false },
    { id: 'q-sq3', title: 'O Labirinto da Ilha', type: 'Shrine', description: 'Navegue pelo labirinto de Akkala para encontrar o santuário.', location: 'Akkala', completed: false },
];

export const ALL_MEMORIES: Memory[] = [
    { id: 'm-1', name: 'Cerimônia de Posse', location: 'Ruínas do Alpendre Sagrado', description: 'Zelda nomeia Link como seu cavaleiro protetor.', found: false, coordinates: [-150, 20], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/4/4c/BotW_Subdued_Ceremony.png/revision/latest' },
    { id: 'm-2', name: 'Resolução e Dor', location: 'Lago Kolomo', description: 'Zelda expressa suas dúvidas sobre despertar seu poder.', found: false, coordinates: [-180, -30], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/d/dd/BotW_Resolve_and_Grief.png/revision/latest' },
    { id: 'm-3', name: 'Rancor de Zelda', location: 'Colunas Antigas', description: 'Zelda confronta Link sobre segui-la por toda parte.', found: false, coordinates: [-120, -180], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/f/f2/BotW_Zelda%27s_Resentment.png/revision/latest' },
    { id: 'm-4', name: 'Lâminas dos Yiga', location: 'Bazar Kara Kara', description: 'Link salva Zelda de um ataque do Clã Yiga.', found: false, coordinates: [-280, -150], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/2/23/BotW_Blades_of_the_Yiga.png/revision/latest' },
    { id: 'm-5', name: 'Uma Premonição', location: 'Cânion Eldin', description: 'Zelda observa o aumento da atividade dos monstros.', found: false, coordinates: [180, 150], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/a/a7/BotW_A_Premonition.png/revision/latest' },
    { id: 'm-6', name: 'Princesa Silenciosa', location: 'Planície Irch', description: 'Zelda mostra a Link uma flor rara.', found: false, coordinates: [20, 100], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/1/1e/BotW_Silent_Princess.png/revision/latest' },
    { id: 'm-7', name: 'Abrigo da Tempestade', location: 'Necluda Ocidental', description: 'Zelda fala sobre o destino de Link como o herói.', found: false, coordinates: [-180, 80], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/f/f1/BotW_Shelter_from_the_Storm.png/revision/latest' },
    { id: 'm-8', name: 'Pai e Filha', location: 'Castelo de Hyrule', description: 'O Rei Rhoam repreende Zelda por suas pesquisas.', found: false, coordinates: [-50, 10], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/0/06/BotW_Father_and_Daughter.png/revision/latest' },
    { id: 'm-9', name: 'Santuário', location: 'Fonte do Poder', description: 'Zelda reza para despertar seu poder de selamento.', found: false, coordinates: [150, 280], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/7/70/BotW_Slumbering_Power.png/revision/latest' },
    { id: 'm-10', name: 'Retorno da Calamidade', location: 'Ruínas do Parque Sanidin', description: 'A Calamidade desperta durante o retorno de Zelda.', found: false, coordinates: [-100, -120], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/2/2d/BotW_To_Mount_Lanayru.png/revision/latest' },
    { id: 'm-11', name: 'Desespero', location: 'Alameda de Lanayru', description: 'Os Campeões e Zelda fogem do Castelo de Hyrule.', found: false, coordinates: [-30, 200], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/1/1c/BotW_Return_of_Calamity_Ganon.png/revision/latest' },
    { id: 'm-12', name: 'Despertar de Zelda', location: 'Pântano Ash', description: 'O poder de Zelda finalmente desperta para salvar Link.', found: false, coordinates: [-250, 150], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/3/30/BotW_Despair.png/revision/latest' },
    { id: 'm-13', name: 'A Espada Mestra', location: 'Floresta Korok', description: 'A mensagem final de Zelda entregue à Árvore Deku.', found: false, coordinates: [120, 20], image: 'https://static.wikia.nocookie.net/zelda_gamepedia_en/images/7/73/BotW_Zelda%27s_Awakening.png/revision/latest' },
];


export const REGIONS: MapRegion[] = [
    { id: 'gp', name: 'Grande Planalto', shrines: 4, koroks: 18, towers: true },
    { id: 'du', name: 'Picos Gêmeos', shrines: 9, koroks: 53, towers: true },
    { id: 'ne', name: 'Necluda', shrines: 11, koroks: 68, towers: true },
    { id: 'la', name: 'Lanayru', shrines: 9, koroks: 62, towers: true },
    { id: 'el', name: 'Eldin', shrines: 9, koroks: 45, towers: true },
    { id: 'ak', name: 'Akkala', shrines: 8, koroks: 61, towers: true },
    { id: 'he', name: 'Hebra', shrines: 13, koroks: 73, towers: true },
    { id: 'ge', name: 'Gerudo', shrines: 12, koroks: 36, towers: true },
    { id: 'wa', name: 'Wasteland', shrines: 12, koroks: 71, towers: true },
    { id: 'fa', name: 'Faron', shrines: 8, koroks: 56, towers: true },
    { id: 'ce', name: 'Hyrule Central', shrines: 8, koroks: 113, towers: true },
    { id: 'wo', name: 'Grande Floresta de Hyrule', shrines: 8, koroks: 35, towers: true },
    { id: 'ri', name: 'Ridgeland', shrines: 7, koroks: 80, towers: true },
    { id: 'ta', name: 'Tabantha', shrines: 6, koroks: 37, towers: true },
    { id: 'lk', name: 'Lago', shrines: 6, koroks: 92, towers: true },
];
