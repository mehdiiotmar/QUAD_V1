import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { submitBooking } from '../utils/bookingLogic';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const times = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
const today = format(new Date(), 'yyyy-MM-dd');

export default function BookingForm() {
  const [successModal, setSuccessModal] = useState(false);
  const [slotError, setSlotError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLang();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setSlotError('');
    setIsSubmitting(true);
    try {
      const result = await submitBooking(data);
      if (result.success) {
        setSuccessModal(true);
        reset();
      } else {
        setSlotError(t.booking.slotFull);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError) =>
    `w-full bg-dark border ${
      hasError ? 'border-red-500' : 'border-white/10'
    } focus:border-primary outline-none text-textLight font-body text-sm px-4 py-3 rounded-xl transition-colors duration-200 placeholder:text-textLight/30`;

  const labelClass = 'font-condensed font-semibold text-sm uppercase tracking-wider text-textLight/60 mb-1.5 block';

  const services = t.offers.packages.map(p => p.title);

  return (
    <section id="booking" className="py-20 md:py-28 bg-dark2">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-condensed font-semibold text-sm uppercase tracking-[0.3em] text-primary">
            {t.booking.sectionTag}
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-textLight mt-2">
            {t.booking.sectionTitle}
          </h2>
          <p className="font-body text-textLight/60 mt-4">
            {t.booking.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-card border border-white/5 rounded-3xl p-6 md:p-10"
        >
          {slotError && (
            <div className="flex items-start gap-3 bg-hot/10 border border-hot/30 rounded-xl p-4 mb-6">
              <AlertTriangle size={18} className="text-hot mt-0.5 flex-shrink-0" />
              <p className="font-body text-sm text-hot">{slotError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className={labelClass}>{t.booking.service}</label>
                <select
                  className={inputClass(errors.service)}
                  {...register('service', { required: t.booking.errors.service })}
                >
                  <option value="">{t.booking.selectPackage}</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-red-500 text-xs font-body mt-1">{errors.service.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>{t.booking.date}</label>
                <input
                  type="date"
                  min={today}
                  className={inputClass(errors.date)}
                  {...register('date', { required: t.booking.errors.date })}
                />
                {errors.date && (
                  <p className="text-red-500 text-xs font-body mt-1">{errors.date.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>{t.booking.time}</label>
                <select
                  className={inputClass(errors.time)}
                  {...register('time', { required: t.booking.errors.time })}
                >
                  <option value="">{t.booking.selectTime}</option>
                  {times.map((tm) => (
                    <option key={tm} value={tm}>{tm}</option>
                  ))}
                </select>
                {errors.time && (
                  <p className="text-red-500 text-xs font-body mt-1">{errors.time.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>{t.booking.people}</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  placeholder="1–30"
                  className={inputClass(errors.people)}
                  {...register('people', {
                    required: t.booking.errors.peopleRequired,
                    min: { value: 1, message: t.booking.errors.peopleMin },
                    max: { value: 30, message: t.booking.errors.peopleMax },
                  })}
                />
                {errors.people && (
                  <p className="text-red-500 text-xs font-body mt-1">{errors.people.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>{t.booking.name}</label>
                <input
                  type="text"
                  placeholder={t.booking.namePlaceholder}
                  className={inputClass(errors.name)}
                  {...register('name', { required: t.booking.errors.name })}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs font-body mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>{t.booking.phone}</label>
                <input
                  type="tel"
                  placeholder={t.booking.phonePlaceholder}
                  className={inputClass(errors.phone)}
                  {...register('phone', { required: t.booking.errors.phone })}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs font-body mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>{t.booking.email}</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className={inputClass(errors.email)}
                  {...register('email', {
                    required: t.booking.errors.email,
                    pattern: { value: /^\S+@\S+\.\S+$/, message: t.booking.errors.emailInvalid },
                  })}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs font-body mt-1">{errors.email.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>
                  {t.booking.specialRequests}{' '}
                  <span className="text-textLight/30 normal-case">{t.booking.optional}</span>
                </label>
                <textarea
                  rows={3}
                  placeholder={t.booking.specialPlaceholder}
                  className={`${inputClass(false)} resize-none`}
                  {...register('specialRequests')}
                />
              </div>
            </div>

            <div className="mt-8">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full font-condensed font-bold text-base uppercase tracking-widest bg-primary hover:bg-hot disabled:opacity-60 text-white py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.01]"
              >
                {isSubmitting ? t.booking.submitting : t.booking.submit}
              </button>
              <p className="text-center font-body text-sm text-textLight/50 mt-4">
                {t.booking.waNote}
              </p>
            </div>
          </form>
        </motion.div>
      </div>

      <AnimatePresence>
        {successModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSuccessModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 40 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="bg-card border border-primary/20 rounded-3xl p-8 md:p-12 max-w-md w-full text-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSuccessModal(false)}
                className="absolute top-4 right-4 text-textLight/40 hover:text-textLight transition-colors"
              >
                <X size={20} />
              </button>
              <CheckCircle size={56} className="text-primary mx-auto mb-4" />
              <h3 className="font-display text-4xl text-textLight mb-3">{t.booking.successTitle}</h3>
              <p className="font-body text-textLight/70 leading-relaxed">
                {t.booking.successDesc}
              </p>
              <p className="font-condensed font-semibold text-primary mt-4 text-sm uppercase tracking-wider">
                {t.booking.successTagline}
              </p>
              <button
                onClick={() => setSuccessModal(false)}
                className="mt-6 font-condensed font-bold text-sm uppercase tracking-widest bg-primary hover:bg-hot text-white px-8 py-3 rounded-full transition-all duration-200"
              >
                {t.booking.close}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
