import { Injectable } from '@nestjs/common';
import { BaseService } from '../../common/services/base.service';
import { QueueEntry, QueueStatus } from './entities/queue-entry.entity';
import { QueueRepository } from './queue.repository';

@Injectable()
export class QueueService extends BaseService<QueueEntry> {
  constructor(private readonly queueRepo: QueueRepository) {
    super(queueRepo, 'QueueEntry');
  }

  async joinQueue(clientId: string, barberId?: string): Promise<QueueEntry> {
    const currentQueue = await this.queueRepo.findAll({ 
      where: { status: QueueStatus.WAITING } 
    });
    
    const position = currentQueue.length + 1;
    const estimatedWait = position * 20; // 20 mins per person avg

    return this.queueRepo.create({
      clientId,
      barberId,
      position,
      estimatedWait,
      status: QueueStatus.WAITING,
    });
  }

  async updateStatus(id: string, status: QueueStatus): Promise<QueueEntry> {
    const entry = await this.update(id, { status });
    if (status === QueueStatus.COMPLETED || status === QueueStatus.CANCELLED) {
      await this.reorderQueue();
    }
    return entry;
  }

  private async reorderQueue() {
    // Logic to shift positions of WAITING entries
  }
}