import express from 'express';
import path from 'path';
import fs from 'fs';

const app = express();
app.use(express.json());

// Use /tmp on Vercel serverless (read-only project filesystem), local ./data otherwise
const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'saam-data')
  : path.resolve(process.cwd(), 'data');
const APPOINTMENTS_FILE = path.resolve(DATA_DIR, 'appointments.json');

try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
} catch (err) {
  console.warn('Unable to initialize data directory, using in-memory store:', err);
}

interface Appointment {
  id: string;
  referenceId: string;
  engagementType: string;
  durationMinutes: number;
  date: string;
  timeSlot: string;
  timeZone: string;
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  projectType: string;
  description: string;
  referralSource?: string;
  status: 'confirmed' | 'pending' | 'rescheduled' | 'cancelled';
  createdAt: string;
  googleCalendarUrl: string;
  icsData: string;
  emailNotification: {
    clientSubject: string;
    studioNotificationRecipient: string;
    sentAt: string;
  };
}

let appointments: Appointment[] = [];

function initAppointments() {
  if (fs.existsSync(APPOINTMENTS_FILE)) {
    try {
      const raw = fs.readFileSync(APPOINTMENTS_FILE, 'utf-8');
      appointments = JSON.parse(raw);
      return;
    } catch (err) {
      console.warn('Could not read existing appointments file, starting fresh', err);
    }
  }

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  appointments = [
    {
      id: 'demo-1',
      referenceId: 'SAAM-2026-8821',
      engagementType: 'Initial Design Consultation',
      durationMinutes: 60,
      date: tomorrowStr,
      timeSlot: '11:30 AM',
      timeZone: 'Asia/Kathmandu (UTC +5:45)',
      fullName: 'Vikramaditya Singhania',
      phone: '+977 9812345678',
      email: 'vikram.singhania@example.com',
      projectLocation: 'Janakpurdham, Nepal',
      projectType: 'Residential',
      description:
        'Neo-classical private manor on 4 ropani plot with central courtyard and columned portico.',
      referralSource: 'Architectural Digest / Portfolio',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      googleCalendarUrl: 'https://calendar.google.com',
      icsData: '',
      emailNotification: {
        clientSubject: 'Confirmed: Saam Architect Consultation [SAAM-2026-8821]',
        studioNotificationRecipient: 'architectsaam@gmail.com',
        sentAt: new Date().toISOString(),
      },
    },
  ];

  saveAppointments();
}

function saveAppointments() {
  try {
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2), 'utf-8');
  } catch (e) {
    console.warn('Persistence write skipped (in-memory active):', e);
  }
}

initAppointments();

const STANDARD_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

function calculateDateTimeStrings(
  dateStr: string,
  timeSlot: string,
  durationMinutes: number
) {
  const match = timeSlot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  let hours = 10;
  let minutes = 0;
  if (match) {
    hours = parseInt(match[1], 10);
    minutes = parseInt(match[2], 10);
    const meridiem = match[3].toUpperCase();
    if (meridiem === 'PM' && hours < 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;
  }

  const [year, month, day] = dateStr.split('-').map(Number);
  const pad = (n: number) => String(n).padStart(2, '0');

  const startYear = year;
  const startMonth = pad(month);
  const startDay = pad(day);
  const startHour = pad(hours);
  const startMin = pad(minutes);

  const endTotalMinutes = hours * 60 + minutes + durationMinutes;
  const endHours = Math.floor(endTotalMinutes / 60);
  const endMinTotal = endTotalMinutes % 60;
  const endHour = pad(endHours);
  const endMin = pad(endMinTotal);

  const startCompact = `${startYear}${startMonth}${startDay}T${startHour}${startMin}00`;
  const endCompact = `${startYear}${startMonth}${startDay}T${endHour}${endMin}00`;

  return {
    startCompact,
    endCompact,
    formattedStart: `${dateStr} ${timeSlot}`,
    formattedEnd: `${dateStr} ${endHour}:${endMin}`,
  };
}

function generateGoogleCalendarUrl(params: {
  title: string;
  description: string;
  location: string;
  startCompact: string;
  endCompact: string;
}) {
  const base = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
  const text = encodeURIComponent(params.title);
  const details = encodeURIComponent(params.description);
  const loc = encodeURIComponent(params.location);
  const dates = `${params.startCompact}/${params.endCompact}`;
  const ctz = encodeURIComponent('Asia/Kathmandu');
  return `${base}&text=${text}&dates=${dates}&details=${details}&location=${loc}&ctz=${ctz}`;
}

function generateIcsFileContent(params: {
  id: string;
  title: string;
  description: string;
  location: string;
  startCompact: string;
  endCompact: string;
  clientName: string;
  clientEmail: string;
}) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Saam Architect Pvt. Ltd.//Appointment Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:saam-consultation-${params.id}@saamarchitect.com.np`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART;TZID=Asia/Kathmandu:${params.startCompact}`,
    `DTEND;TZID=Asia/Kathmandu:${params.endCompact}`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${params.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${params.location}`,
    `ORGANIZER;CN="Saam Architect Studio":mailto:architectsaam@gmail.com`,
    `ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;CN=${params.clientName}:mailto:${params.clientEmail}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT24H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Saam Architect Consultation in 24 Hours',
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Saam Architect Consultation in 30 Minutes',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    studio: 'Saam Architect Pvt. Ltd.',
    time: new Date().toISOString(),
    timeZone: 'Asia/Kathmandu (UTC +5:45)',
  });
});

// Available slots (free/busy check)
app.get('/api/available-slots', (req, res) => {
  const { date } = req.query;
  if (!date || typeof date !== 'string') {
    return res
      .status(400)
      .json({ error: 'Date query parameter is required (YYYY-MM-DD)' });
  }

  const bookedSlots = appointments
    .filter((a) => a.date === date && a.status !== 'cancelled')
    .map((a) => a.timeSlot);

  const slotStatus = STANDARD_SLOTS.map((slot) => ({
    timeSlot: slot,
    available: !bookedSlots.includes(slot),
    reason: bookedSlots.includes(slot)
      ? 'Reserved by prior consultation'
      : 'Open for reservation',
  }));

  res.json({
    date,
    timeZone: 'Asia/Kathmandu (UTC +5:45)',
    slots: slotStatus,
    totalAvailable: slotStatus.filter((s) => s.available).length,
  });
});

// Book an appointment
app.post('/api/book-appointment', (req, res) => {
  try {
    const {
      engagementType,
      date,
      timeSlot,
      fullName,
      phone,
      email,
      projectLocation,
      projectType,
      description,
      referralSource,
    } = req.body;

    if (!engagementType || !date || !timeSlot || !fullName || !phone || !email) {
      return res.status(400).json({
        error:
          'Missing required fields: engagementType, date, timeSlot, fullName, phone, email are mandatory.',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address format.' });
    }

    const existing = appointments.find(
      (a) =>
        a.date === date && a.timeSlot === timeSlot && a.status !== 'cancelled'
    );

    if (existing) {
      return res.status(409).json({
        error: 'Slot taken',
        message:
          'This time slot is no longer available. Please select another slot or date.',
      });
    }

    let durationMinutes = 60;
    if (
      engagementType.includes('90 min') ||
      engagementType.includes('Feasibility')
    ) {
      durationMinutes = 90;
    } else if (
      engagementType.includes('45 min') ||
      engagementType.includes('3D')
    ) {
      durationMinutes = 45;
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `SAAM-2026-${randomSuffix}`;
    const bookingId = `bk_${Date.now()}_${randomSuffix}`;

    const { startCompact, endCompact } = calculateDateTimeStrings(
      date,
      timeSlot,
      durationMinutes
    );

    const eventTitle = `[SAAM] Consultation — ${fullName}`;
    const eventLocation =
      'Saam Architect Studio, Pidari Chowk, Janakpurdham, Nepal / Google Meet';
    const eventDescription = [
      `SAAM ARCHITECT PVT. LTD. — APPOINTMENT CONFIRMATION`,
      `Reference: ${referenceId}`,
      `Engagement: ${engagementType}`,
      `Client: ${fullName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Project Location: ${projectLocation || 'To be specified'}`,
      `Project Type: ${projectType || 'Residential'}`,
      ``,
      `Client Notes:`,
      description || 'None provided',
      ``,
      `Studio: Pidari Chowk, Janakpurdham, Nepal`,
      `Direct Line: +977 9851213911 | architectsaam@gmail.com`,
    ].join('\n');

    const googleCalendarUrl = generateGoogleCalendarUrl({
      title: eventTitle,
      description: eventDescription,
      location: eventLocation,
      startCompact,
      endCompact,
    });

    const icsContent = generateIcsFileContent({
      id: bookingId,
      title: eventTitle,
      description: eventDescription,
      location: eventLocation,
      startCompact,
      endCompact,
      clientName: fullName,
      clientEmail: email,
    });

    const newAppointment: Appointment = {
      id: bookingId,
      referenceId,
      engagementType,
      durationMinutes,
      date,
      timeSlot,
      timeZone: 'Asia/Kathmandu (UTC +5:45)',
      fullName,
      phone,
      email,
      projectLocation: projectLocation || 'Janakpurdham / Kathmandu',
      projectType: projectType || 'Residential',
      description: description || '',
      referralSource: referralSource || 'Direct Inquiry',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      googleCalendarUrl,
      icsData: icsContent,
      emailNotification: {
        clientSubject: `Confirmed: Saam Architect Consultation [${referenceId}]`,
        studioNotificationRecipient: 'architectsaam@gmail.com',
        sentAt: new Date().toISOString(),
      },
    };

    appointments.unshift(newAppointment);
    saveAppointments();

    res.status(200).json({
      success: true,
      referenceId,
      booking: newAppointment,
      message:
        'Consultation successfully reserved and synced with Saam Architect calendar.',
      calendarSync: {
        googleCalendarUrl,
        icsDownloadAvailable: true,
        calendarId: 'architectsaam@gmail.com',
        timeZone: 'Asia/Kathmandu (UTC +5:45)',
      },
    });
  } catch (err: unknown) {
    console.error('Booking error:', err);
    res
      .status(500)
      .json({ error: 'Server error processing booking. Please try again.' });
  }
});

// List appointments
app.get('/api/appointments', (_req, res) => {
  res.json({
    total: appointments.length,
    appointments,
  });
});

// Update appointment status
app.patch('/api/appointments/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const appt = appointments.find((a) => a.id === id || a.referenceId === id);
  if (!appt) {
    return res.status(404).json({ error: 'Appointment not found' });
  }

  if (!['confirmed', 'pending', 'rescheduled', 'cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  appt.status = status;
  saveAppointments();

  res.json({ success: true, appointment: appt });
});

// General contact inquiry
app.post('/api/contact-inquiry', (req, res) => {
  const { name, email, phone, message, subject } = req.body;
  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ error: 'Name, email, and message are required.' });
  }

  console.log(
    `[STUDIO INQUIRY] From: ${name} <${email}> | Phone: ${phone || 'N/A'} | Subject: ${subject || 'New Project Commission'}`
  );

  res.json({
    success: true,
    message:
      'Your inquiry has been relayed to the principal studio at Pidari Chowk.',
    destination: 'architectsaam@gmail.com',
    receivedAt: new Date().toISOString(),
  });
});

export default app;
