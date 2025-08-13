'use client';
import { useEffect, Suspense } from 'react';
import { toast } from 'sonner';

function CancelContent() {
  useEffect(() => {
    toast.error('Payment was cancelled. Your cart items are still available.');
  }, []);

  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold text-red-600">Payment Cancelled ❌</h1>
      <p>Your order was not completed.</p>
    </div>
  );
}

export default function CancelPage() {
  return (
    <Suspense fallback={
      <div className="text-center mt-20">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    }>
      <CancelContent />
    </Suspense>
  );
}
