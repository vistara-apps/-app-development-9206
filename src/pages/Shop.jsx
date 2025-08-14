import React, { useState } from 'react';
import { ShoppingBag, Star, Check, Loader, Wallet } from 'lucide-react';
import useGameStore from '../store/gameStore.js';
import { usePaymentContext } from '../hooks/usePaymentContext.js';

const Shop = () => {
  const { cosmetics, user, unlockCosmetic } = useGameStore();
  const { createSession } = usePaymentContext();
  const [purchasing, setPurchasing] = useState(null);
  const [purchaseMethod, setPurchaseMethod] = useState('card'); // 'card' or 'crypto'

  const handlePurchase = async (item) => {
    setPurchasing(item.itemId);
    
    try {
      if (purchaseMethod === 'crypto') {
        // Use crypto payment
        await createSession(`$${item.priceUSD}`);
      } else {
        // Simulate card payment
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
      
      // Unlock the cosmetic item
      unlockCosmetic(item.itemId);
      
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setPurchasing(null);
    }
  };

  const getItemIcon = (type) => {
    switch (type) {
      case 'tile_skin':
        return '🎨';
      case 'background':
        return '🌌';
      case 'effect':
        return '⚡';
      default:
        return '✨';
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-3xl font-bold text-text mb-2 flex items-center justify-center space-x-2">
          <ShoppingBag className="w-8 h-8 text-accent" />
          <span>Cosmetic Shop</span>
        </h1>
        <p className="text-text-muted">
          Customize your rhythm experience
        </p>
      </div>

      {/* Payment Method Toggle */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-3">Payment Method</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setPurchaseMethod('card')}
            className={`btn flex-1 py-3 rounded-lg ${
              purchaseMethod === 'card' ? 'btn-primary' : 'btn-outline'
            }`}
          >
            💳 Credit Card
          </button>
          <button
            onClick={() => setPurchaseMethod('crypto')}
            className={`btn flex-1 py-3 rounded-lg flex items-center justify-center space-x-2 ${
              purchaseMethod === 'crypto' ? 'btn-primary' : 'btn-outline'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>Crypto</span>
          </button>
        </div>
      </div>

      {/* Items Grid */}
      <div className="space-y-4">
        {cosmetics.map((item) => {
          const isOwned = user.unlockedCosmetics.includes(item.itemId);
          const isPurchasing = purchasing === item.itemId;

          return (
            <div key={item.itemId} className="card">
              <div className="flex items-start space-x-4">
                {/* Item Icon */}
                <div className="w-16 h-16 bg-surface rounded-lg flex items-center justify-center text-2xl">
                  {getItemIcon(item.type)}
                </div>

                {/* Item Details */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-text flex items-center space-x-2">
                        <span>{item.name}</span>
                        {isOwned && <Check className="w-5 h-5 text-green-500" />}
                      </h3>
                      <p className="text-text-muted text-sm mb-2">
                        {item.description}
                      </p>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-surface px-2 py-1 rounded-full text-text-muted">
                          {item.type.replace('_', ' ').toUpperCase()}
                        </span>
                        <Star className="w-4 h-4 text-accent" />
                      </div>
                    </div>

                    {/* Price & Purchase */}
                    <div className="text-right">
                      <div className="text-xl font-bold text-accent mb-2">
                        ${item.priceUSD}
                      </div>
                      
                      {isOwned ? (
                        <div className="btn btn-secondary cursor-not-allowed flex items-center space-x-2">
                          <Check className="w-4 h-4" />
                          <span>Owned</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handlePurchase(item)}
                          disabled={isPurchasing}
                          className="btn btn-primary flex items-center space-x-2"
                        >
                          {isPurchasing ? (
                            <>
                              <Loader className="w-4 h-4 animate-spin" />
                              <span>Processing...</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4" />
                              <span>Buy Now</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Section */}
      <div className="card bg-primary/10 border-primary/30">
        <h3 className="text-lg font-semibold text-text mb-2">
          ℹ️ About Cosmetics
        </h3>
        <div className="space-y-2 text-sm text-text-muted">
          <p>• Cosmetic items are purely visual and don't affect gameplay</p>
          <p>• Once purchased, items are permanently unlocked</p>
          <p>• Support the game while personalizing your experience</p>
          <p>• New items added regularly based on community feedback</p>
        </div>
      </div>

      {/* Empty State */}
      {cosmetics.length === 0 && (
        <div className="text-center py-12">
          <ShoppingBag className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">
            Coming Soon
          </h3>
          <p className="text-text-muted">
            New cosmetic items will be available here soon!
          </p>
        </div>
      )}
    </div>
  );
};

export default Shop;