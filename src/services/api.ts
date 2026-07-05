import { mockParcels, mockOwners, mockTransactions, mockDisputes, mockSurveyRecords } from '../data/mockData';
import type { Parcel, Owner, Transaction, Dispute, SurveyRecord, VerificationResult } from '../types';

// DB initialization helper
const initLocalStorageDB = () => {
  if (!localStorage.getItem('lovms_parcels')) {
    localStorage.setItem('lovms_parcels', JSON.stringify(mockParcels));
  }
  if (!localStorage.getItem('lovms_owners')) {
    localStorage.setItem('lovms_owners', JSON.stringify(mockOwners));
  }
  if (!localStorage.getItem('lovms_transactions')) {
    localStorage.setItem('lovms_transactions', JSON.stringify(mockTransactions));
  }
  if (!localStorage.getItem('lovms_disputes')) {
    localStorage.setItem('lovms_disputes', JSON.stringify(mockDisputes));
  }
  if (!localStorage.getItem('lovms_surveys')) {
    localStorage.setItem('lovms_surveys', JSON.stringify(mockSurveyRecords));
  }
};

// Call immediately to load data
initLocalStorageDB();

// Simulated API latency
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const apiService = {
  // Parcels API
  async getParcels(): Promise<Parcel[]> {
    await delay(300);
    const data = localStorage.getItem('lovms_parcels');
    return data ? JSON.parse(data) : [];
  },

  async getParcelById(id: string): Promise<Parcel | null> {
    await delay(200);
    const parcels = await this.getParcels();
    return parcels.find((p) => p.id.toLowerCase() === id.toLowerCase()) || null;
  },

  async searchParcels(query: string, status?: string): Promise<Parcel[]> {
    await delay(400);
    let parcels = await this.getParcels();
    const cleanQuery = query.toLowerCase().trim();

    if (cleanQuery) {
      parcels = parcels.filter(
        (p) =>
          p.id.toLowerCase().includes(cleanQuery) ||
          p.ownerName.toLowerCase().includes(cleanQuery) ||
          p.location.toLowerCase().includes(cleanQuery)
      );
    }

    if (status && status !== 'All') {
      parcels = parcels.filter((p) => p.status === status);
    }

    return parcels;
  },

  // Owners API
  async getOwners(): Promise<Owner[]> {
    await delay(200);
    const data = localStorage.getItem('lovms_owners');
    return data ? JSON.parse(data) : [];
  },

  async getOwnerById(id: string): Promise<Owner | null> {
    await delay(150);
    const owners = await this.getOwners();
    return owners.find((o) => o.id === id) || null;
  },

  // Transactions API
  async getTransactions(parcelId?: string): Promise<Transaction[]> {
    await delay(300);
    const data = localStorage.getItem('lovms_transactions');
    let txs: Transaction[] = data ? JSON.parse(data) : [];
    
    // Sort transactions by date descending
    txs = txs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (parcelId) {
      return txs.filter((t) => t.parcelId.toLowerCase() === parcelId.toLowerCase());
    }
    return txs;
  },

  // Disputes API
  async getDisputes(status?: string): Promise<Dispute[]> {
    await delay(350);
    const data = localStorage.getItem('lovms_disputes');
    let disputes: Dispute[] = data ? JSON.parse(data) : [];
    
    // Sort by date descending
    disputes = disputes.sort((a, b) => new Date(b.dateFiled).getTime() - new Date(a.dateFiled).getTime());

    if (status && status !== 'All') {
      return disputes.filter((d) => d.status === status);
    }
    return disputes;
  },

  async createDispute(disputeData: Omit<Dispute, 'id' | 'dateFiled' | 'status'>): Promise<Dispute> {
    await delay(600);
    const disputes = await this.getDisputes();
    const parcels = await this.getParcels();

    const newDispute: Dispute = {
      ...disputeData,
      id: `DP-${4000 + disputes.length + 1}`,
      dateFiled: new Date().toISOString().split('T')[0],
      status: 'Open'
    };

    // Update disputes in LocalStorage
    localStorage.setItem('lovms_disputes', JSON.stringify([newDispute, ...disputes]));

    // Mark corresponding parcel as "Disputed"
    const updatedParcels = parcels.map((p) => {
      if (p.id.toLowerCase() === disputeData.parcelId.toLowerCase()) {
        return { ...p, status: 'Disputed' as const };
      }
      return p;
    });
    localStorage.setItem('lovms_parcels', JSON.stringify(updatedParcels));

    return newDispute;
  },

  // Survey API
  async getSurveyPlanByParcelId(parcelId: string): Promise<SurveyRecord | null> {
    await delay(200);
    const data = localStorage.getItem('lovms_surveys');
    const surveys: SurveyRecord[] = data ? JSON.parse(data) : [];
    return surveys.find((s) => s.parcelId.toLowerCase() === parcelId.toLowerCase()) || null;
  },

  // Verification API
  async verifyLandOwnership(
    parcelId: string,
    ownerName: string,
    nationalId: string
  ): Promise<VerificationResult> {
    await delay(800);
    const parcels = await this.getParcels();
    const owners = await this.getOwners();

    const parcel = parcels.find((p) => p.id.toLowerCase() === parcelId.toLowerCase().trim());

    if (!parcel) {
      return {
        success: false,
        message: `Verification Failed: Parcel ID '${parcelId}' could not be found in the system registry.`
      };
    }

    if (parcel.status === 'Available') {
      return {
        success: false,
        message: `Verification Info: Parcel ID '${parcelId}' is registered as state-owned/public land. No private ownership record exists.`,
        parcel
      };
    }

    const owner = owners.find((o) => o.id === parcel.ownerId);

    if (!owner) {
      return {
        success: false,
        message: `Critical Mismatch: Owner database record for Parcel ID '${parcelId}' is corrupted or missing.`,
        parcel
      };
    }

    // Perform validation checks
    const cleanedSearchName = ownerName.toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanedRealName = owner.fullName.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // Allow partial match (e.g. "Ibrahim Musa" matches "Alhaji Ibrahim Musa")
    const nameMatch = cleanedRealName.includes(cleanedSearchName) || cleanedSearchName.includes(cleanedRealName);
    const idMatch = owner.nationalId.toLowerCase().replace(/[^a-z0-9]/g, '') === nationalId.toLowerCase().replace(/[^a-z0-9]/g, '');

    if (nameMatch && idMatch) {
      return {
        success: true,
        message: `Verification Success: The owner identity matches official registry records for Parcel ID '${parcelId}'.`,
        parcel,
        owner,
        matchDetails: { idMatch: true, nameMatch: true }
      };
    } else {
      let mismatchMsg = 'Verification Failed: ';
      if (!nameMatch && !idMatch) {
        mismatchMsg += 'Both the owner name and Ghana Card PIN do not match official records.';
      } else if (!nameMatch) {
        mismatchMsg += `Owner name '${ownerName}' does not match official record for this parcel.`;
      } else {
        mismatchMsg += 'The Ghana Card PIN does not match official record for the registered owner.';
      }

      return {
        success: false,
        message: mismatchMsg,
        parcel,
        owner,
        matchDetails: { idMatch, nameMatch }
      };
    }
  }
};
