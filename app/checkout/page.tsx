'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Check, 
  CreditCard, 
  MapPin, 
  Truck, 
  ShoppingBag, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore, useCartTotals } from '../../store/use-cart';
import { mockDB } from '../../lib/mock-data';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, coupon, discountAmount, clearCart } = useCartStore();
  const totals = useCartTotals();


  // Stepper phase: 1: Address -> 2: Shipping -> 3: Payment -> 4: Confirmation
  const [step, setStep] = useState(1);
  const [orderId, setOrderId] = useState('');

  // Form Inputs
  const [address, setAddress] = useState({
    fullName: 'Sarah Chen',
    streetAddress: '42 Wall Street',
    city: 'New York',
    state: 'NY',
    postalCode: '10005',
    country: 'United States',
    phone: '+1 (555) 019-2834',
  });

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'priority'>('standard');
  const [paymentProvider, setPaymentProvider] = useState<'stripe' | 'razorpay' | 'cod'>('stripe');

  // Stripe/Razorpay mock card details
  const [card, setCard] = useState({
    number: '4111 2222 3333 4444',
    name: 'Sarah Chen',
    expiry: '12/28',
    cvc: '123'
  });

  useEffect(() => {
    // If cart is empty and we aren't in confirmation step, redirect to shop
    if (items.length === 0 && step !== 4) {
      router.push('/shop');
    }
  }, [items, step, router]);

  const handleNextStep = () => {
    if (step === 1) {
      // Validate address fields
      if (!address.fullName || !address.streetAddress || !address.city || !address.postalCode || !address.phone) {
        toast.error('Please fill in all shipping details');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handlePlaceOrder = () => {
    toast.loading('Authorizing secure payment transactions...', { id: 'chk' });
    
    setTimeout(() => {
      // Create mock order in db
      try {
        const order = mockDB.createOrder({
          user_id: 'usr-customer',
          subtotal: totals.subtotal,
          tax: totals.tax,
          shipping_cost: totals.shipping,
          discount_amount: totals.discount,
          total: totals.total,
          shipping_address: address,
          billing_address: address,
          payment_method: paymentProvider.toUpperCase(),
          payment_status: paymentProvider === 'cod' ? 'unpaid' : 'paid',
          items: items.map(item => ({
            id: `oi-${Date.now()}-${Math.random()}`,
            order_id: '',
            product_id: item.productId,
            variant_id: item.variantId,
            quantity: item.quantity,
            price: item.variant.price || item.product.price,
            product: item.product,
            variant: item.variant
          })),
        });

        // Increment coupon count if applied
        if (coupon) {
          mockDB.incrementCouponUsage(coupon.id);
        }

        setOrderId(order.id);
        clearCart();
        setStep(4);
        toast.success('Order placed successfully!', { id: 'chk', icon: '🎉' });
      } catch (err) {
        toast.error('Order creation failed. Please try again.', { id: 'chk' });
      }
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 flex flex-col">
      {/* Checkout Stepper Progress */}
      <div className="max-w-3xl mx-auto w-full mb-12">
        <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 uppercase tracking-widest font-heading">
          <div className={`flex items-center space-x-1.5 ${step >= 1 ? 'text-primary' : ''}`}>
            <span className="h-6 w-6 rounded-full border-2 flex items-center justify-center font-mono">1</span>
            <span>Delivery</span>
          </div>
          <div className="flex-1 h-0.5 bg-zinc-200 dark:bg-zinc-800 mx-4" />
          <div className={`flex items-center space-x-1.5 ${step >= 2 ? 'text-primary' : ''}`}>
            <span className="h-6 w-6 rounded-full border-2 flex items-center justify-center font-mono">2</span>
            <span>Shipping</span>
          </div>
          <div className="flex-1 h-0.5 bg-zinc-200 dark:bg-zinc-800 mx-4" />
          <div className={`flex items-center space-x-1.5 ${step >= 3 ? 'text-primary' : ''}`}>
            <span className="h-6 w-6 rounded-full border-2 flex items-center justify-center font-mono">3</span>
            <span>Payment</span>
          </div>
        </div>
      </div>

      {step === 4 ? (
        /* Order Success Completion Phase */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl mx-auto w-full text-center space-y-6 py-12"
        >
          <div className="flex justify-center text-green-500">
            <CheckCircle2 className="h-16 w-16 stroke-1 animate-pulse" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-heading font-extrabold text-zinc-950 dark:text-zinc-50 uppercase tracking-wide">ORDER PLACED</h1>
            <p className="text-sm font-mono text-zinc-500 dark:text-zinc-400">INVOICE ORDER: #{orderId}</p>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
            Your payment was successfully processed. A notification receipt has been sent to your email with tracking details.
          </p>

          <div className="p-6 rounded-3xl border border-zinc-250 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-950/20 text-xs text-left text-zinc-500 dark:text-zinc-400 space-y-2 font-mono">
            <div className="flex justify-between">
              <span>CUSTOMER</span>
              <span className="text-zinc-800 dark:text-zinc-200 font-semibold">{address.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span>SHIPPING ADDRESS</span>
              <span className="text-zinc-800 dark:text-zinc-200 font-semibold text-right">{address.streetAddress}, {address.city}</span>
            </div>
            <div className="flex justify-between">
              <span>TOTAL PAID</span>
              <span className="text-zinc-800 dark:text-zinc-200 font-semibold">${totals.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-6">
            <Link
              href="/shop"
              className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </motion.div>
      ) : (
        /* Stepper Panels Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left panel: form configuration */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="wait">
              {step === 1 && (
                /* Step 1: Shipping Address Form */
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  className="glass-card rounded-[32px] p-6 sm:p-8 border shadow-sm space-y-6"
                >
                  <h3 className="font-heading text-lg font-bold text-zinc-950 dark:text-zinc-50 uppercase tracking-wide flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-primary" /> Delivery Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        value={address.fullName}
                        onChange={(e) => setAddress(prev => ({ ...prev, fullName: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Phone Number</label>
                      <input
                        type="text"
                        value={address.phone}
                        onChange={(e) => setAddress(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Street Address</label>
                      <input
                        type="text"
                        value={address.streetAddress}
                        onChange={(e) => setAddress(prev => ({ ...prev, streetAddress: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">City</label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={(e) => setAddress(prev => ({ ...prev, city: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">State / Province</label>
                      <input
                        type="text"
                        value={address.state}
                        onChange={(e) => setAddress(prev => ({ ...prev, state: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Postal Code</label>
                      <input
                        type="text"
                        value={address.postalCode}
                        onChange={(e) => setAddress(prev => ({ ...prev, postalCode: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Country</label>
                      <input
                        type="text"
                        value={address.country}
                        onChange={(e) => setAddress(prev => ({ ...prev, country: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider flex items-center group cursor-pointer"
                    >
                      CHOOSE SHIPPING <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                /* Step 2: Shipping Method */
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  className="glass-card rounded-[32px] p-6 sm:p-8 border shadow-sm space-y-6"
                >
                  <h3 className="font-heading text-lg font-bold text-zinc-950 dark:text-zinc-50 uppercase tracking-wide flex items-center">
                    <Truck className="h-5 w-5 mr-2 text-primary" /> Shipping Method
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div 
                      onClick={() => setShippingMethod('standard')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                        shippingMethod === 'standard'
                          ? 'border-primary bg-primary/5 dark:bg-primary/10'
                          : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-zinc-950 dark:text-zinc-50 font-heading">STANDARD SHIPPING</span>
                        {shippingMethod === 'standard' && <Check className="h-4 w-4 text-primary" />}
                      </div>
                      <span className="text-[10px] text-zinc-400 mt-2 font-mono">Delivered in 5-7 business days</span>
                      <span className="text-sm font-mono font-bold mt-4 text-zinc-900 dark:text-zinc-50">$15.00</span>
                    </div>

                    <div 
                      onClick={() => setShippingMethod('priority')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                        shippingMethod === 'priority'
                          ? 'border-primary bg-primary/5 dark:bg-primary/10'
                          : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-zinc-950 dark:text-zinc-50 font-heading">PRIORITY EXPRESS</span>
                        {shippingMethod === 'priority' && <Check className="h-4 w-4 text-primary" />}
                      </div>
                      <span className="text-[10px] text-zinc-400 mt-2 font-mono">Delivered in 2-3 business days</span>
                      <span className="text-sm font-mono font-bold mt-4 text-zinc-900 dark:text-zinc-50">
                        {totals.subtotal > 500 ? 'Complimentary' : '$35.00'}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={handlePrevStep}
                      className="px-6 py-3 rounded-full border text-xs font-semibold tracking-wider text-zinc-500 hover:text-zinc-800"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider flex items-center group cursor-pointer"
                    >
                      CHOOSE PAYMENT <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                /* Step 3: Payment Gateways */
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  className="glass-card rounded-[32px] p-6 sm:p-8 border shadow-sm space-y-6"
                >
                  <h3 className="font-heading text-lg font-bold text-zinc-950 dark:text-zinc-50 uppercase tracking-wide flex items-center">
                    <CreditCard className="h-5 w-5 mr-2 text-primary" /> Secure Payment Gateways
                  </h3>

                  <div className="flex space-x-3 border-b pb-4">
                    {['stripe', 'razorpay', 'cod'].map((prov) => (
                      <button
                        key={prov}
                        onClick={() => setPaymentProvider(prov as any)}
                        className={`px-6 py-2.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${
                          paymentProvider === prov
                            ? 'bg-primary text-white border-primary shadow-md shadow-primary/10'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {prov === 'cod' ? 'Cash On Delivery' : prov}
                      </button>
                    ))}
                  </div>

                  {paymentProvider !== 'cod' ? (
                    /* Cards Mock inputs */
                    <div className="space-y-4 max-w-md">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">Card Number</label>
                        <input
                          type="text"
                          value={card.number}
                          onChange={(e) => setCard(prev => ({ ...prev, number: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 tracking-widest"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">Expiry Date</label>
                          <input
                            type="text"
                            value={card.expiry}
                            onChange={(e) => setCard(prev => ({ ...prev, expiry: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">CVC / CVV</label>
                          <input
                            type="text"
                            value={card.cvc}
                            onChange={(e) => setCard(prev => ({ ...prev, cvc: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border text-xs text-zinc-500 dark:text-zinc-400">
                      Cash on Delivery selected. You will pay the invoice total of <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">${totals.total.toFixed(2)}</span> in cash upon priority parcel delivery at your doorstep.
                    </div>
                  )}

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={handlePrevStep}
                      className="px-6 py-3 rounded-full border text-xs font-semibold tracking-wider text-zinc-500 hover:text-zinc-800"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-semibold tracking-wider flex items-center group cursor-pointer shadow-lg shadow-primary/20"
                    >
                      PLACE ORDER TOTAL (${totals.total.toFixed(2)})
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right panel: order summary items */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="glass-card rounded-[32px] p-6 border shadow-sm space-y-6">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-heading flex items-center">
                <ShoppingBag className="h-4.5 w-4.5 mr-2 text-primary" /> Order Summary
              </h4>

              <div className="max-h-60 overflow-y-auto space-y-3.5 pr-2">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-2.5">
                      <img 
                        src={item.product.images?.[0]?.url} 
                        alt={item.product.name} 
                        className="h-10 w-10 rounded-lg object-cover bg-zinc-50 dark:bg-zinc-900"
                      />
                      <div>
                        <h5 className="font-bold text-zinc-850 dark:text-zinc-150 line-clamp-1">{item.product.name}</h5>
                        <span className="text-[10px] text-zinc-400 font-mono">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-mono text-zinc-900 dark:text-zinc-100">
                      ${((item.variant.price || item.product.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed pt-4 space-y-2.5 text-xs">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span className="font-mono">${totals.subtotal.toFixed(2)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount</span>
                    <span className="font-mono">-${totals.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-500">
                  <span>Shipping Cost</span>
                  <span className="font-mono">
                    {totals.shipping === 0 ? 'Complimentary' : `$${totals.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Estimated Tax</span>
                  <span className="font-mono">${totals.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t pt-3 text-sm font-bold text-zinc-900 dark:text-zinc-50">
                  <span>Final Invoice Total</span>
                  <span className="font-mono">${totals.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center justify-center space-x-2 text-[10px] text-zinc-400 font-mono">
                <ShieldCheck className="h-4.5 w-4.5 text-green-600" />
                <span>SSL Encrypted Secure Payment</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
