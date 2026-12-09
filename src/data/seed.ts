export type LeadStatus = "new" | "contacted" | "site-visit" | "negotiation" | "closed-won" | "closed-lost" | "not-reachable";
export type Disposition = "interested" | "callback" | "site-visit-scheduled" | "not-reachable" | "closed-won";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: LeadStatus;
  source: string;
  value: number;
  lastContact: string;
  nextFollowUp: string;
  disposition: Disposition | null;
  assignedTo: string;
  notes: string;
  city: string;
}

export interface FollowUp {
  id: string;
  leadId: string;
  leadName: string;
  phone: string;
  type: "call" | "whatsapp" | "visit";
  dueAt: string;
  status: "pending" | "overdue" | "done";
  template?: string;
}

export interface DealStage {
  id: string;
  name: string;
  color: string;
  leads: Lead[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  calls: number;
  connects: number;
  conversion: number;
  avatar: string;
}

export const LEADS: Lead[] = [
  {
    id: "L-1001",
    name: "Rajesh Verma",
    phone: "+91 98765 43210",
    email: "rajesh.v@example.com",
    status: "contacted",
    source: "Website",
    value: 4500000,
    lastContact: "2 hours ago",
    nextFollowUp: "Today 4:00 PM",
    disposition: "callback",
    assignedTo: "Amit Rao",
    notes: "Interested in 2BHK in East Delhi. Wants site visit this weekend.",
    city: "Delhi",
  },
  {
    id: "L-1002",
    name: "Priya Sharma",
    phone: "+91 91234 56789",
    email: "priya.s@example.com",
    status: "site-visit",
    source: "Referral",
    value: 7200000,
    lastContact: "Yesterday",
    nextFollowUp: "Tomorrow 11:00 AM",
    disposition: "site-visit-scheduled",
    assignedTo: "Neha Singh",
    notes: "Site visit scheduled for tomorrow at 11 AM. Budget flexible.",
    city: "Noida",
  },
  {
    id: "L-1003",
    name: "Amit Singh",
    phone: "+91 99887 76655",
    email: "amit.s@example.com",
    status: "new",
    source: "Facebook Ads",
    value: 3800000,
    lastContact: "Never",
    nextFollowUp: "Today 12:00 PM",
    disposition: null,
    assignedTo: "Amit Rao",
    notes: "New lead from campaign. First call pending.",
    city: "Gurgaon",
  },
  {
    id: "L-1004",
    name: "Neha Gupta",
    phone: "+91 98111 22233",
    email: "neha.g@example.com",
    status: "negotiation",
    source: "Website",
    value: 8500000,
    lastContact: "This morning",
    nextFollowUp: "Today 6:00 PM",
    disposition: "interested",
    assignedTo: "Neha Singh",
    notes: "Price negotiation in progress. Wants 5% discount.",
    city: "Delhi",
  },
  {
    id: "L-1005",
    name: "Vikram Joshi",
    phone: "+91 97766 55443",
    email: "vikram.j@example.com",
    status: "not-reachable",
    source: "JustDial",
    value: 5100000,
    lastContact: "3 days ago",
    nextFollowUp: "Today 3:00 PM",
    disposition: "not-reachable",
    assignedTo: "Amit Rao",
    notes: "Phone not reachable after 3 attempts. Try WhatsApp.",
    city: "Pune",
  },
  {
    id: "L-1006",
    name: "Sana Malik",
    phone: "+91 96543 21098",
    email: "sana.m@example.com",
    status: "closed-won",
    source: "Referral",
    value: 9200000,
    lastContact: "Last week",
    nextFollowUp: "N/A",
    disposition: "closed-won",
    assignedTo: "Neha Singh",
    notes: "Deal closed. 3BHK in South Delhi booked.",
    city: "Delhi",
  },
  {
    id: "L-1007",
    name: "Karan Mehta",
    phone: "+91 94433 22110",
    email: "karan.m@example.com",
    status: "new",
    source: "Website",
    value: 4100000,
    lastContact: "Never",
    nextFollowUp: "Today 2:00 PM",
    disposition: null,
    assignedTo: "Amit Rao",
    notes: "First-time buyer. Needs budget-friendly options.",
    city: "Mumbai",
  },
  {
    id: "L-1008",
    name: "Divya Nair",
    phone: "+91 93322 11009",
    email: "divya.n@example.com",
    status: "contacted",
    source: "Instagram",
    value: 6800000,
    lastContact: "This morning",
    nextFollowUp: "Tomorrow 10:00 AM",
    disposition: "callback",
    assignedTo: "Neha Singh",
    notes: "Called back requested after reviewing brochure.",
    city: "Bangalore",
  },
];

export const FOLLOW_UPS: FollowUp[] = [
  {
    id: "FU-201",
    leadId: "L-1003",
    leadName: "Amit Singh",
    phone: "+91 99887 76655",
    type: "call",
    dueAt: "Today 12:00 PM",
    status: "pending",
  },
  {
    id: "FU-202",
    leadId: "L-1007",
    leadName: "Karan Mehta",
    phone: "+91 94433 22110",
    type: "call",
    dueAt: "Today 2:00 PM",
    status: "pending",
  },
  {
    id: "FU-203",
    leadId: "L-1001",
    leadName: "Rajesh Verma",
    phone: "+91 98765 43210",
    type: "whatsapp",
    dueAt: "Today 4:00 PM",
    status: "pending",
    template: "Hi Rajesh, here are the site visit slots for this weekend. Please confirm!",
  },
  {
    id: "FU-204",
    leadId: "L-1005",
    leadName: "Vikram Joshi",
    phone: "+91 97766 55443",
    type: "call",
    dueAt: "Today 3:00 PM",
    status: "overdue",
  },
  {
    id: "FU-205",
    leadId: "L-1008",
    leadName: "Divya Nair",
    phone: "+91 93322 11009",
    type: "call",
    dueAt: "Tomorrow 10:00 AM",
    status: "pending",
  },
  {
    id: "FU-206",
    leadId: "L-1002",
    leadName: "Priya Sharma",
    phone: "+91 91234 56789",
    type: "visit",
    dueAt: "Tomorrow 11:00 AM",
    status: "pending",
  },
];

export const DEAL_STAGES: DealStage[] = [
  { id: "new", name: "New Lead", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300", leads: LEADS.filter((l) => l.status === "new") },
  { id: "contacted", name: "Contacted", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400", leads: LEADS.filter((l) => l.status === "contacted") },
  { id: "site-visit", name: "Demo / Site Visit", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", leads: LEADS.filter((l) => l.status === "site-visit") },
  { id: "negotiation", name: "Negotiation", color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400", leads: LEADS.filter((l) => l.status === "negotiation") },
  { id: "closed-won", name: "Closed Won", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", leads: LEADS.filter((l) => l.status === "closed-won") },
];

export const TEAM: TeamMember[] = [
  { id: "T-1", name: "Amit Rao", role: "Senior Telecaller", calls: 124, connects: 68, conversion: 22, avatar: "AR" },
  { id: "T-2", name: "Neha Singh", role: "Relationship Manager", calls: 98, connects: 54, conversion: 31, avatar: "NS" },
  { id: "T-3", name: "Rohan Das", role: "Telecaller", calls: 156, connects: 72, conversion: 18, avatar: "RD" },
  { id: "T-4", name: "Sneha Iyer", role: "Field Agent", calls: 67, connects: 41, conversion: 29, avatar: "SI" },
];
