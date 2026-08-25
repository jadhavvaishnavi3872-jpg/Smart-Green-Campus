export type Role = 'student' | 'admin';
export type Status = 'Pending' | 'In Progress' | 'Resolved';

export type Complaint = {
  id: string;
  category: string;
  title: string;
  description: string;
  location: string;
  imageName?: string;
  date: string;
  status: Status;
};

export type Activity = {
  title: string;
  date: string;
  description: string;
  icon: 'leaf' | 'drop' | 'bolt' | 'people' | 'recycle';
  theme: 'green' | 'gold' | 'coral' | 'blue';
};

export type Session = {
  role: Role;
  email: string;
};

const COMPLAINTS_KEY = 'sgc-complaints';
const ACTIVITIES_KEY = 'sgc-activities';
const SESSION_KEY = 'sgc-session';

const seedComplaints: Complaint[] = [
  {
    id: 'SGC-1042',
    category: 'Water',
    title: 'Leaking tap behind science block',
    description: 'The outdoor tap has been dripping continuously since yesterday afternoon.',
    location: 'North Science Block',
    date: '2025-03-12',
    status: 'In Progress',
  },
  {
    id: 'SGC-1041',
    category: 'Waste',
    title: 'Recycling bins need collection',
    description: 'The paper and plastic bins beside the library are overflowing before exams.',
    location: 'Central Library',
    imageName: 'library-bins.jpg',
    date: '2025-03-10',
    status: 'Pending',
  },
  {
    id: 'SGC-1038',
    category: 'Energy',
    title: 'Lights left on in empty classroom',
    description: 'Room 204 has lights on overnight most evenings this week.',
    location: 'Arts Building · Room 204',
    date: '2025-03-04',
    status: 'Resolved',
  },
  {
    id: 'SGC-1032',
    category: 'Infrastructure',
    title: 'Broken cycle rack',
    description: 'One of the racks is loose and the sharp edge could damage bicycle tyres.',
    location: 'East Gate',
    date: '2025-02-26',
    status: 'Resolved',
  },
];

const seedActivities: Activity[] = [
  { title: 'Rainwater harvesting is live', date: 'Today', description: 'The new collection tank behind the hostel now supplies the community garden.', icon: 'drop', theme: 'blue' },
  { title: 'Campus cleaned 340 kg of e-waste', date: '2 days ago', description: 'Thank you to everyone who brought old chargers, cables, and devices to the collection drive.', icon: 'recycle', theme: 'green' },
  { title: 'Solar study hour launched', date: '6 days ago', description: 'The library rooftop is now powering evening study lights in the south wing.', icon: 'bolt', theme: 'gold' },
  { title: 'Native garden volunteers needed', date: '1 week ago', description: 'Join the Botany Club this Saturday to plant 80 local pollinator-friendly seedlings.', icon: 'people', theme: 'coral' },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(value));
}

export function initCampusStorage() {
  if (typeof window === 'undefined') return;
  if (!window.localStorage.getItem(COMPLAINTS_KEY)) write(COMPLAINTS_KEY, seedComplaints);
  if (!window.localStorage.getItem(ACTIVITIES_KEY)) write(ACTIVITIES_KEY, seedActivities);
}

export function getComplaints() {
  return read<Complaint[]>(COMPLAINTS_KEY, seedComplaints);
}

export function saveComplaints(complaints: Complaint[]) {
  write(COMPLAINTS_KEY, complaints);
}

export function getActivities() {
  return read<Activity[]>(ACTIVITIES_KEY, seedActivities);
}

export function getSession() {
  return read<Session | null>(SESSION_KEY, null);
}

export function saveSession(session: Session) {
  write(SESSION_KEY, session);
}

export function clearSession() {
  if (typeof window !== 'undefined') window.localStorage.removeItem(SESSION_KEY);
}

export function createComplaint(input: Omit<Complaint, 'id' | 'date' | 'status'>): Complaint {
  const existingIds = new Set(getComplaints().map((item) => item.id));
  let id = '';
  do {
    id = `SGC-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 9)}`;
  } while (existingIds.has(id));
  const complaint: Complaint = {
    ...input,
    id,
    date: new Date().toISOString().slice(0, 10),
    status: 'Pending',
  };
  saveComplaints([complaint, ...getComplaints()]);
  return complaint;
}
