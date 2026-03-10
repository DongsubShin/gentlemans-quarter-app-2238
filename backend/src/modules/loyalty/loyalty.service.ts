import { Injectable } from '@nestjs/common';
import { BaseService } from '../../common/services/base.service';
import { LoyaltyCard, LoyaltyTier } from './entities/loyalty-card.entity';
import { LoyaltyRepository } from './loyalty.repository';

@Injectable()
export class LoyaltyService extends BaseService<LoyaltyCard> {
  constructor(private readonly loyaltyRepo: LoyaltyRepository) {
    super(loyaltyRepo, 'LoyaltyCard');
  }

  async addPoints(clientId: string, amount: number): Promise<LoyaltyCard> {
    const card = await this.loyaltyRepo.findOne({ where: { clientId } });
    if (!card) throw new Error('Loyalty card not found');

    card.points += amount;
    card.tier = this.calculateTier(card.points);
    
    return this.loyaltyRepo.update(card.id, card) as Promise<LoyaltyCard>;
  }

  private calculateTier(points: number): LoyaltyTier {
    if (points >= 1000) return LoyaltyTier.PLATINUM;
    if (points >= 500) return LoyaltyTier.GOLD;
    if (points >= 200) return LoyaltyTier.SILVER;
    return LoyaltyTier.BRONZE;
  }
}