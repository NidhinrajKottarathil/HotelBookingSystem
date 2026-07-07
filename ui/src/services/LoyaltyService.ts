import { LoyaltyMember, LoyaltyTier } from '../types';

/**
 * Loyalty Service - Handles loyalty program operations
 */
class LoyaltyService {
  private members: LoyaltyMember[] = [];
  private nextMemberId = 1;

  private readonly POINTS_PER_DOLLAR = 10; // 1 point per $0.10 spent
  private readonly TIER_THRESHOLDS = {
    BRONZE: 0,
    SILVER: 5000,
    GOLD: 15000,
    PLATINUM: 50000,
  };

  private readonly TIER_BENEFITS = {
    BRONZE: { discount: 0, points_multiplier: 1 },
    SILVER: { discount: 5, points_multiplier: 1.25 },
    GOLD: { discount: 10, points_multiplier: 1.5 },
    PLATINUM: { discount: 15, points_multiplier: 2 },
  };

  constructor() {
    this.initializeSampleMembers();
  }

  /**
   * Initialize sample loyalty members
   */
  private initializeSampleMembers(): void {
    const sampleMembers: LoyaltyMember[] = [
      {
        id: 'loyalty-001',
        customerId: 'customer-001',
        membershipNumber: 'LM-001-001',
        tier: LoyaltyTier.GOLD,
        totalPoints: 15500,
        totalNightsStayed: 25,
        totalSpent: 5000,
        joinDate: new Date('2022-01-15'),
        lastActivityDate: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    this.members = sampleMembers;
  }

  /**
   * Create a new loyalty member
   */
  createMember(customerId: string): LoyaltyMember {
    // Check if member already exists
    if (this.members.some((m) => m.customerId === customerId)) {
      throw new Error('Customer already has a loyalty membership');
    }

    const newMember: LoyaltyMember = {
      id: `loyalty-${this.nextMemberId++}`,
      customerId,
      membershipNumber: `LM-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      tier: LoyaltyTier.BRONZE,
      totalPoints: 0,
      totalNightsStayed: 0,
      totalSpent: 0,
      joinDate: new Date(),
      lastActivityDate: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.members.push(newMember);
    return newMember;
  }

  /**
   * Get member by customer ID
   */
  getMemberByCustomerId(customerId: string): LoyaltyMember | undefined {
    return this.members.find((m) => m.customerId === customerId);
  }

  /**
   * Get member by ID
   */
  getMemberById(memberId: string): LoyaltyMember | undefined {
    return this.members.find((m) => m.id === memberId);
  }

  /**
   * Add points to member account
   */
  addPoints(
    memberId: string,
    amount: number
  ): { points: number; tier: LoyaltyTier } | null {
    const member = this.members.find((m) => m.id === memberId);
    if (!member) {
      return null;
    }

    // Apply tier multiplier
    const multiplier = this.TIER_BENEFITS[member.tier].points_multiplier;
    const pointsToAdd = Math.round(amount * this.POINTS_PER_DOLLAR * multiplier);

    member.totalPoints += pointsToAdd;
    member.lastActivityDate = new Date();
    member.updatedAt = new Date();

    // Check tier upgrade
    this.updateTier(member);

    return {
      points: member.totalPoints,
      tier: member.tier,
    };
  }

  /**
   * Redeem points
   */
  redeemPoints(memberId: string, points: number): boolean {
    const member = this.members.find((m) => m.id === memberId);
    if (!member || member.totalPoints < points) {
      return false;
    }

    member.totalPoints -= points;
    member.lastActivityDate = new Date();
    member.updatedAt = new Date();

    // Check tier downgrade
    this.updateTier(member);

    return true;
  }

  /**
   * Update member tier based on points
   */
  private updateTier(member: LoyaltyMember): void {
    const points = member.totalPoints;
    let newTier: LoyaltyTier = LoyaltyTier.BRONZE;

    if (points >= this.TIER_THRESHOLDS.PLATINUM) {
      newTier = LoyaltyTier.PLATINUM;
    } else if (points >= this.TIER_THRESHOLDS.GOLD) {
      newTier = LoyaltyTier.GOLD;
    } else if (points >= this.TIER_THRESHOLDS.SILVER) {
      newTier = LoyaltyTier.SILVER;
    }

    if (newTier !== member.tier) {
      member.tier = newTier;
      member.updatedAt = new Date();
    }
  }

  /**
   * Record a stay
   */
  recordStay(
    memberId: string,
    nights: number,
    amountSpent: number
  ): { totalNights: number; totalSpent: number; pointsEarned: number } | null {
    const member = this.members.find((m) => m.id === memberId);
    if (!member) {
      return null;
    }

    member.totalNightsStayed += nights;
    member.totalSpent += amountSpent;
    member.lastActivityDate = new Date();

    // Add points for stay
    const pointsResult = this.addPoints(memberId, amountSpent);

    return {
      totalNights: member.totalNightsStayed,
      totalSpent: member.totalSpent,
      pointsEarned: pointsResult?.points || 0,
    };
  }

  /**
   * Get member discount based on tier
   */
  getMemberDiscount(memberId: string): number {
    const member = this.members.find((m) => m.id === memberId);
    if (!member) {
      return 0;
    }

    return this.TIER_BENEFITS[member.tier].discount;
  }

  /**
   * Get tier upgrade progress
   */
  getTierUpgradeProgress(
    memberId: string
  ): {
    currentTier: LoyaltyTier;
    currentPoints: number;
    nextTier: LoyaltyTier | null;
    pointsNeeded: number;
  } | null {
    const member = this.members.find((m) => m.id === memberId);
    if (!member) {
      return null;
    }

    const currentTier = member.tier;
    const currentPoints = member.totalPoints;

    let nextTier: LoyaltyTier | null = null;
    let pointsNeeded = 0;

    if (currentTier === LoyaltyTier.BRONZE && currentPoints < this.TIER_THRESHOLDS.SILVER) {
      nextTier = LoyaltyTier.SILVER;
      pointsNeeded = this.TIER_THRESHOLDS.SILVER - currentPoints;
    } else if (
      currentTier === LoyaltyTier.SILVER &&
      currentPoints < this.TIER_THRESHOLDS.GOLD
    ) {
      nextTier = LoyaltyTier.GOLD;
      pointsNeeded = this.TIER_THRESHOLDS.GOLD - currentPoints;
    } else if (currentTier === LoyaltyTier.GOLD && currentPoints < this.TIER_THRESHOLDS.PLATINUM) {
      nextTier = LoyaltyTier.PLATINUM;
      pointsNeeded = this.TIER_THRESHOLDS.PLATINUM - currentPoints;
    }

    return {
      currentTier,
      currentPoints,
      nextTier,
      pointsNeeded,
    };
  }
}

export default new LoyaltyService();
