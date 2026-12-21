import React, { useState, useEffect } from 'react';
import { AppointmentRecord } from '../types';
import { X, Calendar, Clock, User, Phone, Mail, MapPin, CheckCircle, ExternalLink, RefreshCw, Filter } from 'lucide-react';

interface StudioScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StudioScheduleModal: React.FC<StudioScheduleModalProps> = ({ isOpen, onClose }) => {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/appointments');
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.appointments || []);
      }
    } catch (e) {
      console.error('Error fetching studio schedule:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchAppointments();
    }
  }, [isOpen]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/appointments/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setAppointments((prev) =>
          prev.map((a) => (a.id === id || a.referenceId === id ? { ...a, status: newStatus as any } : a))
        );
      }
    } catch (e) {
      console.error('Failed to update status', e);
    } finally {
      setUpdatingId(null);
    }
  };

  if (!isOpen) return null;

  const filtered = appointments.filter((a) => {
    if (filterStatus === 'all') return true;
    return a.status === filterStatus;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#141414] border border-[#C9A84C]/40 text-[#F7F4EF] shadow-2xl rounded-sm flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#141414]/95 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-[#C9A84C] flex items-center justify-center text-[#C9A84C]">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#F7F4EF]">
                Studio Consultation Desk
              </h3>
              <p className="text-[11px] font-sans text-[#8A8A8A] tracking-wider uppercase">
                Saam Architect Pvt. Ltd. · Internal Schedule Archive
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAppointments}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#8A8A8A] hover:text-[#C9A84C] transition-colors cursor-pointer"
              title="Refresh Schedule"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#8A8A8A] hover:text-[#F7F4EF] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Controls: Filter & Counter */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span className="text-xs uppercase font-sans text-[#8A8A8A] tracking-wider">
                Filter Status:
              </span>
              {['all', 'confirmed', 'pending', 'rescheduled', 'cancelled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 text-[11px] font-sans uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                    filterStatus === st
                      ? 'bg-[#C9A84C] text-[#111111] font-semibold'
                      : 'text-[#8A8A8A] hover:bg-white/5'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <span className="text-xs font-sans text-[#8A8A8A]">
              Total Records: <strong className="text-[#C9A84C]">{filtered.length}</strong>
            </span>
          </div>

          {/* List of Consultations */}
          {loading && appointments.length === 0 ? (
            <div className="py-16 text-center text-xs font-sans text-[#8A8A8A] tracking-wider animate-pulse">
              Retrieving studio consultation records...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center text-xs font-sans text-[#8A8A8A] tracking-wider">
              No appointments found under the selected filter criteria.
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((appt) => (
                <div
                  key={appt.id}
                  className="p-5 bg-[#181818] border border-white/10 rounded-sm space-y-4 hover:border-[#C9A84C]/30 transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#C9A84C] font-semibold tracking-wider">
                          {appt.referenceId}
                        </span>
                        <span className="text-white/20">·</span>
                        <span className="font-serif text-base text-[#F7F4EF] font-medium">
                          {appt.fullName}
                        </span>
                      </div>
                      <p className="text-xs font-sans text-[#8A8A8A] mt-0.5">
                        {appt.engagementType}
                      </p>
                    </div>

                    {/* Status Badge & Dropdown */}
                    <div className="flex items-center gap-2">
                      <select
                        value={appt.status}
                        disabled={updatingId === appt.id}
                        onChange={(e) => handleStatusChange(appt.id, e.target.value)}
                        className={`text-[11px] font-sans uppercase tracking-wider py-1 px-2.5 rounded-sm border focus:outline-none cursor-pointer ${
                          appt.status === 'confirmed'
                            ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                            : appt.status === 'pending'
                            ? 'bg-amber-950/60 border-amber-500/50 text-amber-300'
                            : 'bg-zinc-900 border-white/20 text-[#8A8A8A]'
                        }`}
                      >
                        <option value="confirmed" className="bg-[#181818] text-emerald-300">
                          Confirmed
                        </option>
                        <option value="pending" className="bg-[#181818] text-amber-300">
                          Pending
                        </option>
                        <option value="rescheduled" className="bg-[#181818] text-blue-300">
                          Rescheduled
                        </option>
                        <option value="cancelled" className="bg-[#181818] text-red-300">
                          Cancelled
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2 text-[#F7F4EF]/85">
                      <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                      <span>{appt.date} · {appt.timeSlot}</span>
                    </div>

                    <div className="flex items-center gap-2 text-[#8A8A8A]">
                      <Phone className="w-3.5 h-3.5 text-[#4A6FA5]" />
                      <span>{appt.phone}</span>
                    </div>

                    <div className="flex items-center gap-2 text-[#8A8A8A]">
                      <Mail className="w-3.5 h-3.5 text-[#4A6FA5]" />
                      <span className="truncate">{appt.email}</span>
                    </div>
                  </div>

                  {/* Location & Note */}
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-[#8A8A8A] pt-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                      <span>{appt.projectLocation} ({appt.projectType})</span>
                    </div>

                    {appt.googleCalendarUrl && (
                      <a
                        href={appt.googleCalendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] uppercase font-sans text-[#C9A84C] hover:underline flex items-center gap-1"
                      >
                        <span>Open Google Calendar Event</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {appt.description && (
                    <p className="text-[11px] font-sans text-[#8A8A8A] italic bg-[#111111] p-2.5 rounded-sm border border-white/5">
                      "{appt.description}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
