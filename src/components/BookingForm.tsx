import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Clock, User, Phone, Mail, Instagram, Facebook, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp, doc, updateDoc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { useFirebase, Availability, Slot } from '@/src/App';
import { cn } from '@/src/lib/utils';

export default function BookingForm({ selectedSlot }: { selectedSlot?: { date: string, time: string } | null }) {
  const { services, availability, settings } = useFirebase();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    facebook: '',
    instagram: '',
    service: '',
    date: selectedSlot?.date || '',
    time: selectedSlot?.time || '',
    notes: ''
  });

  // Update form if selectedSlot changes
  useEffect(() => {
    if (selectedSlot) {
      setFormData(prev => ({
        ...prev,
        date: selectedSlot.date,
        time: selectedSlot.time
      }));
    }
  }, [selectedSlot]);

  // Get available slots for the selected date
  const selectedDay = availability.find(day => day.date === formData.date);
  const availableSlots = selectedDay ? selectedDay.slots.filter((slot: any) => {
    const isBooked = slot.isBooked === true || slot.booked === true;
    const isAvailable = slot.isAvailable === true || slot.available === true || (slot.isAvailable === undefined && !isBooked);
    return isAvailable && !isBooked;
  }) : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // 1. Create the booking document
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'pending'
      });

      // 2. Update the availability slot in Firestore
      if (selectedDay) {
        const updatedSlots = selectedDay.slots.map((slot: any) => {
          // Use the same flexible detection logic
          let slotTime = '';
          if (typeof slot === 'string') {
            slotTime = slot;
          } else if (slot && typeof slot === 'object') {
            slotTime = slot.time || slot.slot || slot.hour || slot.label || slot.startTime || slot.start || '';
            if (!slotTime) {
              const possibleTime = Object.values(slot).find(val => 
                typeof val === 'string' && 
                (val.includes(':') || /^\d{1,2}(am|pm)$/i.test(val))
              );
              if (possibleTime) slotTime = possibleTime as string;
            }
          }

          if (slotTime === formData.time) {
            // If slot is just a string, convert it to an object to store the booked status
            if (typeof slot === 'string') {
              return { time: slot, isBooked: true, isAvailable: false };
            }
            
            // Use the same field name for booking as the existing data
            const bookedField = (slot && typeof slot === 'object' && 'booked' in slot) ? 'booked' : 'isBooked';
            return { ...slot, [bookedField]: true };
          }
          return slot;
        });

        await updateDoc(doc(db, 'availability', selectedDay.id), {
          slots: updatedSlots
        });
      }

      setIsSuccess(true);
    } catch (err: any) {
      console.error('Error saving booking:', err);
      try {
        handleFirestoreError(err, OperationType.WRITE, 'bookings/availability');
      } catch (firestoreErr: any) {
        setError(firestoreErr.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-12 rounded-[3rem] text-center max-w-2xl mx-auto shadow-2xl border-2 border-primary/20"
      >
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8 shadow-inner">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
        <p className="text-gray-600 mb-10 text-lg">
          Thank you, <span className="font-bold text-primary">{formData.fullName}</span>! 
          Your appointment for <span className="font-bold text-secondary">{formData.service}</span> 
          on <span className="font-bold text-accent">{formData.date}</span> at {formData.time} has been scheduled. 
          We'll send a confirmation to your email shortly.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="bg-gradient-to-r from-primary to-secondary text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95"
        >
          Book Another Appointment
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-8 md:p-12 rounded-[3rem] shadow-2xl border border-white/50 relative overflow-hidden group"
    >
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Secure Your Slot</span>
        </div>
        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Book Your Appointment</h2>
        <p className="text-gray-600">Fill out the form below and we'll handle the rest.</p>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-600 font-medium">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Full Name */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <User className="w-4 h-4 text-primary" /> Full Name
            </label>
            <input
              required
              type="text"
              placeholder="Jane Doe"
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-gray-400"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
          </div>

          {/* Contact Number */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <Phone className="w-4 h-4 text-primary" /> Contact Number
            </label>
            <input
              required
              type="tel"
              placeholder="+1 (555) 000-0000"
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-gray-400"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <Mail className="w-4 h-4 text-primary" /> Email Address
            </label>
            <input
              required
              type="email"
              placeholder="jane@example.com"
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-gray-400"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          {/* Service Selection */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <Sparkles className="w-4 h-4 text-primary" /> Service Selection
            </label>
            <select
              required
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all appearance-none cursor-pointer"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            >
              <option value="" disabled>Select a service</option>
              {services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} - {(() => {
                    const priceStr = String(s.price || '');
                    const currency = settings.currency || '$';
                    if (priceStr.toLowerCase().includes('quote')) return priceStr;
                    const cleanPrice = priceStr.replace(/^[^\d]+/, '');
                    return `${currency}${cleanPrice}`;
                  })()}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Date */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <Calendar className="w-4 h-4 text-primary" /> Preferred Date
            </label>
            <select
              required
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all appearance-none cursor-pointer"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value, time: '' })}
            >
              <option value="" disabled>Select a date</option>
              {availability.filter(day => !day.isClosed).map((day) => (
                <option key={day.id} value={day.date}>
                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Time */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <Clock className="w-4 h-4 text-primary" /> Preferred Time
            </label>
            <select
              required
              disabled={!formData.date}
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            >
              <option value="" disabled>Select a time slot</option>
              {availableSlots.map((slot: any, i) => {
                // Extremely flexible time detection
                let slotTime = '';
                if (typeof slot === 'string') {
                  slotTime = slot;
                } else if (slot && typeof slot === 'object') {
                  slotTime = slot.time || slot.slot || slot.hour || slot.label || slot.startTime || slot.start || '';
                  
                  if (!slotTime) {
                    const possibleTime = Object.values(slot).find(val => 
                      typeof val === 'string' && 
                      (val.includes(':') || /^\d{1,2}(am|pm)$/i.test(val))
                    );
                    if (possibleTime) slotTime = possibleTime as string;
                  }
                }
                return (
                  <option key={i} value={slotTime}>{slotTime || 'TBD'}</option>
                );
              })}
            </select>
          </div>

          {/* Facebook */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <Facebook className="w-4 h-4 text-primary" /> Facebook (Optional)
            </label>
            <input
              type="text"
              placeholder="facebook.com/username"
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-gray-400"
              value={formData.facebook}
              onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
            />
          </div>

          {/* Instagram */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
              <Instagram className="w-4 h-4 text-primary" /> Instagram (Optional)
            </label>
            <input
              type="text"
              placeholder="@username"
              className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-gray-400"
              value={formData.instagram}
              onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
            />
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700 flex items-center gap-2 ml-2">
            <MessageSquare className="w-4 h-4 text-primary" /> Notes / Special Requests
          </label>
          <textarea
            rows={4}
            placeholder="Tell us about your preferences or any specific nail art ideas..."
            className="w-full bg-white/50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-gray-400 resize-none"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className={cn(
            "w-full bg-gradient-to-r from-primary to-secondary text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:shadow-primary/40 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-3",
            isSubmitting && "opacity-70 cursor-not-allowed"
          )}
        >
          {isSubmitting ? (
            <>
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Sparkles className="w-6 h-6" />
              Confirm Booking
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}

