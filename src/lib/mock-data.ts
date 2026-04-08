export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  experience: number;
  licenseType: string;
  available: boolean;
  avatar: string;
  lat: number;
  lng: number;
}

export interface Job {
  id: string;
  employerId: string;
  companyName: string;
  title: string;
  location: string;
  pay: string;
  shift: "day" | "night" | "flexible";
  description: string;
  postedAt: string;
  applicants: number;
}

export interface Application {
  id: string;
  jobId: string;
  driverId: string;
  status: "pending" | "accepted" | "rejected";
  appliedAt: string;
  job: Job;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
}

export const mockDrivers: Driver[] = [
  { id: "d1", name: "Marcus Johnson", email: "marcus@email.com", phone: "+1 555-0101", location: "Los Angeles, CA", experience: 8, licenseType: "CDL-A", available: true, avatar: "MJ", lat: 34.05, lng: -118.24 },
  { id: "d2", name: "Sarah Chen", email: "sarah@email.com", phone: "+1 555-0102", location: "San Francisco, CA", experience: 5, licenseType: "CDL-B", available: true, avatar: "SC", lat: 37.77, lng: -122.42 },
  { id: "d3", name: "James Williams", email: "james@email.com", phone: "+1 555-0103", location: "Phoenix, AZ", experience: 12, licenseType: "CDL-A", available: false, avatar: "JW", lat: 33.45, lng: -112.07 },
  { id: "d4", name: "Elena Rodriguez", email: "elena@email.com", phone: "+1 555-0104", location: "Denver, CO", experience: 3, licenseType: "CDL-B", available: true, avatar: "ER", lat: 39.74, lng: -104.99 },
  { id: "d5", name: "David Kim", email: "david@email.com", phone: "+1 555-0105", location: "Seattle, WA", experience: 7, licenseType: "CDL-A", available: true, avatar: "DK", lat: 47.61, lng: -122.33 },
  { id: "d6", name: "Aisha Patel", email: "aisha@email.com", phone: "+1 555-0106", location: "Portland, OR", experience: 4, licenseType: "CDL-B", available: false, avatar: "AP", lat: 45.52, lng: -122.68 },
];

export const mockJobs: Job[] = [
  { id: "j1", employerId: "e1", companyName: "Swift Logistics", title: "Long Haul Truck Driver", location: "Los Angeles, CA", pay: "$75,000/yr", shift: "day", description: "Looking for experienced CDL-A drivers for cross-country routes. Great benefits and home time every 2 weeks.", postedAt: "2026-04-05", applicants: 12 },
  { id: "j2", employerId: "e2", companyName: "Metro Freight", title: "Local Delivery Driver", location: "San Francisco, CA", pay: "$55,000/yr", shift: "day", description: "Join our local delivery team. Home every night with weekends off. CDL-B required.", postedAt: "2026-04-06", applicants: 8 },
  { id: "j3", employerId: "e1", companyName: "Swift Logistics", title: "Night Shift Dispatcher Driver", location: "Phoenix, AZ", pay: "$65,000/yr", shift: "night", description: "Night shift driving position with premium pay. Must have clean driving record.", postedAt: "2026-04-03", applicants: 5 },
  { id: "j4", employerId: "e3", companyName: "Green Transport Co.", title: "Regional CDL Driver", location: "Denver, CO", pay: "$68,000/yr", shift: "flexible", description: "Regional routes in the Mountain West. Flexible scheduling and competitive pay.", postedAt: "2026-04-07", applicants: 15 },
  { id: "j5", employerId: "e2", companyName: "Metro Freight", title: "Tanker Driver", location: "Seattle, WA", pay: "$80,000/yr", shift: "day", description: "Hazmat endorsed CDL-A drivers needed for fuel transport. Top pay in the industry.", postedAt: "2026-04-04", applicants: 3 },
  { id: "j6", employerId: "e3", companyName: "Green Transport Co.", title: "Flatbed Driver", location: "Portland, OR", pay: "$72,000/yr", shift: "day", description: "Flatbed experience required. Hauling construction materials across the Pacific Northwest.", postedAt: "2026-04-02", applicants: 7 },
];

export const mockApplications: Application[] = [
  { id: "a1", jobId: "j1", driverId: "d1", status: "pending", appliedAt: "2026-04-06", job: mockJobs[0] },
  { id: "a2", jobId: "j2", driverId: "d1", status: "accepted", appliedAt: "2026-04-05", job: mockJobs[1] },
  { id: "a3", jobId: "j4", driverId: "d1", status: "rejected", appliedAt: "2026-04-04", job: mockJobs[3] },
];

export const mockMessages: Message[] = [
  { id: "m1", senderId: "e1", receiverId: "d1", content: "Hi Marcus, we'd love to discuss the Long Haul position with you.", createdAt: "2026-04-06T10:00:00Z" },
  { id: "m2", senderId: "d1", receiverId: "e1", content: "Thanks! I'm very interested. When can we schedule a call?", createdAt: "2026-04-06T10:05:00Z" },
  { id: "m3", senderId: "e1", receiverId: "d1", content: "How about tomorrow at 2 PM PST?", createdAt: "2026-04-06T10:10:00Z" },
];
