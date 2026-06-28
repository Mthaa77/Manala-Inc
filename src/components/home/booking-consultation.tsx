'use client';

import { useState, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const FONT_DISPLAY = 'var(--font-fraunces), var(--font-cormorant), Georgia, "Times New Roman", serif';
const FONT_UI = 'var(--font-jakarta), system-ui, -apple-system, sans-serif';
const FONT_MONO = 'var(--font-plex-mono), ui-monospace, "SF Mono", monospace';

// Available consultation time slots
const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
];

type BookingStep = 'date' | 'time' | 'details' | 'confirmation';

interface BookingData {
  date: string | null;
  time: string | null;
  name: string;
  email: string;
  phone: string;
  matter: string;
}

export function BookingConsultation() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<BookingStep>('date');
  const [booking, setBooking] = useState<BookingData>({
    date: null,
    time: null,
    name: '',
    email: '',
    phone: '',
    matter: '',
  });
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Generate calendar days for current month
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (number | null)[] = Array(startingDayOfWeek).fill(null);
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  }, [currentMonth]);

  const isDateAvailable = (day: number): boolean => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // Available from tomorrow onwards, up to 30 days
    return date > today && date <= new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
  };

  const handleDateSelect = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const dateStr = selectedDate.toISOString().split('T')[0];
    setBooking({ ...booking, date: dateStr });
    setStep('time');
  };

  const handleTimeSelect = (time: string) => {
    setBooking({ ...booking, time });
    setStep('details');
  };

  const handleDetailsChange = (field: keyof Omit<BookingData, 'date' | 'time'>, value: string) => {
    setBooking({ ...booking, [field]: value });
  };

  const handleSubmit = () => {
    // Validate all fields
    if (!booking.date || !booking.time || !booking.name || !booking.email || !booking.phone || !booking.matter) {
      alert('Please fill in all fields');
      return;
    }
    setStep('confirmation');
  };

  const handleReset = () => {
    setStep('date');
    setBooking({ date: null, time: null, name: '', email: '', phone: '', matter: '' });
    setCurrentMonth(new Date());
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-ivory relative overflow-hidden">
      {/* Atmospheric accents */}
      <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-forest/8 blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute -bottom-24 -left-40 w-80 h-80 rounded-full bg-brass/6 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16 text-center max-w-2xl mx-auto"
        >
          <h2
            className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-charcoal mb-4"
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
          >
            Book a Confidential Consultation
          </h2>
          <p className="text-base md:text-lg text-stone leading-relaxed" style={{ fontFamily: FONT_UI }}>
            Schedule a 60-minute consultation with our team to discuss your matter, explore options, and understand next steps.
          </p>
        </motion.div>

        {/* Booking Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-2xl"
        >
          <div className="relative rounded-2xl overflow-hidden border border-brass/20 bg-gradient-ivory shadow-premium-xl">
            {/* Inner gradient and patterns */}
            <div aria-hidden className="absolute inset-0 pointer-events-none bg-mesh-brass-glow opacity-60" />
            <div aria-hidden className="absolute inset-0 pointer-events-none pattern-diagonal opacity-40" />
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{
                background:
                  'linear-gradient(to right, transparent, rgba(194,166,121,0.8), rgba(176,117,86,0.6), rgba(168,138,87,0.8), transparent)',
              }}
            />

            {/* Progress Indicator */}
            <div className="relative px-6 md:px-10 pt-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  {(['date', 'time', 'details', 'confirmation'] as const).map((s, i) => (
                    <div key={s} className="flex items-center gap-3">
                      <div
                        className={cn(
                          'h-10 w-10 rounded-full flex items-center justify-center font-medium text-sm transition-all duration-300',
                          ((['date', 'time', 'details'].includes(step) && i < (['date', 'time', 'details'].indexOf(step as any) + 1)) || step === 'confirmation')
                            ? 'bg-gradient-brass text-ivory shadow-brass'
                            : 'bg-ivory-deep text-stone'
                        )}
                        style={{ fontFamily: FONT_MONO }}
                      >
                        {i + 1}
                      </div>
                      {i < 3 && <div className={cn('h-1 w-8 transition-all duration-300', ((['date', 'time', 'details'].includes(step) && i < ['date', 'time', 'details'].indexOf(step as any)) || step === 'confirmation') ? 'bg-brass' : 'bg-ivory-deep/30')} />}
                    </div>
                  ))}
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-stone" style={{ fontFamily: FONT_MONO }}>
                  {step === 'date' && 'Select Date'}
                  {step === 'time' && 'Select Time'}
                  {step === 'details' && 'Your Details'}
                  {step === 'confirmation' && 'Confirmed'}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="relative px-6 md:px-10 py-8 md:py-10 min-h-[500px]">
              <AnimatePresence mode="wait" initial={false}>
                {step === 'date' && (
                  <motion.div
                    key="date-picker"
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? false : { opacity: 0, x: -24 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-2xl md:text-[1.75rem] leading-tight text-charcoal mb-6" style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}>
                      When works best for you?
                    </h3>

                    {/* Calendar */}
                    <div className="mb-8">
                      {/* Month header */}
                      <div className="flex items-center justify-between mb-6">
                        <button
                          type="button"
                          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                          className="p-2 hover:bg-ivory-deep rounded-lg transition-colors"
                          aria-label="Previous month"
                        >
                          <ChevronLeft className="h-5 w-5 text-brass" />
                        </button>
                        <h4 className="text-lg font-medium text-charcoal" style={{ fontFamily: FONT_DISPLAY }}>
                          {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                          className="p-2 hover:bg-ivory-deep rounded-lg transition-colors"
                          aria-label="Next month"
                        >
                          <ChevronRight className="h-5 w-5 text-brass" />
                        </button>
                      </div>

                      {/* Weekdays header */}
                      <div className="grid grid-cols-7 gap-2 mb-3">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                          <div key={day} className="text-center text-xs font-semibold text-stone uppercase tracking-wide py-2">
                            {day}
                          </div>
                        ))}
                      </div>

                      {/* Calendar days */}
                      <div className="grid grid-cols-7 gap-2">
                        {calendarDays.map((day, i) => (
                          <div key={i}>
                            {day === null ? (
                              <div />
                            ) : (
                              <button
                                type="button"
                                onClick={() => isDateAvailable(day) && handleDateSelect(day)}
                                disabled={!isDateAvailable(day)}
                                className={cn(
                                  'w-full h-10 rounded-lg text-sm font-medium transition-all duration-300',
                                  booking.date === new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toISOString().split('T')[0]
                                    ? 'bg-gradient-brass text-ivory shadow-brass'
                                    : isDateAvailable(day)
                                    ? 'bg-ivory-deep text-charcoal hover:border-brass hover:shadow-premium-sm border border-transparent'
                                    : 'bg-ivory-deep/40 text-stone/40 cursor-not-allowed'
                                )}
                              >
                                {day}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Helper text */}
                    <p className="text-xs text-stone text-center" style={{ fontFamily: FONT_MONO }}>
                      Available dates shown. All consultations are conducted via video call or phone.
                    </p>
                  </motion.div>
                )}

                {step === 'time' && (
                  <motion.div
                    key="time-picker"
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? false : { opacity: 0, x: -24 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="mb-6">
                      <h3 className="text-2xl md:text-[1.75rem] leading-tight text-charcoal mb-2" style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}>
                        What time works?
                      </h3>
                      <p className="text-sm text-stone">Selected: {formatDate(booking.date)}</p>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-8">
                      {TIME_SLOTS.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => handleTimeSelect(time)}
                          className={cn(
                            'px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 border',
                            booking.time === time
                              ? 'bg-gradient-brass text-ivory shadow-brass border-transparent'
                              : 'bg-ivory-deep text-charcoal border-ivory-deep/70 hover:border-brass/50 hover:shadow-premium-sm'
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep('date')}
                      className="text-xs uppercase tracking-[0.18em] text-stone hover:text-brass transition-colors"
                      style={{ fontFamily: FONT_MONO }}
                    >
                      ← Change date
                    </button>
                  </motion.div>
                )}

                {step === 'details' && (
                  <motion.div
                    key="details-form"
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? false : { opacity: 0, x: -24 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-2xl md:text-[1.75rem] leading-tight text-charcoal mb-6" style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}>
                      Tell us about yourself
                    </h3>

                    <div className="space-y-4 mb-8">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2" style={{ fontFamily: FONT_UI }}>
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={booking.name}
                          onChange={(e) => handleDetailsChange('name', e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-lg border border-ivory-deep/70 bg-ivory/50 text-charcoal placeholder-stone/50 focus:outline-none focus:border-brass focus:shadow-premium-sm transition-all"
                          style={{ fontFamily: FONT_UI }}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2" style={{ fontFamily: FONT_UI }}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={booking.email}
                          onChange={(e) => handleDetailsChange('email', e.target.value)}
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-lg border border-ivory-deep/70 bg-ivory/50 text-charcoal placeholder-stone/50 focus:outline-none focus:border-brass focus:shadow-premium-sm transition-all"
                          style={{ fontFamily: FONT_UI }}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2" style={{ fontFamily: FONT_UI }}>
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={booking.phone}
                          onChange={(e) => handleDetailsChange('phone', e.target.value)}
                          placeholder="+27 123 456 7890"
                          className="w-full px-4 py-3 rounded-lg border border-ivory-deep/70 bg-ivory/50 text-charcoal placeholder-stone/50 focus:outline-none focus:border-brass focus:shadow-premium-sm transition-all"
                          style={{ fontFamily: FONT_UI }}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-2" style={{ fontFamily: FONT_UI }}>
                          Briefly describe your matter
                        </label>
                        <textarea
                          value={booking.matter}
                          onChange={(e) => handleDetailsChange('matter', e.target.value)}
                          placeholder="E.g., Employment dispute, commercial contract review, etc."
                          rows={4}
                          className="w-full px-4 py-3 rounded-lg border border-ivory-deep/70 bg-ivory/50 text-charcoal placeholder-stone/50 focus:outline-none focus:border-brass focus:shadow-premium-sm transition-all resize-none"
                          style={{ fontFamily: FONT_UI }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep('time')}
                        className="px-6 py-3 rounded-full border border-charcoal/15 bg-ivory text-charcoal text-sm font-medium transition-all duration-300 hover:border-brass hover:text-brass"
                        style={{ fontFamily: FONT_UI }}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="flex-1 px-6 py-3 rounded-full bg-charcoal text-ivory text-sm font-medium transition-all duration-300 hover:bg-forest hover:shadow-premium-md"
                        style={{ fontFamily: FONT_UI }}
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 'confirmation' && (
                  <motion.div
                    key="confirmation"
                    initial={reduce ? false : { opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-forest/10 border border-forest/20 mb-6">
                      <CheckCircle2 className="h-10 w-10 text-forest" />
                    </div>

                    <h3 className="text-2xl md:text-[1.75rem] leading-tight text-charcoal mb-3" style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}>
                      Consultation Booked
                    </h3>
                    <p className="text-base text-stone max-w-xl mx-auto mb-8" style={{ fontFamily: FONT_UI }}>
                      Thank you, {booking.name}. A confirmation email has been sent to {booking.email} with a link to join your consultation via video call.
                    </p>

                    {/* Summary */}
                    <div className="mx-auto max-w-sm mb-8 space-y-3 text-left">
                      <div className="flex items-start gap-4 p-4 rounded-lg border border-ivory-deep/60 bg-ivory/60">
                        <Calendar className="h-5 w-5 text-brass shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-stone mb-1" style={{ fontFamily: FONT_MONO }}>
                            Date
                          </p>
                          <p className="text-sm font-medium text-charcoal">{formatDate(booking.date)}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-lg border border-ivory-deep/60 bg-ivory/60">
                        <Clock className="h-5 w-5 text-brass shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-stone mb-1" style={{ fontFamily: FONT_MONO }}>
                            Time
                          </p>
                          <p className="text-sm font-medium text-charcoal">{booking.time} SAST</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-lg border border-ivory-deep/60 bg-ivory/60">
                        <MapPin className="h-5 w-5 text-brass shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-stone mb-1" style={{ fontFamily: FONT_MONO }}>
                            Format
                          </p>
                          <p className="text-sm font-medium text-charcoal">Video Call or Phone</p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-ivory text-sm font-medium transition-all duration-300 hover:bg-forest hover:shadow-premium-md"
                      style={{ fontFamily: FONT_UI }}
                    >
                      Book Another Consultation
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Footer caption */}
          <p className="mt-5 text-center text-[11px] uppercase tracking-[0.18em] text-stone" style={{ fontFamily: FONT_MONO }}>
            100% confidential · No obligation · Attorney-client privilege applies
          </p>
        </motion.div>
      </div>
    </section>
  );
}
