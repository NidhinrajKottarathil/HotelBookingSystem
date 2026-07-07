import { AuditLog, AuditAction } from '../types';

/**
 * Audit Service - Handles audit logging for compliance and history tracking
 */
class AuditService {
  private auditLogs: AuditLog[] = [];
  private nextAuditId = 1;

  /**
   * Log an action
   */
  logAction(
    entityType: 'ROOM' | 'BOOKING' | 'CUSTOMER' | 'LOYALTY_MEMBER',
    entityId: string,
    action: AuditAction,
    userId: string,
    changes?: Record<string, any>,
    ipAddress?: string
  ): AuditLog {
    const log: AuditLog = {
      id: `audit-${this.nextAuditId++}`,
      entityType,
      entityId,
      action,
      userId,
      changes: changes || {},
      timestamp: new Date(),
      ipAddress,
    };

    this.auditLogs.push(log);
    return log;
  }

  /**
   * Get audit logs for an entity
   */
  getEntityAuditLogs(
    entityType: 'ROOM' | 'BOOKING' | 'CUSTOMER' | 'LOYALTY_MEMBER',
    entityId: string,
    limit: number = 50
  ): AuditLog[] {
    return this.auditLogs
      .filter((log) => log.entityType === entityType && log.entityId === entityId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  /**
   * Get audit logs by user
   */
  getLogsByUser(userId: string, limit: number = 50): AuditLog[] {
    return this.auditLogs
      .filter((log) => log.userId === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  /**
   * Get room history
   */
  getRoomHistory(roomId: string): AuditLog[] {
    return this.getEntityAuditLogs('ROOM', roomId, 1000);
  }

  /**
   * Get booking history
   */
  getBookingHistory(bookingId: string): AuditLog[] {
    return this.getEntityAuditLogs('BOOKING', bookingId, 1000);
  }

  /**
   * Get customer history (for privacy compliance)
   */
  getCustomerHistory(customerId: string): AuditLog[] {
    return this.getEntityAuditLogs('CUSTOMER', customerId, 1000);
  }
}

export default new AuditService();
