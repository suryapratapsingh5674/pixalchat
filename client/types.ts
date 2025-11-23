export enum ViewState {
  LOGIN = 'LOGIN',
  CREATE_PROFILE = 'CREATE_PROFILE',
  DASHBOARD = 'DASHBOARD',
  PROFILE = 'PROFILE',
  SETTINGS = 'SETTINGS',
}

export interface User {
  id: string;
  name: string;
  handle: string;
  email?: string;
  avatar: string;
  status?: 'online' | 'offline';
  role?: string;
  bio?: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image';
  imageUrl?: string;
  isRead?: boolean;
}

export interface Chat {
  id: string;
  partner: User;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

// Initial Seed Data (Used when the database is empty)
export const INITIAL_USER: User = {
  id: 'u1',
  name: 'Jordan Lee',
  handle: '@jordanlee',
  email: 'jordan@pixelchat.com',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzRfmhV7kI0hQkd2Ig4x-_zmEmphqoHf_dEi8olSWDujx3jI29jIU_WgJtDYKourZarDQ_u7p0Hc4qV6SI1X7WjRRtCIS62B8GqBMD-SzDTXobHkzXQZP8ZfuOYVN_Tl9bbXMlcYSE8LfrQs7q2THB48YX4ag6b4aXhRgWu6YMRVR-h8Dm9UEPNERWPgg5G3ZpQgw6rtVGWGy1nDrbVmIVTP7MGutt6jiyizKPLjXYXamG7JTWR5FPke9S_dUJJo6rswsgn1HSO6UB',
  bio: 'Passionate about pixels and clean code. Building the future of communication.'
};

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'c1',
    partner: {
      id: 'p1',
      name: 'Jane Smith',
      handle: '@janesmith',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBc-vmz0Wcds3hWiG3GqM62-RcxJIKjoDYU7B1X9SEC0m_zwIDKkJQZb4LXWTBIJE0YHodJQSFaE0pBC9qBr3Yln3VqZbygPo9melAtuvnXhpL7cEo18TDNEJSAPbe1YllspY3giixciYyj0wg42kAlP5LxuOA3pZed8cYDDFIYg8PSZAxAQ0542_tzfIrDcsQ0C_YicqZCzDj4vtqL5S5_SkVAUk_OJZ66iZZwB5t4WBkZIy7w7DUi_rlFuFRo40bzuodVsB_q7SSO',
      status: 'online',
      role: 'Product Designer at PixelCo'
    },
    lastMessage: 'Perfect, 1 PM it is! I\'ll make a reservation.',
    lastMessageTime: '10:42 AM',
    unreadCount: 2,
    messages: [
      {
        id: 'm1',
        senderId: 'p1',
        content: 'Hey, are we still on for lunch? I was thinking about that new Italian place downtown.',
        timestamp: '10:40 AM',
        type: 'text'
      },
      {
        id: 'm2',
        senderId: 'u1',
        content: 'Absolutely! That sounds great. What time works for you? I\'m free after 1 PM.',
        timestamp: '10:41 AM',
        type: 'text'
      },
      {
        id: 'm3',
        senderId: 'p1',
        content: 'Perfect, 1 PM it is! I\'ll make a reservation. Here\'s their menu.',
        timestamp: '10:42 AM',
        type: 'text'
      },
      {
        id: 'm4',
        senderId: 'p1',
        content: '',
        timestamp: '10:42 AM',
        type: 'image',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3L64-RGkGiYLmW5pUC_8VN-rqucNNtSU7SA4uotc9T-QE_6gPVUZfCmr9xdmkbRINL7n4LHl7qIgFdPVE23wukkzxswVKEX3yCAN2pSvEV9634bOwZY9Pk6imrOZtfY1Jb_xDbE06qHA5h5x8OuaViWv0geocXUyoDDyk4v417qH5PYEF7zC-YXlnvTWXwwGgk7F5SCWe6dVkAjXkylVJlqkF19ToD5FlZJw57oOPrcC-XnSmaOF1kd0XQTbz-UKrt8yRuVzVYvWn'
      }
    ]
  },
  {
    id: 'c2',
    partner: {
      id: 'p2',
      name: 'Alex Johnson',
      handle: '@alexj',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTrDyE0yemFVEJDgxS1NlzbD0qLS2IPmz8pU3WPDyeRRLCB1-ww-RwjblC3s91C5ngzPfNQbNewoxKq5N1i7en46DD9aCCOmDggcGe7fjGyp0gWafujZX30xU7N1ENcuQw5gY0FFqlZq5UhuUZ5abGjm0QldvFna54bwRVk0D9NWsP25Qu0hWnZjMS52uisgVTXjeL5Sm0Bm2gSGS5Dk7IOLRBYviv8vr_oMhyY5faWHWrYLX8_TFKSzwd05oZXcAHMRwzC9R6d7U5',
      status: 'offline'
    },
    lastMessage: 'Let\'s catch up tomorrow!',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    messages: []
  },
  {
    id: 'c3',
    partner: {
      id: 'p3',
      name: 'Emily Carter',
      handle: '@emilyc',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfOoHx-wZh8FoN0CjWcu3jX2U1Rr3cpd7hnGDaSWFzRzZTapsAdRD_krrdp3KfFDfNa_fW0UZQpRFVkVR2IauonMfVC4K-1ETk0ecEhWaqah24f7n0rC_2BOTMFDgluosdd0gXSQcU1EIq_G_UYQvC-xfCrMgIyoGCechs56_KE2-WtXr8V2NeQxQhxbW0unN9P3DosQc2rbivJY0OY2fIUU5nMLE2Scc1s1kCFJZK7YU5ZQFTMOWm1Zc7RnJ43WsEXbO-i4fEbKXb',
      status: 'offline'
    },
    lastMessage: 'Thanks for sending the file.',
    lastMessageTime: 'Mon',
    unreadCount: 0,
    messages: []
  }
];