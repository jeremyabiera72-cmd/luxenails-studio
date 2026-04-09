import { motion } from 'motion/react';
import { Sparkles, Calendar, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { useFirebase } from '@/src/App';
import { cn } from '@/src/lib/utils';

export default function AvailabilityPreview({ onSelectSlot }: { onSelectSlot?: (date: string, time: string) => void }) {
  const { availability, isLoading } = useFirebase();

  if (isLoading) {
    return (
      <div className="py-24 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500">Fetching real-time availability...</p>
      </div>
    );
  }

  // Get next 3 days of availability
  const upcomingAvailability = availability.slice(0, 3);

  return (
    <section id="availability" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-bold mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span>Live Availability</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Real-Time <span className="text-gradient">Openings</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our schedule is synced instantly with our studio. Pick a time that 
            works for you and book in seconds.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {upcomingAvailability.length > 0 ? (
            upcomingAvailability.map((day, index) => (
              <motion.div
                key={day.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-[2.5rem] border border-gray-100 relative group overflow-hidden"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">
                        {new Date(day.date).toLocaleDateString('en-US', { weekday: 'long' })}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  {day.isClosed ? (
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-wider">
                      Closed
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-[10px] font-bold uppercase tracking-wider">
                      Open
                    </span>
                  )}
                </div>

                {day.isClosed ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <AlertCircle className="w-12 h-12 text-gray-300 mb-4" />
                    <p className="text-gray-400 font-medium">Studio is closed today</p>
                  </div>
                ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {day.slots.map((slot: any, sIndex) => {
                        // Extremely flexible time detection
                        let slotTime = '';
                        if (typeof slot === 'string') {
                          slotTime = slot;
                        } else if (slot && typeof slot === 'object') {
                          // Try common field names
                          slotTime = slot.time || slot.slot || slot.hour || slot.label || slot.startTime || slot.start || '';
                          
                          // If still empty, look for any string that looks like a time (e.g., "09:00", "9am", "14:00")
                          if (!slotTime) {
                            const possibleTime = Object.values(slot).find(val => 
                              typeof val === 'string' && 
                              (val.includes(':') || /^\d{1,2}(am|pm)$/i.test(val))
                            );
                            if (possibleTime) slotTime = possibleTime as string;
                          }
                          
                          // If still empty, maybe the key itself is the time?
                          if (!slotTime) {
                            const keys = Object.keys(slot);
                            const possibleKey = keys.find(k => k.includes(':') || /^\d{1,2}(am|pm)$/i.test(k));
                            if (possibleKey) slotTime = possibleKey;
                          }
                        }

                        const isBooked = slot.isBooked === true || slot.booked === true || slot.status === 'booked' || slot.status === 'busy';
                        const isAvailable = slot.isAvailable === true || slot.available === true || slot.status === 'available' || slot.status === 'open' || (slot.isAvailable === undefined && !isBooked);

                        return (
                          <button
                            key={sIndex}
                            disabled={!isAvailable || isBooked}
                            onClick={() => isAvailable && !isBooked && onSelectSlot?.(day.date, slotTime)}
                            className={cn(
                              "p-3 rounded-xl border text-center transition-all",
                              isBooked 
                                ? "bg-red-50 border-red-100 text-red-400 opacity-60 cursor-not-allowed" 
                                : !isAvailable
                                  ? "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
                                  : "bg-white border-gray-100 text-gray-700 hover:border-primary hover:text-primary hover:shadow-lg cursor-pointer active:scale-95"
                            )}
                          >
                            <div className="flex items-center justify-center gap-2 mb-1">
                              <Clock className="w-3 h-3" />
                              <span className="text-xs font-bold">{slotTime || 'TBD'}</span>
                            </div>
                            <div className="flex items-center justify-center gap-1">
                              {isBooked ? (
                                <XCircle className="w-3 h-3" />
                              ) : isAvailable ? (
                                <CheckCircle2 className="w-3 h-3" />
                              ) : (
                                <AlertCircle className="w-3 h-3" />
                              )}
                              <span className="text-[10px] font-medium uppercase tracking-tight">
                                {isBooked ? 'Booked' : isAvailable ? 'Available' : 'Unavailable'}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                )}
              </motion.div>
            ))
          ) : (
            <div className="col-span-3 glass p-12 rounded-[3rem] text-center">
              <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No upcoming availability found. Please check back later.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
