// File: /frontend/src/components/BookingForm.jsx
// Booking form component

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Validation schema
const bookingSchema = z.object({
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required')
}).refine((data) => new Date(data.endDate) > new Date(data.startDate), {
  message: 'End date must be after start date',
  path: ['endDate']
});

const BookingForm = ({ vehicle, onSubmit, loading }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [days, setDays] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(bookingSchema)
  });

  // Watch date changes to calculate price
  const startDate = watch('startDate');
  const endDate = watch('endDate');

  // Calculate price when dates change
  useState(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      
      if (diffDays > 0) {
        setDays(diffDays);
        setTotalPrice(diffDays * vehicle.pricePerDay);
      } else {
        setDays(0);
        setTotalPrice(0);
      }
    }
  }, [startDate, endDate]);

  // Get min date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">Book this Vehicle</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pick-up Date *
          </label>
          <input
            type="date"
            {...register('startDate')}
            min={getMinDate()}
            className="input-field"
          />
          {errors.startDate && (
            <p className="text-red-500 text-sm mt-1">{errors.startDate.message}</p>
          )}
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Drop-off Date *
          </label>
          <input
            type="date"
            {...register('endDate')}
            min={startDate || getMinDate()}
            className="input-field"
          />
          {errors.endDate && (
            <p className="text-red-500 text-sm mt-1">{errors.endDate.message}</p>
          )}
        </div>

        {/* Price Summary */}
        {days > 0 && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Price per day:</span>
              <span className="font-semibold">₹{vehicle.pricePerDay}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Number of days:</span>
              <span className="font-semibold">{days}</span>
            </div>
            <div className="border-t pt-2 flex justify-between">
              <span className="text-lg font-semibold">Total Price:</span>
              <span className="text-2xl font-bold text-primary-600">
                ₹{totalPrice}
              </span>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !vehicle.isAvailable}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing...' : 'Book Now'}
        </button>

        {!vehicle.isAvailable && (
          <p className="text-red-500 text-sm text-center">
            This vehicle is currently not available
          </p>
        )}
      </form>
    </div>
  );
};

export default BookingForm;
