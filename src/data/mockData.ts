import type { Owner, Parcel, Transaction, Dispute, SurveyRecord, ParcelStatus } from '../types';

// 20 Realistic Owners
export const mockOwners: Owner[] = [
  { id: 'OW-201', fullName: 'Kofi Mensah', nationalId: 'GHA-723491028-1', email: 'kofi.mensah@maplot.gov.gh', phone: '+233 24 123 4567', address: '12 Ring Road Central, Kokomlemle, Accra', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
  { id: 'OW-202', fullName: 'Dr. Elizabeth Osei', nationalId: 'GHA-374182902-8', email: 'elizabeth.osei@outlook.com', phone: '+233 20 345 6789', address: '45 Senchi Street, Airport Residential Area, Accra', photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
  { id: 'OW-203', fullName: 'Mr. Kwame Boateng', nationalId: 'GHA-102938475-6', email: 'kwame.boateng@gmail.com', phone: '+233 55 555 1234', address: '8 Liberation Road, East Legon, Accra', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
  { id: 'OW-204', fullName: 'Mrs. Fatima Mahama', nationalId: 'GHA-847291039-2', email: 'fatima.mahama@yahoo.com', phone: '+233 27 777 8899', address: '22 Giffard Road, Cantonments, Accra', photoUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150' },
  { id: 'OW-205', fullName: 'Chief Emmanuel Kojo', nationalId: 'GHA-456712391-4', email: 'emmanuel.kojo@kojogroup.com', phone: '+233 24 888 2211', address: '17 Spintex Road, Baatsona, Accra', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
  { id: 'OW-206', fullName: 'Amina Owusu-Ansa', nationalId: 'GHA-293847192-3', email: 'amina.owusu@gmail.com', phone: '+233 24 999 0000', address: '3 Castle Road, Osu, Accra', photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150' },
  { id: 'OW-207', fullName: 'Professor Ken Appiah', nationalId: 'GHA-901827382-7', email: 'ken.appiah@university.edu.gh', phone: '+233 20 111 2222', address: 'University of Ghana Campus, Legon, Accra', photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' },
  { id: 'OW-208', fullName: 'Gloria Akosua Addo', nationalId: 'GHA-736281901-5', email: 'gloria.a@addoproperties.com', phone: '+233 24 333 4444', address: 'Flat B3, Westlands Estate, West Legon, Accra', photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
  { id: 'OW-209', fullName: 'Senator David Mensah', nationalId: 'GHA-112233445-9', email: 'david.mensah@parliament.gov.gh', phone: '+233 24 444 5555', address: 'Parliamentarians Estate, Dzorwulu, Accra', photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150' },
  { id: 'OW-210', fullName: 'Kofi Bio Jr.', nationalId: 'GHA-556677889-0', email: 'kofi.bio@outlook.com', phone: '+233 54 111 9999', address: 'Kanda Estates, Accra', photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150' },
  { id: 'OW-211', fullName: 'Hon. Justice Akwasi Asare', nationalId: 'GHA-889900112-1', email: 'akwasi.asare@judiciary.gov.gh', phone: '+233 20 222 3333', address: 'Roman Ridge, Accra', photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
  { id: 'OW-212', fullName: 'Engr. Yusuf Gyasi', nationalId: 'GHA-142536489-3', email: 'yusuf.gyasi@apexcon.com.gh', phone: '+233 24 777 1111', address: '12 Industrial Area, North Industrial Area, Accra', photoUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150' },
  { id: 'OW-213', fullName: 'Ewurama Afriyie', nationalId: 'GHA-958473628-5', email: 'ewurama.afriyie@gmail.com', phone: '+233 27 444 8888', address: '27 Airport Bypass Road, Airport, Accra', photoUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150' },
  { id: 'OW-214', fullName: 'Dr. Samuel Adjei', nationalId: 'GHA-104928374-2', email: 'samuel.adjei@medical.com.gh', phone: '+233 50 888 7777', address: 'Korle Bu Residence, Dansoman, Accra', photoUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150' },
  { id: 'OW-215', fullName: 'Hajia Zainab Gyamfi', nationalId: 'GHA-627384910-4', email: 'zainab.gyamfi@yahoo.com', phone: '+233 24 555 4444', address: '4 Gyamfi Hill, Tesano, Accra', photoUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150' },
  { id: 'OW-216', fullName: 'Mr. Kwabena Asante', nationalId: 'GHA-283749102-9', email: 'kwabena.asante@asanteconsult.com.gh', phone: '+233 24 333 9999', address: '9 Graphic Road, Adabraka, Accra', photoUrl: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=150' },
  { id: 'OW-217', fullName: 'Mrs. Rita Asare', nationalId: 'GHA-482910384-5', email: 'rita.asare@live.com', phone: '+233 55 123 9876', address: '5 Garden View, Labone, Accra', photoUrl: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150' },
  { id: 'OW-218', fullName: 'Colonel Yaw Addo (Rtd)', nationalId: 'GHA-772288301-8', email: 'yaw.addo@mil.gh', phone: '+233 24 987 6543', address: 'Burma Camp, Accra', photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150' },
  { id: 'OW-219', fullName: 'Prince Kwesi Johnson', nationalId: 'GHA-384910293-1', email: 'kwesi.johnson@royalheritage.com.gh', phone: '+233 50 222 1111', address: 'Palace Drive, East Legon Hills, Accra', photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150' },
  { id: 'OW-220', fullName: 'Miss Efua Owusu', nationalId: 'GHA-583920194-6', email: 'efua.owusu@gmail.com', phone: '+233 24 555 7777', address: 'Sakumono Estates, Tema', photoUrl: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?w=150' }
];

// Center coordinates for Accra, Ghana
const CENTER_LAT = 5.6037;
const CENTER_LNG = -0.1870;

// Programmatically generate 56 parcels in a neat grid for testing GIS
export const mockParcels: Parcel[] = [];

const statuses: ParcelStatus[] = [
  'Verified', 'Verified', 'Verified', 'Verified', 'Verified', // 5
  'Pending', 'Pending', // 2
  'Disputed', // 1
  'Sold', 'Sold', // 2
  'Available' // 1
];

const landUses = ['Residential', 'Commercial', 'Agricultural', 'Industrial', 'Mixed Use'];

// Grid dimensions (7 rows, 8 columns)
const ROWS = 7;
const COLS = 8;
const STEP_LAT = 0.0035; // Grid spacing
const STEP_LNG = 0.0035;

let parcelCounter = 1001;

for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const pId = `PL-${parcelCounter++}`;
    
    // Grid box coordinates
    const startLat = CENTER_LAT + (r - ROWS / 2) * STEP_LAT;
    const startLng = CENTER_LNG + (c - COLS / 2) * STEP_LNG;
    
    // Add small random noise to make the parcel shapes look organic and not perfectly square
    const noise = () => (Math.random() - 0.5) * 0.0004;
    
    const lat1 = startLat + noise();
    const lng1 = startLng + noise();
    const lat2 = startLat + STEP_LAT - 0.0005 + noise();
    const lng2 = startLng + noise();
    const lat3 = startLat + STEP_LAT - 0.0005 + noise();
    const lng3 = startLng + STEP_LNG - 0.0005 + noise();
    const lat4 = startLat + noise();
    const lng4 = startLng + STEP_LNG - 0.0005 + noise();
    
    // Close polygon loop
    const coordinates: [number, number][] = [
      [lat1, lng1],
      [lat2, lng2],
      [lat3, lng3],
      [lat4, lng4],
      [lat1, lng1]
    ];
    
    // Center point
    const center: [number, number] = [
      (lat1 + lat2 + lat3 + lat4) / 4,
      (lng1 + lng2 + lng3 + lng4) / 4
    ];
    
    // Deterministic random selection based on parcel ID index
    const statusIndex = (r * COLS + c) % statuses.length;
    const status = statuses[statusIndex];
    
    const landUseIndex = (r + c) % landUses.length;
    const landUse = landUses[landUseIndex];
    
    // Size between 0.5 to 5.5 Hectares
    const sizeHectares = Number((0.5 + ((r * c + r + c) % 11) * 0.5).toFixed(2));
    
    // Owner assignment (available parcels have no owner, or rather, owner is Government)
    const ownerIndex = (r * 3 + c * 2) % mockOwners.length;
    const owner = mockOwners[ownerIndex];
    
    const valuation = Math.round((50000 + (sizeHectares - 0.5) * 70000 + ((r * c) % 10) * 10000) / 100) * 100;
    
    // Location name
    const sectors = ['East Legon', 'Cantonments', 'Airport Residential', 'Roman Ridge', 'Labone', 'Dzorwulu'];
    const sector = sectors[(r + c) % sectors.length];
    
    mockParcels.push({
      id: pId,
      ownerId: status === 'Available' ? 'OW-GOV' : owner.id,
      ownerName: status === 'Available' ? 'Ministry of Lands and Natural Resources' : owner.fullName,
      sizeHectares,
      location: `${sector}, Plot ${100 + r * 10 + c}, Accra, Ghana`,
      status,
      coordinates,
      center,
      surveyPlanId: `SP-${2000 + parcelCounter}`,
      landUse,
      valuationAmount: valuation,
      lastUpdated: new Date(2025, 0 + (r % 12), 1 + (c % 28)).toISOString().split('T')[0],
      titleDeedNumber: `TD-${10000 + parcelCounter}`,
      zoningCode: landUse.substring(0, 3).toUpperCase() + '-' + (100 + r * 10 + c)
    });
  }
}

// Generate Survey Records dynamically
export const mockSurveyRecords: SurveyRecord[] = mockParcels.map((p, idx) => {
  const surveyors = ['Engr. Sylvester James', 'Arch. David Coker', 'Engr. Sarah Amankwah', 'Surv. Bashir Mohammed'];
  const surveyor = surveyors[idx % surveyors.length];
  
  return {
    id: `SR-${5000 + idx}`,
    parcelId: p.id,
    surveyorName: surveyor,
    surveyDate: new Date(new Date(p.lastUpdated).getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    planNumber: p.surveyPlanId,
    boundaryPoints: p.coordinates.map(c => ({ lat: c[0], lng: c[1] })),
    documentUrl: '#'
  };
});

// Generate 30 Transactions
export const mockTransactions: Transaction[] = [];
const transactionStatuses: ('Completed' | 'Pending' | 'Cancelled')[] = ['Completed', 'Completed', 'Completed', 'Pending', 'Cancelled'];

for (let i = 0; i < 30; i++) {
  const parcel = mockParcels[i % mockParcels.length];
  // Buyer is the next owner in list
  const buyer = mockOwners[(i + 1) % mockOwners.length];
  const sellerName = parcel.ownerName;
  const buyerName = buyer.fullName;
  const date = new Date(2025, 1 + (i % 11), 5 + (i % 20)).toISOString().split('T')[0];
  const status = transactionStatuses[i % transactionStatuses.length];
  
  mockTransactions.push({
    id: `TX-${8000 + i}`,
    parcelId: parcel.id,
    sellerName: status === 'Cancelled' ? buyerName : sellerName, // switch around just for variety
    buyerName: status === 'Cancelled' ? sellerName : buyerName,
    amount: parcel.valuationAmount * 0.95,
    date,
    status,
    documentUrl: '#'
  });
}

// Generate 10 Disputes
export const mockDisputes: Dispute[] = [];
const disputeDescriptions = [
  'Overlapping boundary claimed by neighboring property owner.',
  'Inheritance dispute among siblings regarding division of the estate.',
  'Unlawful encroachment of commercial building fence on residential plot.',
  'Double sale of property by fraudulent land agent.',
  'Disagreement over easement and access road coordinates.',
  'Government acquisition query regarding buffer zone boundaries.',
  'Tenant claiming adverse possession rights after long occupancy.',
  'Survey beacon relocation dispute by unknown parties.',
  'Zoning violation dispute registered by local planning authority.',
  'Mortgage default foreclosure challenge by title holder.'
];

const disputeStatuses: ('Open' | 'Under Review' | 'Resolved')[] = ['Open', 'Under Review', 'Under Review', 'Resolved'];

// Get 10 disputed parcels
const disputedParcels = mockParcels.filter(p => p.status === 'Disputed');
const secondaryParcels = mockParcels.filter(p => p.status === 'Pending');

for (let i = 0; i < 10; i++) {
  const parcel = disputedParcels[i % disputedParcels.length] || secondaryParcels[i % secondaryParcels.length];
  const complainant = mockOwners[(i + 4) % mockOwners.length];
  
  mockDisputes.push({
    id: `DP-${4000 + i}`,
    parcelId: parcel.id,
    complainantName: complainant.fullName,
    complainantPhone: complainant.phone,
    description: disputeDescriptions[i % disputeDescriptions.length],
    dateFiled: new Date(2025, 3 + (i % 8), 10 + (i % 15)).toISOString().split('T')[0],
    status: disputeStatuses[i % disputeStatuses.length],
    resolutionDetails: i % disputeStatuses.length === 3 ? 'Boundary redrawn after joint surveyor arbitration.' : undefined
  });
}
