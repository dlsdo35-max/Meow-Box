import React from 'react';

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'Sandwiches' | 'Bento' | 'Drinks' | 'Snacks';
  calories: number;
  protein: string;
  fats: string;
  tags?: string[];
  rating?: number;
}

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 's1',
    name: '에그 샌드위치',
    price: 8.50,
    description: '반숙 계란과 신선한 채소가 들어간 도톰한 우유 식빵 샌드위치.',
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&q=80&w=400',
    category: 'Sandwiches',
    calories: 340,
    protein: '12g',
    fats: '15g',
    tags: ['인기 메뉴'],
    rating: 4.8
  },
  {
    id: 's2',
    name: '클래식 가츠 산도',
    price: 10.20,
    description: '새콤달콤한 돈가스 소스를 곁들인 황금빛 돼지고기 커틀릿 샌드위치.',
    image: 'https://images.unsplash.com/photo-1598214817158-ab655e7fd6a0?auto=format&fit=crop&q=80&w=400',
    category: 'Sandwiches',
    calories: 520,
    protein: '22g',
    fats: '28g'
  },
  {
    id: 'b1',
    name: '연어 젠 박스',
    price: 12.50,
    description: '구운 연어, 타마고야키, 제철 장아찌가 어우러진 정갈한 도시락.',
    image: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&q=80&w=400',
    category: 'Bento',
    calories: 540,
    protein: '28g',
    fats: '18g',
    tags: ['건강식'],
    rating: 4.9
  },
  {
    id: 's3',
    name: '딸기 생크림 산도',
    price: 7.00,
    description: '폭신한 빵 사이에 신선한 딸기와 휘핑크림이 가득.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    category: 'Sandwiches',
    calories: 420,
    protein: '6g',
    fats: '22g',
    tags: ['채식 가능']
  },
];
