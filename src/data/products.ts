export interface Product {
  id: string;
  name: string;
  category: 'Magari' | 'Pikipiki' | 'Simu' | 'Vifaa vya Ujenzi';
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Toyota Land Cruiser 300 Series',
    category: 'Magari',
    price: 350000000,
    image: '/images/car.png',
    description: 'Gari imara la kisasa kwa safari zote.',
  },
  {
    id: '2',
    name: 'BMW X5 2024',
    category: 'Magari',
    price: 280000000,
    image: '/images/car.png',
    description: 'Fahari ya udereva na starehe ya hali ya juu.',
  },
  {
    id: '3',
    name: 'TVS HLX 125',
    category: 'Pikipiki',
    price: 2500000,
    image: '/images/motorcycle.png',
    description: 'Pikipiki imara kwa biashara ya boda boda.',
  },
  {
    id: '4',
    name: 'Yamaha YZF-R3',
    category: 'Pikipiki',
    price: 15000000,
    image: '/images/motorcycle.png',
    description: 'Pikipiki ya spidi ya kisasa.',
  },
  {
    id: '5',
    name: 'iPhone 15 Pro Max',
    category: 'Simu',
    price: 3500000,
    image: '/images/phone.png',
    description: 'Simu yenye kamera kali na uwezo mkubwa.',
  },
  {
    id: '6',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Simu',
    price: 3200000,
    image: '/images/phone.png',
    description: 'Teknolojia ya AI na ubora usio na kifani.',
  },
  {
    id: '7',
    name: 'Mifuko 100 ya Saruji (Twiga)',
    category: 'Vifaa vya Ujenzi',
    price: 1800000,
    image: '/images/construction.png',
    description: 'Saruji bora kwa ujenzi imara.',
  },
  {
    id: '8',
    name: 'Nondo mm 12 (Tani 1)',
    category: 'Vifaa vya Ujenzi',
    price: 2500000,
    image: '/images/construction.png',
    description: 'Nondo imara kwa msingi wa nyumba yako.',
  }
];

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('sw-TZ', {
    style: 'currency',
    currency: 'TZS',
    minimumFractionDigits: 0,
  }).format(price);
};
