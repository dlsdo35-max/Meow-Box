/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Home as HomeIcon, 
  Utensils, 
  Receipt, 
  User, 
  ChevronRight, 
  Heart, 
  Plus,
  Star,
  Check,
  Truck,
  MessageCircle,
  Flame,
  Zap,
  Minus
} from 'lucide-react';
import { FOOD_ITEMS, FoodItem } from './constants';

type View = 'Home' | 'Menu' | 'Orders' | 'Profile' | 'Detail' | 'Cart';

export default function App() {
  const [activeView, setActiveView] = useState<View>('Home');
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const [cart, setCart] = useState<FoodItem[]>([]);

  const handleItemClick = (item: FoodItem) => {
    setSelectedItem(item);
    setActiveView('Detail');
  };

  const addToCart = (item: FoodItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative overflow-hidden bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-primary-container/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-container/20 flex items-center justify-center cursor-pointer" onClick={() => setActiveView('Home')}>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              🐾
            </motion.div>
          </div>
          <h1 className="font-display text-xl text-primary font-extrabold italic tracking-tight cursor-pointer" onClick={() => setActiveView('Home')}>Aisatsu Bento</h1>
        </div>
        <button 
          onClick={() => setActiveView('Cart')}
          className="relative p-2 text-primary hover:bg-primary-container/10 rounded-full transition-colors"
        >
          <ShoppingBag size={24} />
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 w-5 h-5 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              {cart.length}
            </span>
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-32 overflow-y-auto overflow-x-hidden pt-4 px-6 no-scrollbar">
        <AnimatePresence mode="wait">
          {activeView === 'Home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Hero Banner */}
              <section className="relative overflow-hidden rounded-3xl bg-secondary-container p-6 aspect-[4/3] flex flex-col justify-between shadow-xl shadow-secondary-container/20">
                <div className="relative z-10 flex flex-col items-start gap-4 h-full">
                  <div className="bg-white/40 backdrop-blur-md px-3 py-1 rounded-full text-[12px] font-bold text-on-primary-container">
                    ✨ Chef's Special
                  </div>
                  <h2 className="font-display text-2xl text-white font-extrabold leading-tight">
                    Meow-Box of the Day
                  </h2>
                  <button className="bouncy-button bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg">
                    지금 주문하기
                  </button>
                </div>
                <div className="absolute top-4 -right-10 w-48 h-48 rounded-full border-4 border-white object-cover rotate-12 shadow-2xl overflow-hidden bg-white">
                  <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" alt="Bento Box" />
                </div>
              </section>

              {/* Quick Categories */}
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                {[
                  { en: 'All', ko: '전체' },
                  { en: 'Sandwiches', ko: '샌드위치' },
                  { en: 'Bento', ko: '도시락' },
                  { en: 'Snacks', ko: '간식' }
                ].map((cat, i) => (
                  <button 
                    key={cat.en}
                    disabled={i !== 0}
                    className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${i === 0 ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-low text-on-surface-variant'}`}
                  >
                    {cat.ko}
                  </button>
                ))}
              </div>

              {/* Popular Bites */}
              <section className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-bold text-lg">인기 메뉴</h3>
                  <button className="text-primary text-xs font-bold flex items-center gap-1">
                    전체보기 <ChevronRight size={14} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {FOOD_ITEMS.map((item) => (
                    <motion.div
                      key={item.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleItemClick(item)}
                      className="bento-card p-2 cursor-pointer flex flex-col h-full bg-white shadow-sm border-2 border-primary/5 rounded-[1.5rem]"
                    >
                      <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        <button 
                          onClick={(e) => { e.stopPropagation(); }}
                          className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-md rounded-full text-secondary shadow-sm"
                        >
                          <Heart size={16} fill={item.tags?.includes('Best Seller') ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <div className="px-1 flex-1 flex flex-col justify-between">
                        <h4 className="font-display text-sm font-bold mb-1 leading-tight">{item.name}</h4>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-secondary font-extrabold text-sm">${item.price.toFixed(2)}</span>
                          <button 
                            onClick={(e) => { e.stopPropagation(); addToCart(item); }}
                            className="w-8 h-8 rounded-full bg-primary-container/20 text-on-primary-container flex items-center justify-center hover:bg-primary-container/40 transition-colors"
                          >
                            <Plus size={18} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Order Status Teaser */}
              <section className="bento-card p-4 flex items-center gap-4 bg-surface-container-low border-2 border-primary-container/20">
                <div className="w-16 h-16 rounded-2xl bg-primary-container p-4 flex flex-col items-center justify-center text-on-primary-container shrink-0 shadow-lg">
                  <Truck size={24} />
                  <span className="text-[10px] font-bold mt-1">Status</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-bold text-sm">도시락이 배달 중이에요!</h4>
                  <div className="relative mt-2 h-2 bg-white rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '65%' }}
                      className="absolute top-0 left-0 h-full bg-secondary"
                    />
                  </div>
                  <div className="flex justify-between mt-1 text-[10px] font-bold text-on-surface-variant">
                    <span>조리 중</span>
                    <span className="text-secondary">배달 중!</span>
                    <span>배달 완료</span>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {(activeView === 'Menu' || activeView === 'Home') === false && activeView === 'Detail' && selectedItem && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6 pb-20"
            >
              <button 
                onClick={() => setActiveView('Home')}
                className="mb-4 text-primary font-bold flex items-center gap-1 active:translate-x-[-4px] transition-transform"
              >
                <ChevronRight className="rotate-180" size={18} /> 뒤로가기
              </button>
              
              <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border border-primary/10">
                  <Star size={16} className="text-yellow-500" fill="currentColor" />
                  <span className="text-sm font-extrabold">{selectedItem.rating || 4.7}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h2 className="font-display text-2xl font-extrabold text-primary">{selectedItem.name}</h2>
                  <span className="text-2xl font-extrabold text-secondary">${selectedItem.price.toFixed(2)}</span>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-4 rounded-2xl flex flex-col items-center gap-1 border-2 border-primary/5">
                  <Flame size={20} className="text-primary" />
                  <span className="text-xs font-bold">{selectedItem.calories} 칼로리</span>
                </div>
                <div className="bg-surface-container-low p-4 rounded-2xl flex flex-col items-center gap-1 border-2 border-primary/5">
                  <Zap size={20} className="text-primary" />
                  <span className="text-xs font-bold">단백질 {selectedItem.protein}</span>
                </div>
              </div>

              <section className="space-y-3">
                <h3 className="font-display font-bold flex items-center gap-2">
                  <Utensils size={18} className="text-primary" /> 사용 재료
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['식빵', '신선한 연어', '양상추', '마요네즈'].map(ing => (
                    <span key={ing} className="px-4 py-2 bg-primary-container/20 text-on-primary-container rounded-full text-xs font-bold flex items-center gap-1.5 border border-primary-container/30">
                      <Check size={14} /> {ing}
                    </span>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                 <h3 className="font-display font-bold">추가 선택</h3>
                 <div className="bg-surface-container-low rounded-3xl p-4 space-y-4 border-2 border-primary/5">
                    {[
                      { name: '연어 추가', price: 2.00 },
                      { name: '마요네즈 제외', price: 0 },
                      { name: '아보카도 추가', price: 1.50 }
                    ].map(opt => (
                      <div key={opt.name} className="flex justify-between items-center">
                        <span className="text-sm font-bold">{opt.name}</span>
                        <div className="flex items-center gap-3">
                          {opt.price > 0 && <span className="text-xs font-bold text-primary">+${opt.price.toFixed(2)}</span>}
                          <button className="w-8 h-8 rounded-full bg-white shadow-sm border border-outline/10 flex items-center justify-center text-primary active:scale-90 transition-transform">
                            {opt.name.includes('제외') ? <Minus size={14} /> : <Plus size={14} />}
                          </button>
                        </div>
                      </div>
                    ))}
                 </div>
              </section>

              <div className="fixed bottom-32 left-1/2 -translate-x-1/2 w-full max-w-md p-6 z-50 pointer-events-none">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { addToCart(selectedItem); setActiveView('Home'); }}
                  className="pointer-events-auto bouncy-button w-full bg-primary-container text-on-primary-container py-4 rounded-2xl font-extrabold text-lg flex items-center justify-center gap-2 shadow-2xl border-b-4 border-on-primary-container/20"
                >
                  <ShoppingBag size={20} />
                  장바구니 담기 - ${selectedItem.price.toFixed(2)}
                </motion.button>
              </div>
            </motion.div>
          )}

          {activeView === 'Cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6 pb-20"
            >
              <div className="flex justify-between items-center">
                <h2 className="font-display text-2xl font-extrabold text-primary">내 도시락 상자</h2>
                <button onClick={() => setActiveView('Home')} className="text-on-surface-variant/40 hover:text-primary">
                   <ChevronRight className="rotate-180" size={24} />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <div className="text-6xl grayscale opacity-30">😿</div>
                  <p className="font-bold text-on-surface-variant">도시락이 비어있어요!</p>
                  <button onClick={() => setActiveView('Home')} className="text-primary font-bold underline">메뉴 보러가기</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, i) => (
                    <motion.div 
                      layout
                      key={`${item.id}-${i}`}
                      className="bento-card p-4 flex gap-4 bg-white/50 backdrop-blur-sm border-2 border-primary/5"
                    >
                      <img src={item.image} className="w-16 h-16 rounded-xl object-cover shrink-0" alt="" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-sm text-primary">{item.name}</h4>
                          <button onClick={() => removeFromCart(i)} className="text-on-surface-variant/40 hover:text-secondary">
                             <Minus size={14} className="border border-current rounded-full" />
                          </button>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-extrabold">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  
                  <div className="mt-8 bg-surface-container rounded-3xl p-6 space-y-3">
                    <div className="flex justify-between text-sm font-bold text-on-surface-variant">
                      <span>소계</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-on-surface-variant">
                      <span>배달비</span>
                      <span>$3.00</span>
                    </div>
                    <div className="h-px bg-outline/10 my-2" />
                    <div className="flex justify-between text-lg font-extrabold text-primary">
                      <span>총계</span>
                      <span>${(cartTotal + 3).toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => { setActiveView('Orders'); setCart([]); }}
                    className="bouncy-button w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 mt-4"
                  >
                    주문 완료하기 <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {activeView === 'Orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8 text-center pb-20"
            >
              <div className="relative w-48 h-48 mx-auto mt-4">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=300" 
                    className="w-full h-full object-contain" 
                    alt="Delivery Cat" 
                  />
                </motion.div>
                <div className="absolute inset-0 bg-primary-container/10 blur-3xl -z-10 rounded-full" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-extrabold text-primary">도시락이 배달 중이에요!</h2>
                <p className="text-sm text-on-surface-variant max-w-xs mx-auto">
                  셰프님이 맛있는 도시락 포장을 마쳤습니다. 고양이 모치가 여러분의 집으로 열심히 달려가고 있어요!
                </p>
              </div>

              <div className="bg-surface-container-low p-6 rounded-3xl space-y-4 border-2 border-primary/5">
                <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                  <span>조리 중</span>
                  <span className="text-primary">배달 중</span>
                  <span className="opacity-40">도착 완료</span>
                </div>
                <div className="h-4 bg-white rounded-full overflow-hidden p-1 shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '65%' }}
                    className="h-full bg-secondary rounded-full shadow-sm"
                  />
                </div>
                <div className="flex justify-between items-center text-xs font-bold">
                  <div className="flex flex-col items-center gap-1">
                    <Utensils size={14} className="text-on-surface-variant" />
                    <span>오전 11:30</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 text-primary">
                    <Truck size={14} />
                    <span>진행 중</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 opacity-40">
                    <HomeIcon size={14} />
                    <span>오후 12:15</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-primary/5 p-6 rounded-[2.5rem] italic text-primary leading-relaxed border-2 border-primary/5 relative">
                <span className="absolute -top-4 left-6 text-4xl opacity-20">"</span>
                모든 한 입이 따뜻한 인사입니다. 이 식사가 당신의 오후에 작은 햇살이 되기를 바랍니다!
                <div className="w-12 h-1 bg-primary/20 mx-auto mt-4 rounded-full" />
              </div>
            </motion.div>
          )}

          {activeView === 'Profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center text-center pt-8 space-y-6 pb-20"
            >
              <div className="w-32 h-32 rounded-full border-4 border-primary-container/30 p-1 bg-white shadow-xl">
                <div className="w-full h-full rounded-full bg-primary-container/10 flex items-center justify-center text-5xl">
                  🐱
                </div>
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-extrabold text-primary">인사벤또 팬</h2>
                <div className="bg-primary/10 px-3 py-1 rounded-full inline-block">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">프리미엄 멤버</span>
                </div>
              </div>
              <div className="w-full space-y-3">
                {[
                  { label: '주문 내역', count: '12' },
                  { label: '결제 수단', count: '2' },
                  { label: '배송지 관리', count: '1' },
                  { label: 'Aisatsu 포인트', count: '240pt' }
                ].map(item => (
                  <button key={item.label} className="w-full bento-card p-4 flex justify-between items-center transition-all hover:translate-x-1 active:scale-[0.98]">
                    <span className="font-bold text-sm">{item.label}</span>
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-bold text-on-surface-variant/40">{item.count}</span>
                       <ChevronRight size={18} className="text-primary-container" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-xl px-8 py-4 pb-10 flex justify-between items-center border-t border-primary-container/10 z-40 rounded-t-[2.5rem] shadow-[0_-15px_50px_rgba(138,80,33,0.12)]">
        {[
          { label: '홈', icon: HomeIcon, view: 'Home' as View },
          { label: '메뉴', icon: Utensils, view: 'Home' as View }, // Simplified for demo
          { label: '주문내역', icon: Receipt, view: 'Orders' as View },
          { label: '프로필', icon: User, view: 'Profile' as View },
        ].map((item) => (
          <button 
            key={item.label}
            onClick={() => setActiveView(item.view)}
            className={`flex flex-col items-center gap-1 transition-all flex-1 ${activeView === item.view ? 'text-primary' : 'text-on-surface-variant/40'}`}
          >
            <div className={`p-2.5 rounded-xl transition-all ${activeView === item.view ? 'bg-primary-container/20 scale-110' : 'bg-transparent'}`}>
              <item.icon size={22} strokeWidth={activeView === item.view ? 3 : 2} />
            </div>
            <span className={`text-[10px] font-extrabold transition-opacity duration-300 ${activeView === item.view ? 'opacity-100' : 'opacity-0 h-0'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
