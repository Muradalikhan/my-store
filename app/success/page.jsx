'use client';
import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';

function SuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get('session_id');
  const clearCart = useCartStore(s => s.clearCart);

  useEffect(() => {
    // Clear local cart after successful checkout
    clearCart();
    toast.success('Thank you for your purchase! Your cart has been cleared.');
  }, [clearCart]);

  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold text-green-600">Payment Successful 🎉</h1>
      <p className="mt-4">Thank you! Your payment was successful.</p>
      {sessionId && <p className="text-2xl font-bold text-green-600 mb-4">Session ID: {sessionId}</p>}
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="text-center mt-20">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
