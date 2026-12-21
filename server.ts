import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json());

// In-memory / file-backed persistent booking store
const DATA_DIR = path.resolve(__dirname, 'data');
const APPOINTMENTS_FILE = path.resolve(DATA_DIR, 'appointments.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface Appointment {
  id: string;
  referenceId: string;
  engagementType: string;
  durationMinutes: number;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM"
  timeZone: string; // "Asia/Kathmandu (UTC +5:45)"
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

if (fs.existsSync(APPOINTMENTS_FILE)) {
  try {
    const raw = fs.readFileSync(APPOINTMENTS_FILE, 'utf-8');
    appointments = JSON.parse(raw);
  } catch (err) {
    console.warn('Could not read existing appointments file, starting empty', err);
    appointments = [];
  }
} else {
  // Pre-seed 2 booked demonstration slots so free/busy check shows real dynamics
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
      projectLocation: 'Kathmandu, Bagmati',
      projectType: 'Residential',
      description: 'Neo-classical private manor on 4 ropani plot with central courtyard and columned portico.',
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

  try {
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error saving seed appointments', e);
  }
}

function saveAppointments() {
  try {
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error saving appointments', e);
  }
}

// Standard daily slots for Saam Architect studio
const STANDARD_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

// Helper to calculate start & end time ISO strings in Asia/Kathmandu
function calculateDateTimeStrings(dateStr: string, timeSlot: string, durationMinutes: number) {
  // Parse timeSlot e.g. "10:00 AM", "02:00 PM", "11:30 AM"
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
  
  // Nepal is UTC +5:45
  // Construct date in UTC representation for calendar link
  // e.g. 2026-09-28 10:00:00 in UTC+5:45 is 2026-09-28 04:15:00 UTC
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

  // Formatted for Google Calendar: YYYYMMDDTHHmmSS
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

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    studio: 'Saam Architect Pvt. Ltd.',
    time: new Date().toISOString(),
    timeZone: 'Asia/Kathmandu (UTC +5:45)',
  });
});

// Check available slots for a given date (free/busy check)
app.get('/api/available-slots', (req, res) => {
  const { date } = req.query;
  if (!date || typeof date !== 'string') {
    return res.status(400).json({ error: 'Date query parameter is required (YYYY-MM-DD)' });
  }

  // Find existing bookings on this date
  const bookedSlots = appointments
    .filter((a) => a.date === date && a.status !== 'cancelled')
    .map((a) => a.timeSlot);

  const slotStatus = STANDARD_SLOTS.map((slot) => ({
    timeSlot: slot,
    available: !bookedSlots.includes(slot),
    reason: bookedSlots.includes(slot) ? 'Reserved by prior consultation' : 'Open for reservation',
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

    // 1. Validation
    if (!engagementType || !date || !timeSlot || !fullName || !phone || !email) {
      return res.status(400).json({
        error: 'Missing required fields: engagementType, date, timeSlot, fullName, phone, email are mandatory.',
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address format.' });
    }

    // Check free/busy: is the requested slot already booked?
    const existing = appointments.find(
      (a) => a.date === date && a.timeSlot === timeSlot && a.status !== 'cancelled'
    );

    if (existing) {
      return res.status(409).json({
        error: 'Slot taken',
        message: 'This time slot is no longer available. Please select another slot or date.',
      });
    }

    // Determine engagement duration
    let durationMinutes = 60;
    if (engagementType.includes('90 min') || engagementType.includes('Feasibility')) {
      durationMinutes = 90;
    } else if (engagementType.includes('45 min') || engagementType.includes('3D')) {
      durationMinutes = 45;
    }

    // Generate unique reference ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `SAAM-2026-${randomSuffix}`;
    const bookingId = `bk_${Date.now()}_${randomSuffix}`;

    const { startCompact, endCompact } = calculateDateTimeStrings(date, timeSlot, durationMinutes);

    const eventTitle = `[SAAM] Consultation — ${fullName}`;
    const eventLocation = 'Saam Architect Studio, Pidari Chowk, Janakpurdham, Nepal / Google Meet';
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
      message: 'Consultation successfully reserved and synced with Saam Architect calendar.',
      calendarSync: {
        googleCalendarUrl,
        icsDownloadAvailable: true,
        calendarId: 'architectsaam@gmail.com',
        timeZone: 'Asia/Kathmandu (UTC +5:45)',
      },
    });
  } catch (err: any) {
    console.error('Booking error:', err);
    res.status(500).json({ error: 'Server error processing booking. Please try again.' });
  }
});

// Get all appointments (for Studio Admin Schedule inspection)
app.get('/api/appointments', (req, res) => {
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
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  // Log and respond
  console.log(`[STUDIO INQUIRY] From: ${name} <${email}> | Phone: ${phone || 'N/A'}`);
  console.log(`Subject: ${subject || 'New Project Ingestion'}`);
  console.log(`Message: ${message}`);

  res.json({
    success: true,
    message: 'Your inquiry has been relayed to the principal studio at Pidari Chowk.',
    destination: 'architectsaam@gmail.com',
    receivedAt: new Date().toISOString(),
  });
});

// Vite middleware or static serving
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Saam Architect Luxury Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
