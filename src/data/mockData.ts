export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text?: string;
  media?: {
    type: 'image' | 'video' | 'audio';
    url: string;
  };
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

export interface Chat {
  id: string;
  participants: User[];
  messages: Message[];
  unreadCount: number;
  isGroup: boolean;
  groupName?: string;
  groupAvatar?: string;
}

export interface Call {
  id: string;
  caller: User;
  receivers: User[];
  type: 'audio' | 'video';
  status: 'ongoing' | 'missed' | 'completed';
  duration?: number;
  timestamp: string;
}

export interface Story {
  id: string;
  userId: string;
  media: {
    type: 'image' | 'video';
    url: string;
  };
  viewedBy: string[];
  timestamp: string;
  expiresAt: string;
}

// Utilisateurs mockés
export const users: User[] = [
  {
    id: '1',
    name: 'Thomas Dubois',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    status: 'online',
  },
  {
    id: '2',
    name: 'Émilie Martin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    status: 'online',
  },
  {
    id: '3',
    name: 'Antoine Girard',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    status: 'away',
    lastSeen: '11:20',
  },
  {
    id: '4',
    name: 'Sophie Laurent',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    status: 'offline',
    lastSeen: 'Hier',
  },
  {
    id: '5',
    name: 'Marc Dupont',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    status: 'online',
  },
  {
    id: '6',
    name: 'Projet NestJS',
    avatar: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    status: 'online',
  },
];

// Conversations mockées
export const chats: Chat[] = [
  {
    id: '1',
    participants: [users[0], users[1]],
    isGroup: false,
    unreadCount: 2,
    messages: [
      {
        id: '101',
        senderId: '2',
        text: 'Salut Thomas, comment avance le développement de la fonctionnalité d\'authentification ?',
        timestamp: '10:30',
        status: 'read',
      },
      {
        id: '102',
        senderId: '1',
        text: 'Bonjour Émilie ! J\'ai terminé l\'intégration avec Google Auth hier soir, je travaille maintenant sur la vérification par SMS.',
        timestamp: '10:32',
        status: 'read',
      },
      {
        id: '103',
        senderId: '2',
        text: 'Super ! Est-ce que tu peux m\'envoyer le code pour que je puisse l\'examiner ?',
        timestamp: '10:33',
        status: 'delivered',
      },
      {
        id: '104',
        senderId: '1',
        text: 'Bien sûr, je te l\'envoie d\'ici la fin de journée avec la documentation.',
        timestamp: '10:35',
        status: 'delivered',
      },
    ],
  },
  {
    id: '2',
    participants: [users[0], users[2]],
    isGroup: false,
    unreadCount: 0,
    messages: [
      {
        id: '201',
        senderId: '1',
        text: 'Antoine, as-tu terminé l\'intégration de Socket.io pour les appels vidéo ?',
        timestamp: '09:45',
        status: 'read',
      },
      {
        id: '202',
        senderId: '3',
        text: 'Oui, c\'est fait ! J\'ai aussi ajouté la fonctionnalité de transition entre appels audio et vidéo.',
        timestamp: '09:47',
        status: 'read',
      },
      {
        id: '203',
        senderId: '3',
        media: {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        },
        timestamp: '09:48',
        status: 'read',
      },
      {
        id: '204',
        senderId: '1',
        text: 'Parfait ! Je vais tester ça aujourd\'hui.',
        timestamp: '09:50',
        status: 'read',
      },
    ],
  },
  {
    id: '3',
    participants: [users[0], users[1], users[2], users[3], users[4]],
    isGroup: true,
    groupName: 'Équipe Dev Flutter',
    groupAvatar: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    unreadCount: 5,
    messages: [
      {
        id: '301',
        senderId: '4',
        text: 'Bonjour tout le monde ! J\'ai mis à jour notre roadmap pour le trimestre.',
        timestamp: '08:30',
        status: 'read',
      },
      {
        id: '302',
        senderId: '5',
        text: 'Super, merci Sophie ! Est-ce qu\'on peut prévoir une réunion pour en discuter ?',
        timestamp: '08:35',
        status: 'read',
      },
      {
        id: '303',
        senderId: '2',
        text: 'Je suis disponible demain matin si ça vous convient.',
        timestamp: '08:37',
        status: 'read',
      },
      {
        id: '304',
        senderId: '3',
        media: {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        },
        timestamp: '08:40',
        status: 'read',
      },
      {
        id: '305',
        senderId: '3',
        text: 'Voici le schéma de la base de données que j\'ai conçu pour MongoDB.',
        timestamp: '08:40',
        status: 'read',
      },
    ],
  },
  {
    id: '4',
    participants: [users[0], users[5]],
    isGroup: true,
    groupName: 'Projet NestJS',
    groupAvatar: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    unreadCount: 0,
    messages: [
      {
        id: '401',
        senderId: '5',
        text: 'Comment avance l\'intégration avec Fastify ?',
        timestamp: 'Hier',
        status: 'read',
      },
      {
        id: '402',
        senderId: '1',
        text: 'Nous avons résolu les problèmes de performance. Le serveur est maintenant 30% plus rapide !',
        timestamp: 'Hier',
        status: 'read',
      },
      {
        id: '403',
        senderId: '5',
        text: 'Génial ! Et pour Redis ?',
        timestamp: 'Hier',
        status: 'read',
      },
      {
        id: '404',
        senderId: '1',
        text: 'L\'intégration est terminée. Nous l\'utilisons maintenant pour la gestion des sessions et le cache.',
        timestamp: 'Hier',
        status: 'read',
      },
    ],
  },
];

// Appels mockés
export const calls: Call[] = [
  {
    id: '1',
    caller: users[1],
    receivers: [users[0]],
    type: 'video',
    status: 'completed',
    duration: 482, // en secondes
    timestamp: '10:15',
  },
  {
    id: '2',
    caller: users[2],
    receivers: [users[0]],
    type: 'audio',
    status: 'missed',
    timestamp: 'Hier',
  },
  {
    id: '3',
    caller: users[0],
    receivers: [users[1], users[2], users[3]],
    type: 'video',
    status: 'completed',
    duration: 1230, // en secondes
    timestamp: 'Lundi',
  },
];

// Stories mockées
export const stories: Story[] = [
  {
    id: '1',
    userId: '2',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1598986646512-9330bcc4c0dc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    viewedBy: ['1', '3'],
    timestamp: '09:00',
    expiresAt: '09:00 demain',
  },
  {
    id: '2',
    userId: '3',
    media: {
      type: 'video',
      url: 'https://images.unsplash.com/photo-1550439062-609e1531270e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    viewedBy: [],
    timestamp: '10:00',
    expiresAt: '10:00 demain',
  },
  {
    id: '3',
    userId: '5',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    viewedBy: ['1'],
    timestamp: '11:30',
    expiresAt: '11:30 demain',
  },
];

// Données statistiques mockées pour le dashboard
export const stats = {
  activeUsers: {
    today: 1250,
    weekly: [1100, 1150, 1200, 1180, 1250, 1300, 1250],
    growth: 14, // pourcentage de croissance cette semaine
  },
  messages: {
    today: 45678,
    weekly: [40000, 42500, 41000, 43000, 45678, 44000, 46000],
    growth: 8,
  },
  calls: {
    today: 890,
    weekly: [750, 800, 830, 860, 890, 870, 900],
    growth: 12,
    distribution: { audio: 65, video: 35 }, // pourcentage
  },
  stories: {
    today: 340,
    weekly: [280, 290, 300, 320, 340, 330, 350],
    growth: 18,
    viewRate: 78, // pourcentage moyen de visualisation
  },
  serverStatus: {
    cpu: 42, // pourcentage d'utilisation
    memory: 68, // pourcentage d'utilisation
    storage: 54, // pourcentage d'utilisation
    uptime: '99.98%',
  },
  topFeatures: [
    { name: 'Messagerie', usage: 85 },
    { name: 'Appels vidéo', usage: 62 },
    { name: 'Partage médias', usage: 58 },
    { name: 'Stories', usage: 45 },
    { name: 'Appels audio', usage: 40 },
  ],
};

export const recentActivities = [
  {
    id: '1',
    type: 'auth',
    description: 'Implémentation de Google Auth terminée',
    user: users[0],
    timestamp: 'Il y a 2 heures',
  },
  {
    id: '2',
    type: 'feature',
    description: 'Nouvelle fonctionnalité de transition entre appels audio et vidéo déployée',
    user: users[2],
    timestamp: 'Il y a 5 heures',
  },
  {
    id: '3',
    type: 'bug',
    description: 'Correction du problème de synchronisation des messages',
    user: users[1],
    timestamp: 'Hier',
  },
  {
    id: '4',
    type: 'server',
    description: 'Optimisation de la base de données MongoDB',
    user: users[4],
    timestamp: 'Hier',
  },
  {
    id: '5',
    type: 'feature',
    description: 'Intégration de Socket.io pour les chats en temps réel',
    user: users[3],
    timestamp: 'Il y a 2 jours',
  },
];
