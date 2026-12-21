import React, { useState, useEffect } from 'react';
import { ENGAGEMENT_TYPES } from '../data/services';
import { EngagementType } from '../types';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  User,
  Phone,
  Mail,
  MapPin,
  Building,
  FileText,
  AlertCircle,
  ExternalLink,
  Download,
  RotateCcw,
  Sparkles,
  Globe,
} from 'lucide-react';

interface BookingSystemProps {
  preselectedEngagement?: string;
  preselectedProject?: string;
  onBookingSuccess?: (bookingId: string) => void;
}

interface AvailableSlot {
  timeSlot: string;
  available: boolean;
  reason?: string;
}

const COUNTRY_CODES = [
  { code: '+977', label: 'Nepal (+977)', flag: '🇳🇵' },
  { code: '+91', label: 'India (+91)', flag: '🇮🇳' },
  { code: '+1', label: 'US/Canada (+1)', flag: '🇺🇸' },
  { code: '+44', label: 'United Kingdom (+44)', flag: '🇬🇧' },
  { code: '+971', label: 'UAE (+971)', flag: '🇦🇪' },
  { code: '+61', label: 'Australia (+61)', flag: '🇦🇺' },
  { code: '+65', label: 'Singapore (+65)', flag: '🇸🇬' },
];

export const BookingSystem: React.FC<BookingSystemProps> = ({
  preselectedEngagement,
  preselectedProject,
  onBookingSuccess,
}) => {
  // Step 1: Engagement Type
  const [selectedEngagement, setSelectedEngagement] = useState<EngagementType>(() => {
    if (preselectedEngagement) {
      const match = ENGAGEMENT_TYPES.find(
        (e) =>
          e.title.toLowerCase().includes(preselectedEngagement.toLowerCase()) ||
          preselectedEngagement.toLowerCase().includes(e.title.toLowerCase())
      );
      if (match) return match;
    }
    return ENGAGEMENT_TYPES[0];
  });

  // Step 2: Date & Time
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  // Default to tomorrow
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const formatDateISO = (d: Date) => d.toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState<string>(formatDateISO(tomorrow));
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:00 AM');
  const [availableSlots, setAvailableSlots] = useState<AvailableSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Step 3: Client Details Form
  const [countryCode, setCountryCode] = useState('+977');
  const [phoneRaw, setPhoneRaw] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [projectType, setProjectType] = useState('Residential');
  const [description, setDescription] = useState(
    preselectedProject ? `Inquiring regarding ${preselectedProject} typology.` : ''
  );
  const [referralSource, setReferralSource] = useState('Architectural Digest / Editorial');

  // Step 4: Submission & State
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<any | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (preselectedEngagement) {
      const lower = preselectedEngagement.toLowerCase();
      const match = ENGAGEMENT_TYPES.find(
        (e) =>
          e.title.toLowerCase().includes(lower) ||
          lower.includes(e.title.toLowerCase()) ||
          (lower.includes('interior') && e.id === 'interior-briefing') ||
          ((lower.includes('3d') || lower.includes('walkthrough')) &&
            e.id === 'visualization-review') ||
          ((lower.includes('working') || lower.includes('construction')) &&
            e.id === 'feasibility-review')
      );
      if (match) setSelectedEngagement(match);
    }
  }, [preselectedEngagement]);

  useEffect(() => {
    if (preselectedProject) {
      setDescription(`Inquiring regarding ${preselectedProject} typology.`);
    }
  }, [preselectedProject]);

  // Fetch available slots from backend whenever selectedDate changes
  useEffect(() => {
    let isCancelled = false;
    async function fetchSlots() {
      setLoadingSlots(true);
      try {
        const res = await fetch(`/api/available-slots?date=${selectedDate}`);
        if (res.ok) {
          const data = await res.json();
          if (!isCancelled) {
            setAvailableSlots(data.slots || []);
            // If current selectedTimeSlot is unavailable, auto-pick first available
            const matchingSlot = data.slots?.find(
              (s: AvailableSlot) => s.timeSlot === selectedTimeSlot
            );
            if (!matchingSlot?.available) {
              const firstOpen = data.slots?.find((s: AvailableSlot) => s.available);
              if (firstOpen) {
                setSelectedTimeSlot(firstOpen.timeSlot);
              }
            }
          }
        }
      } catch (err) {
        console.warn('Could not fetch slot availability from server:', err);
      } finally {
        if (!isCancelled) setLoadingSlots(false);
      }
    }

    if (selectedDate) {
      fetchSlots();
    }

    return () => {
      isCancelled = true;
    };
  }, [selectedDate]);

  // Calendar calculations
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const renderCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const totalDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);

    const days = [];
    // Blank days before 1st of month
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 opacity-0" />);
    }

    // Days of current month
    for (let d = 1; d <= totalDays; d++) {
      const dateObj = new Date(year, month, d);
      const isPast =
        dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isSelected = selectedDate === dateStr;
      const isToday =
        d === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear();

      days.push(
        <button
          key={dateStr}
          type="button"
          disabled={isPast}
          onClick={() => setSelectedDate(dateStr)}
          className={`h-10 text-xs font-sans rounded-sm transition-all duration-200 flex flex-col items-center justify-center cursor-pointer ${
            isSelected
              ? 'bg-[#C9A84C] text-[#111111] font-bold shadow-md'
              : isPast
              ? 'text-white/20 cursor-not-allowed'
              : 'text-[#F7F4EF] hover:bg-white/10 hover:text-[#C9A84C]'
          }`}
        >
          <span>{d}</span>
          {isToday && (
            <span
              className={`w-1 h-1 rounded-full mt-0.5 ${
                isSelected ? 'bg-[#111111]' : 'bg-[#C9A84C]'
              }`}
            />
          )}
        </button>
      );
    }

    return days;
  };

  // Form Validation
  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!fullName.trim()) {
      errors.fullName = 'Full name is required.';
    }
    if (!phoneRaw.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (phoneRaw.replace(/\D/g, '').length < 7) {
      errors.phone = 'Please provide a valid contact number.';
    }
    if (!email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!projectLocation.trim()) {
      errors.projectLocation = 'Project city/district is required.';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleConfirmBooking = async () => {
    if (!validateForm()) {
      setActiveStep(3);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const fullPhone = `${countryCode} ${phoneRaw.trim()}`;

    try {
      const response = await fetch('/api/book-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          engagementType: `${selectedEngagement.title} (${selectedEngagement.durationLabel})`,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          fullName,
          phone: fullPhone,
          email,
          projectLocation,
          projectType,
          description,
          referralSource,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setSubmitError(
            'This time slot is no longer available. Please select another slot from Step 2.'
          );
          setActiveStep(2);
        } else {
          setSubmitError(data.error || 'Booking failed. Please try again.');
        }
        setSubmitting(false);
        return;
      }

      setConfirmedBooking(data);
      if (onBookingSuccess) {
        onBookingSuccess(data.referenceId);
      }
    } catch (err: any) {
      setSubmitError('Network failure connecting to booking server. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  const downloadIcsFile = () => {
    if (!confirmedBooking?.booking?.icsData) return;
    const blob = new Blob([confirmedBooking.booking.icsData], {
      type: 'text/calendar;charset=utf-8',
    });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `saam-consultation-${confirmedBooking.referenceId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetBookingForm = () => {
    setConfirmedBooking(null);
    setActiveStep(1);
    setFullName('');
    setPhoneRaw('');
    setEmail('');
    setDescription('');
    setSubmitError(null);
  };

  // If already confirmed, render success state
  if (confirmedBooking) {
    const booking = confirmedBooking.booking;
    return (
      <div className="bg-[#181818] border border-[#C9A84C]/40 p-8 sm:p-12 text-[#F7F4EF] rounded-sm shadow-2xl relative overflow-hidden">
        {/* Monogram pulse background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <div className="max-w-2xl mx-auto text-center relative z-10 space-y-6">
          {/* Circular Success Badge */}
          <div className="w-16 h-16 rounded-full border-2 border-[#C9A84C] bg-[#C9A84C]/10 text-[#C9A84C] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(201,168,76,0.3)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs uppercase font-sans tracking-[0.24em] text-[#C9A84C] font-semibold">
              Consultation Reserved · Google Calendar Synced
            </span>
            <h3
              className="font-serif text-3xl sm:text-4xl text-[#F7F4EF] font-medium tracking-tight mt-2"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              We Await Welcoming Your Vision
            </h3>
            <p className="text-sm font-sans text-[#8A8A8A] mt-2">
              Reference Code:{' '}
              <strong className="text-[#C9A84C] font-mono tracking-wider">
                {confirmedBooking.referenceId}
              </strong>
            </p>
          </div>

          {/* Booking Summary Plaque */}
          <div className="p-6 bg-[#121212] border border-white/10 text-left space-y-3 rounded-sm text-xs font-sans">
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-[#8A8A8A]">Engagement:</span>
              <span className="text-[#F7F4EF] font-medium">{booking.engagementType}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-[#8A8A8A]">Date & Nepal Time:</span>
              <span className="text-[#C9A84C] font-medium">
                {booking.date} · {booking.timeSlot} (NPT / UTC+5:45)
              </span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-[#8A8A8A]">Client Name:</span>
              <span className="text-[#F7F4EF] font-medium">{booking.fullName}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-[#8A8A8A]">Location / Type:</span>
              <span className="text-[#F7F4EF]">
                {booking.projectLocation} ({booking.projectType})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8A8A8A]">Studio Lead:</span>
              <span className="text-[#4A6FA5] font-medium">
                Saam Architect Studio · Pidari Chowk
              </span>
            </div>
          </div>

          {/* Calendar Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Direct Google Calendar Add Link */}
            <a
              href={booking.googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#DFBF68] text-[#111111] font-sans font-semibold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2"
            >
              <span>Add to Google Calendar</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Download .ICS File */}
            <button
              onClick={downloadIcsFile}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-white/20 hover:border-[#C9A84C] text-[#F7F4EF] font-sans text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#4A6FA5]" />
              <span>Download .ICS (Apple/Outlook)</span>
            </button>
          </div>

          {/* Email Notification Status */}
          <div className="p-4 bg-[#141414] border border-[#4A6FA5]/30 text-xs font-sans text-[#8A8A8A] text-left flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#4A6FA5] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[#F7F4EF]">
                Confirmation receipt dispatched to <strong className="text-[#C9A84C]">{booking.email}</strong>.
              </p>
              <p className="mt-0.5 text-[11px]">
                A duplicate internal dossier has been routed to the principal desk at{' '}
                <span className="text-[#4A6FA5]">architectsaam@gmail.com</span>.
              </p>
            </div>
          </div>

          {/* Reset / Book another */}
          <button
            onClick={resetBookingForm}
            className="text-xs uppercase font-sans tracking-widest text-[#8A8A8A] hover:text-[#C9A84C] transition-colors flex items-center justify-center gap-1.5 mx-auto pt-4 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Book Another Session</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="booking-container" className="bg-[#161616] border border-[#C9A84C]/30 text-[#F7F4EF] rounded-sm shadow-2xl p-6 sm:p-10">
      {/* 4-Step Progress Indicator Header */}
      <div className="mb-10 pb-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          {[
            { num: 1, label: 'Engagement' },
            { num: 2, label: 'Date & Time' },
            { num: 3, label: 'Client Dossier' },
            { num: 4, label: 'Summary' },
          ].map((s) => {
            const isCurrent = activeStep === s.num;
            const isCompleted = activeStep > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num <= activeStep) setActiveStep(s.num as any);
                }}
                className={`flex items-center gap-2 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'text-[#C9A84C]'
                    : isCompleted
                    ? 'text-[#F7F4EF]'
                    : 'text-[#8A8A8A]'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-sans font-semibold transition-all ${
                    isCurrent
                      ? 'bg-[#C9A84C] text-[#111111]'
                      : isCompleted
                      ? 'bg-[#4A6FA5] text-white'
                      : 'border border-white/20 text-[#8A8A8A]'
                  }`}
                >
                  {isCompleted ? '✓' : s.num}
                </div>
                <span className="hidden sm:inline text-xs uppercase font-sans tracking-wider">
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Global Error Banner */}
      {submitError && (
        <div className="mb-6 p-4 bg-red-950/40 border border-red-500/40 rounded-sm text-red-200 text-xs font-sans flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{submitError}</p>
            <p className="mt-0.5 text-white/70">
              Please choose an alternative slot or contact us directly at +977 9851213911.
            </p>
          </div>
        </div>
      )}

      {/* STEP 1: SELECT ENGAGEMENT TYPE */}
      {activeStep === 1 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.24em] text-[#C9A84C] font-semibold">
              Step 01 of 04
            </span>
            <h3
              className="font-serif text-2xl sm:text-3xl text-[#F7F4EF] font-medium tracking-tight mt-1"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Select Engagement Type
            </h3>
            <p className="text-xs font-sans text-[#8A8A8A] mt-1">
              Choose the architectural consultation format aligned with your project phase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ENGAGEMENT_TYPES.map((item) => {
              const isSelected = selectedEngagement.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedEngagement(item)}
                  className={`p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between rounded-sm ${
                    isSelected
                      ? 'bg-[#1F1F1F] border-[#C9A84C] shadow-lg'
                      : 'bg-[#141414] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 bg-[#111111] text-[#C9A84C] text-[10px] uppercase font-sans tracking-widest font-semibold border border-[#C9A84C]/30 rounded-sm">
                        {item.feeLabel}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-sans text-[#8A8A8A]">
                        <Clock className="w-3 h-3 text-[#4A6FA5]" />
                        {item.durationLabel}
                      </span>
                    </div>

                    <h4
                      className={`font-serif text-xl ${
                        isSelected ? 'text-[#C9A84C]' : 'text-[#F7F4EF]'
                      }`}
                    >
                      {item.title}
                    </h4>

                    <p className="text-xs font-sans text-[#8A8A8A] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-sans text-[#8A8A8A]">
                    <span className="text-white/60">Ideal for: </span>
                    {item.idealFor}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setActiveStep(2)}
              className="btn-gold-shimmer px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#DFBF68] text-[#111111] font-sans font-semibold text-xs uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer"
            >
              <span>Proceed to Date & Time</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: SELECT DATE & TIME */}
      {activeStep === 2 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase font-sans tracking-[0.24em] text-[#C9A84C] font-semibold">
                Step 02 of 04
              </span>
              <h3
                className="font-serif text-2xl sm:text-3xl text-[#F7F4EF] font-medium tracking-tight mt-1"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Select Consultation Date & Time
              </h3>
            </div>

            {/* Explicit Nepal Standard Time Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#121212] border border-[#4A6FA5]/40 rounded-sm text-xs font-sans text-[#4A6FA5]">
              <Globe className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>
                Standard Time: <strong className="text-[#F7F4EF]">Nepal (UTC +5:45)</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Calendar Grid (7 cols) */}
            <div className="lg:col-span-7 bg-[#131313] border border-white/10 p-6 rounded-sm">
              {/* Calendar Month Navigation */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-lg text-[#F7F4EF]">
                  {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    className="p-1.5 rounded hover:bg-white/10 text-[#8A8A8A] hover:text-white cursor-pointer"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1.5 rounded hover:bg-white/10 text-[#8A8A8A] hover:text-white cursor-pointer"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Day of Week Headers */}
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-sans uppercase tracking-widest text-[#8A8A8A] mb-2 font-semibold">
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {renderCalendarDays()}
              </div>
            </div>

            {/* Time Slot Picker (5 cols) */}
            <div className="lg:col-span-5 bg-[#131313] border border-white/10 p-6 rounded-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-sans tracking-widest text-[#C9A84C] font-semibold">
                  Available Slots for {selectedDate}
                </span>
                {loadingSlots && (
                  <span className="text-[10px] font-sans text-[#8A8A8A] animate-pulse">
                    Checking Calendar...
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {availableSlots.length > 0 ? (
                  availableSlots.map((slot) => {
                    const isSelected = selectedTimeSlot === slot.timeSlot;
                    return (
                      <button
                        key={slot.timeSlot}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setSelectedTimeSlot(slot.timeSlot)}
                        className={`w-full p-3 text-left border rounded-sm transition-all flex items-center justify-between cursor-pointer ${
                          !slot.available
                            ? 'bg-[#181818] border-white/5 opacity-40 cursor-not-allowed text-[#8A8A8A]'
                            : isSelected
                            ? 'bg-[#C9A84C] border-[#C9A84C] text-[#111111] font-bold shadow-md'
                            : 'bg-[#181818] border-white/10 text-[#F7F4EF] hover:border-[#C9A84C]/60 hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Clock className={`w-3.5 h-3.5 ${isSelected ? 'text-[#111111]' : 'text-[#4A6FA5]'}`} />
                          <span className="font-sans text-xs tracking-wider">{slot.timeSlot}</span>
                        </div>
                        <span className={`text-[10px] font-sans uppercase tracking-widest ${isSelected ? 'text-[#111111]' : slot.available ? 'text-[#C9A84C]' : 'text-red-400'}`}>
                          {slot.available ? (isSelected ? 'Selected' : 'Open') : 'Reserved'}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  ['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTimeSlot(t)}
                      className={`w-full p-3 text-left border rounded-sm transition-all flex items-center justify-between cursor-pointer ${
                        selectedTimeSlot === t
                          ? 'bg-[#C9A84C] border-[#C9A84C] text-[#111111] font-bold'
                          : 'bg-[#181818] border-white/10 text-[#F7F4EF]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="font-sans text-xs">{t}</span>
                      </div>
                      <span className="text-[10px] font-sans uppercase tracking-widest">
                        Open
                      </span>
                    </button>
                  ))
                )}
              </div>

              <div className="pt-2 text-[11px] font-sans text-[#8A8A8A]">
                Note: In-person consultations occur at our Janakpurdham Studio. Remote video consultations via Google Meet are arranged for clients in India or abroad.
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setActiveStep(1)}
              className="text-xs uppercase font-sans tracking-widest text-[#8A8A8A] hover:text-[#F7F4EF] flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={() => setActiveStep(3)}
              className="btn-gold-shimmer px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#DFBF68] text-[#111111] font-sans font-semibold text-xs uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer"
            >
              <span>Continue to Client Details</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CLIENT DETAILS FORM */}
      {activeStep === 3 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.24em] text-[#C9A84C] font-semibold">
              Step 03 of 04
            </span>
            <h3
              className="font-serif text-2xl sm:text-3xl text-[#F7F4EF] font-medium tracking-tight mt-1"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Client Dossier & Project Parameters
            </h3>
            <p className="text-xs font-sans text-[#8A8A8A] mt-1">
              All communications are strictly confidential under studio protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Full Name */}
            <div>
              <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rameshwar Singhania"
                className={`input-luxury ${
                  validationErrors.fullName ? 'border-b-red-500' : ''
                }`}
              />
              {validationErrors.fullName && (
                <p className="text-red-400 text-[11px] mt-1">{validationErrors.fullName}</p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. rameshwar@example.com"
                className={`input-luxury ${
                  validationErrors.email ? 'border-b-red-500' : ''
                }`}
              />
              {validationErrors.email && (
                <p className="text-red-400 text-[11px] mt-1">{validationErrors.email}</p>
              )}
            </div>

            {/* Phone with Country Code Selector */}
            <div>
              <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                Direct Phone Number *
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-[#121212] border-b border-[#C9A84C]/40 text-[#F7F4EF] py-2 px-1 text-xs font-sans focus:outline-none focus:border-[#C9A84C]"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code} className="bg-[#1A1A1A] text-white">
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={phoneRaw}
                  onChange={(e) => setPhoneRaw(e.target.value)}
                  placeholder="9851213911"
                  className={`input-luxury flex-1 ${
                    validationErrors.phone ? 'border-b-red-500' : ''
                  }`}
                />
              </div>
              {validationErrors.phone && (
                <p className="text-red-400 text-[11px] mt-1">{validationErrors.phone}</p>
              )}
            </div>

            {/* Project Location (City / District) */}
            <div>
              <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                Project Location (City / District) *
              </label>
              <input
                type="text"
                value={projectLocation}
                onChange={(e) => setProjectLocation(e.target.value)}
                placeholder="e.g. Janakpurdham / Kathmandu / Patna / Delhi"
                className={`input-luxury ${
                  validationErrors.projectLocation ? 'border-b-red-500' : ''
                }`}
              />
              {validationErrors.projectLocation && (
                <p className="text-red-400 text-[11px] mt-1">{validationErrors.projectLocation}</p>
              )}
            </div>

            {/* Project Type */}
            <div>
              <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                Project Typology
              </label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="input-luxury bg-[#161616]"
              >
                <option value="Residential" className="bg-[#1A1A1A]">Residential (Villa / Haveli / Manor)</option>
                <option value="Commercial" className="bg-[#1A1A1A]">Commercial / Boutique Hospitality</option>
                <option value="Interior" className="bg-[#1A1A1A]">Luxury Interior Architecture</option>
                <option value="Heritage" className="bg-[#1A1A1A]">Heritage Conservation / Revival</option>
                <option value="Visualization" className="bg-[#1A1A1A]">Photometric 3D Visualization Only</option>
                <option value="Other" className="bg-[#1A1A1A]">Other Sovereign Commission</option>
              </select>
            </div>

            {/* How did you hear about us? */}
            <div>
              <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                Referral Channel
              </label>
              <select
                value={referralSource}
                onChange={(e) => setReferralSource(e.target.value)}
                className="input-luxury bg-[#161616]"
              >
                <option value="Architectural Digest / Editorial" className="bg-[#1A1A1A]">Architectural Digest / Editorial</option>
                <option value="Client Recommendation" className="bg-[#1A1A1A]">Client Recommendation / Word of Mouth</option>
                <option value="Janakpurdham Studio Visit" className="bg-[#1A1A1A]">Janakpurdham Studio Visit</option>
                <option value="Online Portfolio Search" className="bg-[#1A1A1A]">Online Portfolio Search</option>
                <option value="Instagram / Visual Archive" className="bg-[#1A1A1A]">Instagram / Visual Archive</option>
              </select>
            </div>
          </div>

          {/* Brief Description */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A]">
                Brief Project Intent & Site Nuances (Optional)
              </label>
              <span className="text-[10px] font-sans text-[#8A8A8A]">
                {description.length} / 300 chars
              </span>
            </div>
            <textarea
              maxLength={300}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. 5 ropani plot with existing old pond, desiring classical colonial colonnades and central courtyard living..."
              className="input-luxury resize-none"
            />
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setActiveStep(2)}
              className="text-xs uppercase font-sans tracking-widest text-[#8A8A8A] hover:text-[#F7F4EF] flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={() => {
                if (validateForm()) {
                  setActiveStep(4);
                }
              }}
              className="btn-gold-shimmer px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#DFBF68] text-[#111111] font-sans font-semibold text-xs uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer"
            >
              <span>Review Summary & Confirm</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: SUMMARY & CONFIRMATION */}
      {activeStep === 4 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.24em] text-[#C9A84C] font-semibold">
              Step 04 of 04
            </span>
            <h3
              className="font-serif text-2xl sm:text-3xl text-[#F7F4EF] font-medium tracking-tight mt-1"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Review Consultation Summary
            </h3>
            <p className="text-xs font-sans text-[#8A8A8A] mt-1">
              Verify your appointment specifications before final commitment.
            </p>
          </div>

          {/* Elegant Summary Dossier */}
          <div className="bg-[#121212] border border-[#C9A84C]/30 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-sans">
              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Engagement Program
                </span>
                <span className="text-base font-serif text-[#C9A84C] font-semibold block">
                  {selectedEngagement.title}
                </span>
                <span className="text-[#8A8A8A]">
                  Duration: {selectedEngagement.durationLabel} · {selectedEngagement.feeLabel}
                </span>
              </div>

              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Scheduled Date & Time
                </span>
                <span className="text-base font-serif text-[#F7F4EF] block">
                  {selectedDate} · {selectedTimeSlot}
                </span>
                <span className="text-[#4A6FA5]">Nepal Standard Time (UTC +5:45)</span>
              </div>

              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Client Record
                </span>
                <span className="text-[#F7F4EF] font-medium block">{fullName}</span>
                <span className="text-[#8A8A8A] block">{email}</span>
                <span className="text-[#8A8A8A]">
                  {countryCode} {phoneRaw}
                </span>
              </div>

              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Location & Typology
                </span>
                <span className="text-[#F7F4EF] font-medium block">
                  {projectLocation}
                </span>
                <span className="text-[#8A8A8A]">
                  Category: {projectType}
                </span>
              </div>
            </div>

            {description && (
              <div className="pt-4 border-t border-white/10 text-xs font-sans">
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Project Notes
                </span>
                <p className="text-[#F7F4EF]/85 italic">"{description}"</p>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-4 flex items-center justify-between">
            <button
              type="button"
              disabled={submitting}
              onClick={() => setActiveStep(3)}
              className="text-xs uppercase font-sans tracking-widest text-[#8A8A8A] hover:text-[#F7F4EF] flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Modify Details</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirmBooking}
              className="btn-gold-shimmer px-10 py-4 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#DFBF68] text-[#111111] font-sans font-bold text-xs uppercase tracking-[0.2em] shadow-[0_4px_30px_rgba(201,168,76,0.45)] hover:shadow-[0_4px_40px_rgba(201,168,76,0.65)] flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <span className="animate-spin w-4 h-4 border-2 border-[#111111] border-t-transparent rounded-full" />
                  <span>Syncing with Calendar...</span>
                </>
              ) : (
                <>
                  <span>Confirm Consultation & Sync Calendar</span>
                  <CheckCircle2 className="w-4 h-4 text-[#111111]" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
