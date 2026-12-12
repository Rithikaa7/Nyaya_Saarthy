export type Lawyer = {
  id: string;
  name: string;
  type: 'Legal-Aid Panel' | 'Private Advocate';
  practiceAreas: string[];
  jurisdiction: string;
  languages: string[];
  verified: boolean;
  avatarUrl: string;
  description: string;
  contact: string;
  sourceInfo: string;
};

export const MOCK_LAWYERS: Lawyer[] = [
  {
    id: 'l1',
    name: 'Priya Sharma',
    type: 'Legal-Aid Panel',
    practiceAreas: ['Labour Law', 'Unpaid Wages', 'Workplace Injury'],
    jurisdiction: 'Chennai South',
    languages: ['Tamil', 'English', 'Hindi'],
    verified: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=priya',
    description: 'Empaneled with DLSA Chennai since 2018. Specializes in helping workers recover unpaid dues and PF settlements.',
    contact: 'DLSA Chennai South - Panel No: 402',
    sourceInfo: 'Verified via DLSA Roster 2026'
  },
  {
    id: 'l2',
    name: 'Rajesh Kumar',
    type: 'Private Advocate',
    practiceAreas: ['Property Dispute', 'Civil Litigation'],
    jurisdiction: 'Chennai North',
    languages: ['Tamil', 'English'],
    verified: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=rajesh',
    description: 'Over 15 years of experience in property rights, tenant disputes, and family partitions.',
    contact: 'rajesh.legal@example.com',
    sourceInfo: 'Bar Council of Tamil Nadu (Verified)'
  },
  {
    id: 'l3',
    name: 'Anitha Reddy',
    type: 'Legal-Aid Panel',
    practiceAreas: ['Family Dispute', 'Domestic Violence', 'Maintenance'],
    jurisdiction: 'Chennai Central',
    languages: ['Tamil', 'Telugu', 'English'],
    verified: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=anitha',
    description: 'Specializes in family court matters and women\'s rights. Regular counselor at the family court mediation center.',
    contact: 'DLSA Chennai Central - Panel No: 115',
    sourceInfo: 'Verified via DLSA Roster 2026'
  },
  {
    id: 'l4',
    name: 'Suresh Menon',
    type: 'Private Advocate',
    practiceAreas: ['Labour Law', 'Wrongful Termination'],
    jurisdiction: 'Chennai Industrial Area',
    languages: ['Tamil', 'Malayalam'],
    verified: false,
    avatarUrl: 'https://i.pravatar.cc/150?u=suresh',
    description: 'Private practitioner taking up labour tribunal cases. Profile under review.',
    contact: 'suresh.menon.law@example.com',
    sourceInfo: 'Unverified / Pending Renewal'
  },
  {
    id: 'l5',
    name: 'Deepa Natarajan',
    type: 'Legal-Aid Panel',
    practiceAreas: ['Cybercrime', 'Consumer Complaint'],
    jurisdiction: 'Chennai City',
    languages: ['Tamil', 'English'],
    verified: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=deepa',
    description: 'Handles modern consumer fraud and digital financial disputes. Connected with the Cyber Crime cell initiatives.',
    contact: 'DLSA Chennai Central - Panel No: 289',
    sourceInfo: 'Verified via DLSA Roster 2026'
  }
];

export type LawyerRequest = {
  id: string;
  lawyerId: string;
  caseId: string;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Appointment Confirmed';
  timestamp: string;
};

// In-memory mock store for requests
export const mockRequests: LawyerRequest[] = [];

export const addRequest = (req: LawyerRequest) => {
  mockRequests.push(req);
};
export const getRequests = () => mockRequests;
