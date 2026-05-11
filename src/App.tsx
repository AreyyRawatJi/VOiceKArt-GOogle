/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Mic, Trash2, CheckCircle, Package, User, LayoutDashboard, Send, ChevronRight, X, Plus, Minus } from "lucide-react";
import { voiceAssistant, ParsedItem } from "./lib/voice";
import { GROCERY_CATALOG } from "./catalog";

// Types
interface CartItem extends ParsedItem {
  id: string;
}

interface Order {
  id: string;
  items: CartItem[];
  customer: {
    name: string;
    email: string;
  };
  status: 'preparing' | 'ready' | 'delivered';
  timestamp: number;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500/30">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customer" element={<CustomerApp />} />
          <Route path="/dashboard" element={<ShopkeeperDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-6xl font-black tracking-tighter mb-4 bg-gradient-to-r from-orange-400 to-rose-600 bg-clip-text text-transparent">
          VOICEKART
        </h1>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          The future of local grocery shopping. Just speak, we'll pack.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        <Link to="/customer" className="group">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-8 rounded-3xl bg-orange-500/10 border border-orange-500/20 hover:border-orange-500/50 transition-all text-left"
          >
            <User className="w-12 h-12 text-orange-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2 italic">Customer App</h2>
            <p className="text-gray-400 text-sm">Order groceries using your voice. Fast, simple, futuristic.</p>
            <ChevronRight className="w-5 h-5 mt-4 text-orange-500 group-hover:translate-x-1 transition-transform" />
          </motion.div>
        </Link>

        <Link to="/dashboard" className="group">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/30 transition-all text-left"
          >
            <LayoutDashboard className="w-12 h-12 text-blue-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2 italic">Shopkeeper Panel</h2>
            <p className="text-gray-400 text-sm">Manage orders in real-time. Analytics and customer insights.</p>
            <ChevronRight className="w-5 h-5 mt-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
          </motion.div>
        </Link>
      </div>
    </div>
  );
}

function CustomerApp() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const addToCart = (item: ParsedItem) => {
    const newItem: CartItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    setCart(prev => [...prev, newItem]);
    setStatusMessage(`${item.quantity} ${item.unit} ${item.item} added`);
    voiceAssistant.speak(`${item.quantity} ${item.unit} ${item.item} added`);
    
    setTimeout(() => setStatusMessage(""), 3000);
  };

  const startVoice = () => {
    setIsListening(true);
    setTranscript("Listening...");
    voiceAssistant.startListening(
      (text) => {
        setIsListening(false);
        setTranscript(text);
        const parsed = voiceAssistant.parseTranscript(text);
        if (parsed) {
          addToCart(parsed);
        } else {
          setTranscript("Could not recognize item");
        }
      },
      (err) => {
        setIsListening(false);
        setTranscript(`Error: ${err}`);
      }
    );
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const uploadCart = () => {
    if (cart.length === 0) return;
    // Realtime Sync Logic (Mocked until Firebase Config ready)
    setStatusMessage("Uploading order to shopkeeper...");
    setTimeout(() => {
      setCart([]);
      setStatusMessage("Order uploaded successfully!");
      voiceAssistant.speak("Order uploaded successfully");
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col relative pb-24">
      {/* Header */}
      <header className="p-6 flex justify-between items-center bg-black/50 backdrop-blur-xl sticky top-0 z-20">
        <Link to="/" className="text-2xl font-black italic tracking-tighter text-orange-500">VOICEKART</Link>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
        >
          <ShoppingCart className="w-6 h-6" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-rose-600 text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
              {cart.length}
            </span>
          )}
        </button>
      </header>

      {/* Main UI */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 gap-12">
        <div className="text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={transcript}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="min-h-[60px]"
            >
              <p className="text-gray-400 text-sm mb-1 uppercase tracking-widest font-semibold">Recognized Speech</p>
              <p className="text-xl font-medium italic text-white/90">
                {transcript || "Tap the mic and say something like \"2 kilo rice\""}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative">
          {/* Animated Glow Rings */}
          {isListening && (
            <>
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-orange-500 blur-2xl"
              />
              <motion.div 
                animate={{ scale: [1.2, 1.8, 1.2], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-orange-500 blur-3xl"
              />
            </>
          )}

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={startVoice}
            disabled={isListening}
            className={`relative z-10 w-40 h-40 rounded-full flex items-center justify-center transition-all ${
              isListening ? 'bg-rose-600 shadow-2xl shadow-rose-600/50' : 'bg-orange-500 shadow-2xl shadow-orange-500/40'
            }`}
          >
            <Mic className={`w-16 h-16 ${isListening ? 'animate-pulse' : ''}`} />
          </motion.button>
        </div>

        {statusMessage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full border border-green-500/30 font-medium"
          >
            <CheckCircle className="w-4 h-4" />
            {statusMessage}
          </motion.div>
        )}
      </main>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#111] rounded-t-[40px] z-40 border-t border-white/10 p-8 max-h-[80vh] flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-black italic tracking-tighter">Your Cart</h2>
                <button onClick={() => setIsCartOpen(false)}><X /></button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Cart is empty</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5"
                    >
                      <div>
                        <p className="font-bold text-lg">{item.item}</p>
                        <p className="text-gray-500 text-sm">{item.quantity} {item.unit}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        {item.price && <p className="text-orange-500 font-bold">₹{item.price * item.quantity}</p>}
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Total Items</span>
                    <span className="font-bold">{cart.length}</span>
                  </div>
                  <button 
                    onClick={uploadCart}
                    className="w-full py-5 bg-orange-500 rounded-3xl font-black text-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors shadow-xl shadow-orange-500/20"
                  >
                    <Send className="w-6 h-6" />
                    UPLOAD CART
                  </button>
                  <button 
                    onClick={() => setCart([])}
                    className="w-full py-3 text-gray-500 font-medium hover:text-rose-500 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function ShopkeeperDashboard() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-123',
      customer: { name: 'Rohan Rawat', email: 'rohan@example.com' },
      items: [
        { id: '1', item: 'Atta', quantity: 2, unit: 'kg', originalText: '2 kg atta' },
        { id: '2', item: 'Potato', quantity: 5, unit: 'kg', originalText: '5 kg potato' }
      ],
      status: 'preparing',
      timestamp: Date.now() - 3600000
    }
  ]);

  const updateStatus = (id: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
      <header className="p-6 border-b border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black italic tracking-tighter text-white">SHOPKEEPER DASHBOARD</h1>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2 bg-green-500/10 text-green-500 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Live
          </div>
          <span>Sync OK</span>
        </div>
      </header>

      <main className="p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-6">Today's Performance</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <p className="text-3xl font-black italic">12</p>
                <p className="text-xs text-gray-500">Active Orders</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-green-500">
                <p className="text-3xl font-black italic">₹4.2k</p>
                <p className="text-xs text-gray-400">Total Sales</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Customer Insights</h3>
            <div className="space-y-4">
              {[
                { label: 'Repeat Customers', value: '72%' },
                { label: 'Avg Order Value', value: '₹340' },
                { label: 'Top Item', value: 'Milk (Amul)' }
              ].map(stat => (
                <div key={stat.label} className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">{stat.label}</span>
                  <span className="font-bold text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Orders Column */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-2xl font-black italic tracking-tighter">Live Orders</h3>
            <p className="text-sm text-gray-500">{orders.length} orders pending</p>
          </div>

          <div className="space-y-4">
            {orders.map(order => (
              <motion.div 
                key={order.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/5 border border-white/10 rounded-[32px] p-6 hover:bg-white/[0.07] transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="bg-blue-600/20 text-blue-500 text-[10px] font-bold px-2 py-0.5 rounded italic">
                        {order.id}
                      </span>
                      <h4 className="text-lg font-bold">{order.customer.name}</h4>
                    </div>
                    <p className="text-xs text-gray-500">{order.customer.email} • {new Date(order.timestamp).toLocaleTimeString()}</p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${
                    order.status === 'preparing' ? 'bg-orange-500/10 border-orange-500/30 text-orange-500' :
                    order.status === 'ready' ? 'bg-green-500/10 border-green-500/30 text-green-500' :
                    'bg-gray-500/10 border-white/10 text-gray-500'
                  }`}>
                    {order.status}
                  </div>
                </div>

                <div className="space-y-2 mb-8 bg-black/40 rounded-2xl p-4 border border-white/5">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium">{item.item}</span>
                      <span className="text-gray-500">{item.quantity} {item.unit}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <button 
                    onClick={() => updateStatus(order.id, 'preparing')}
                    className={`py-3 rounded-2xl text-[10px] font-black uppercase transition-all ${
                      order.status === 'preparing' ? 'bg-orange-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Preparing
                  </button>
                  <button 
                    onClick={() => updateStatus(order.id, 'ready')}
                    className={`py-3 rounded-2xl text-[10px] font-black uppercase transition-all ${
                      order.status === 'ready' ? 'bg-green-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Ready
                  </button>
                  <button 
                    onClick={() => updateStatus(order.id, 'delivered')}
                    className={`py-3 rounded-2xl text-[10px] font-black uppercase transition-all ${
                      order.status === 'delivered' ? 'bg-gray-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Delivered
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

