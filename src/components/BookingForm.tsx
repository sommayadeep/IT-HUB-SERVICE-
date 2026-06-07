import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { 
  User, Phone, Mail, Laptop, Wrench, 
  ChevronRight, ChevronLeft, CheckCircle2, ArrowRight, Loader2 
} from 'lucide-react';
import { useMutation } from '@tanstack/react-query';

// Zod Validation Schemas
const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Phone must be exactly 10 digits'),
  email: z.string().email('Please enter a valid email address'),
  deviceType: z.string().min(1, 'Please select your device type'),
  issueDescription: z.string().min(10, 'Please describe the issue in at least 10 characters'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    deviceType: '',
    issueDescription: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [submittedData, setSubmittedData] = useState<any>(null);

  // API submit mutation
  const submitMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const response = await fetch('http://localhost:5001/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit booking. Please check your network.');
      }
      return response.json();
    },
    onSuccess: (resData) => {
      setSubmittedData(resData.data || formData);
      setStep(3); // Success Screen
    },
    onError: (err: any) => {
      alert(err.message || 'Something went wrong. Booking saved to file if server was running.');
    }
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name as keyof BookingFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateStep = (currentStep: number) => {
    const fieldsToValidate: (keyof BookingFormData)[] = 
      currentStep === 1 
        ? ['name', 'phone', 'email'] 
        : ['deviceType', 'issueDescription'];

    const stepData = fieldsToValidate.reduce((acc, field) => {
      acc[field] = formData[field];
      return acc;
    }, {} as any);

    // Dynamic partial schema
    const stepSchema = z.object(
      fieldsToValidate.reduce((acc, field) => {
        acc[field] = bookingSchema.shape[field];
        return acc;
      }, {} as any)
    );

    const parseResult = stepSchema.safeParse(stepData);
    if (!parseResult.success) {
      const newErrors: Partial<Record<keyof BookingFormData, string>> = {};
      parseResult.error.issues.forEach(issue => {
        const field = issue.path[0] as keyof BookingFormData;
        newErrors[field] = issue.message;
      });
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleNext = () => {
    if (validateStep(1)) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(2)) {
      submitMutation.mutate(formData);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      deviceType: '',
      issueDescription: '',
    });
    setErrors({});
    setStep(1);
    setSubmittedData(null);
    onClose();
  };

  const deviceTypes = [
    { value: 'Laptop', label: 'Laptop Repair' },
    { value: 'Desktop', label: 'Desktop Repair' },
    { value: 'Gaming PC', label: 'Gaming PC Build / Repair' },
    { value: 'Printer', label: 'Printer Service' },
    { value: 'CCTV', label: 'CCTV Installation / Issue' },
    { value: 'Networking', label: 'LAN / Wi-Fi Networking' },
    { value: 'Rental Request', label: 'Leasing / Rental Query' },
    { value: 'Other', label: 'Other Tech Issue' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-6">
      {/* Backdrop click to close */}
      {step !== 3 && <div className="absolute inset-0 cursor-pointer" onClick={onClose} />}

      <motion.div
        className="w-full max-w-lg glass-card rounded-3xl border border-white/10 relative overflow-hidden bg-gradient-to-b from-dark-slate to-dark-pure"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      >
        {/* Top visual neon bar */}
        <div className="h-1.5 w-full bg-cyber-gradient" />

        {/* Close button (only when not on success screen) */}
        {step !== 3 && (
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors cursor-pointer p-1.5 bg-white/5 rounded-full"
            aria-label="Close form"
          >
            &times;
          </button>
        )}

        <div className="p-8">
          {/* Header */}
          {step !== 3 && (
            <div className="mb-6">
              <h3 className="text-2xl font-black text-white tracking-wide">
                Book A Repair Service
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Fill out the details below to schedule your engineering appointment.
              </p>
              
              {/* Progress Steps Indicators */}
              <div className="flex items-center gap-2 mt-6">
                <div className={`h-1.5 flex-grow rounded-full transition-colors duration-300 ${step >= 1 ? 'bg-cyber-cyan' : 'bg-white/10'}`} />
                <div className={`h-1.5 flex-grow rounded-full transition-colors duration-300 ${step >= 2 ? 'bg-cyber-cyan' : 'bg-white/10'}`} />
              </div>
            </div>
          )}

          {/* Form Content */}
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-4"
                >
                  <h4 className="text-sm font-extrabold text-cyber-cyan uppercase tracking-wider mb-2">Step 1: Contact Details</h4>

                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-300">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-slate-500 text-sm focus:border-cyber-cyan/40 focus:outline-none transition-all"
                      />
                    </div>
                    {errors.name && <span className="text-xs text-red-400 mt-0.5">{errors.name}</span>}
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs font-semibold text-slate-300">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit mobile number"
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-slate-500 text-sm focus:border-cyber-cyan/40 focus:outline-none transition-all"
                      />
                    </div>
                    {errors.phone && <span className="text-xs text-red-400 mt-0.5">{errors.phone}</span>}
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-300">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-slate-500 text-sm focus:border-cyber-cyan/40 focus:outline-none transition-all"
                      />
                    </div>
                    {errors.email && <span className="text-xs text-red-400 mt-0.5">{errors.email}</span>}
                  </div>

                  {/* Next Action Button */}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm shadow-md shadow-cyan-500/15 cursor-pointer mt-6 flex items-center justify-center gap-2 hover:brightness-110"
                  >
                    Continue
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-4"
                >
                  <h4 className="text-sm font-extrabold text-cyber-cyan uppercase tracking-wider mb-2">Step 2: Service Requirements</h4>

                  {/* Device Select */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="deviceType" className="text-xs font-semibold text-slate-300">Select Tech/Device Type</label>
                    <div className="relative">
                      <Laptop className="absolute left-4 top-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                      <select
                        id="deviceType"
                        name="deviceType"
                        value={formData.deviceType}
                        onChange={handleInputChange}
                        className="w-full pl-11 pr-4 py-3 bg-slate-900 border border-white/5 rounded-xl text-white text-sm focus:border-cyber-cyan/40 focus:outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select Device Type</option>
                        {deviceTypes.map(d => (
                          <option key={d.value} value={d.value}>{d.label}</option>
                        ))}
                      </select>
                    </div>
                    {errors.deviceType && <span className="text-xs text-red-400 mt-0.5">{errors.deviceType}</span>}
                  </div>

                  {/* Issue Description */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="issueDescription" className="text-xs font-semibold text-slate-300">Describe the Issue</label>
                    <div className="relative">
                      <Wrench className="absolute left-4 top-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                      <textarea
                        id="issueDescription"
                        name="issueDescription"
                        value={formData.issueDescription}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Please detail the problem (e.g. laptop not charging, liquid spill, custom loop leaking...)"
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-slate-500 text-sm focus:border-cyber-cyan/40 focus:outline-none transition-all resize-none"
                      />
                    </div>
                    {errors.issueDescription && <span className="text-xs text-red-400 mt-0.5">{errors.issueDescription}</span>}
                  </div>

                  {/* Nav Actions */}
                  <div className="flex items-center gap-4 mt-6">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-bold text-sm border border-white/5 cursor-pointer flex items-center justify-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitMutation.isPending}
                      className="flex-grow py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm shadow-md shadow-cyan-500/15 cursor-pointer flex items-center justify-center gap-2 hover:brightness-110 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {submitMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting Booking...
                        </>
                      ) : (
                        <>
                          Confirm Booking
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && submittedData && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center text-center py-6"
                >
                  {/* Glowing success check */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-cyan-500/10 border-2 border-cyber-cyan flex items-center justify-center text-cyber-cyan mb-6 shadow-lg shadow-cyan-500/20"
                  >
                    <CheckCircle2 className="w-10 h-10 animate-pulse" />
                  </motion.div>

                  <h3 className="text-2xl font-black text-white tracking-wide">
                    Service Booked Successfully!
                  </h3>
                  <p className="text-slate-400 text-xs mt-1.5 max-w-sm">
                    Your request was stored. Our certified engineers will contact you shortly to confirm your time slot.
                  </p>

                  {/* Summary ticket detail */}
                  <div className="w-full bg-white/[0.02] border border-white/5 rounded-2xl p-5 mt-8 flex flex-col gap-3.5 text-left text-xs text-slate-300">
                    <div className="flex justify-between border-b border-white/5 pb-2.5">
                      <span className="text-slate-500 font-bold uppercase">Booking ID</span>
                      <span className="text-cyber-cyan font-bold font-mono">{submittedData._id || 'Pending...'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-bold uppercase">Client Name</span>
                      <span className="text-white font-medium">{submittedData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-bold uppercase">Device Category</span>
                      <span className="text-white font-medium">{submittedData.deviceType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-bold uppercase">Phone Contact</span>
                      <span className="text-white font-medium">+91 {submittedData.phone}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 px-8 py-3 rounded-full bg-cyber-gradient text-white text-sm font-bold shadow-md shadow-cyan-500/15 cursor-pointer border border-cyber-cyan/25 hover:brightness-110"
                  >
                    Return to Site
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
