export interface PaymentOrderRequest {
  orderId: string;
  amount: number;
  currency: string;
  studentUid: string;
  courseId: string;
}

export interface PaymentVerificationRequest {
  orderId: string;
  paymentReference: string;
  signature?: string;
}

export interface PaymentProvider {
  readonly name: string;
  readonly isConfigured: boolean;
  createGatewayOrder(req: PaymentOrderRequest): Promise<{
    gatewayOrderId: string;
    configured: boolean;
    note: string;
  }>;
  verifyPayment(req: PaymentVerificationRequest): Promise<{
    verified: boolean;
    reason: string;
  }>;
  refundPayment(paymentReference: string, amount: number): Promise<{
    refunded: boolean;
    refundReference?: string;
    reason: string;
  }>;
}

/**
 * Default modular adapter when no payment gateway is connected yet.
 * Never fabricates a paid or verified transaction.
 */
export const modularPendingProvider: PaymentProvider = {
  name: 'modular-unconfigured',
  isConfigured: false,
  async createGatewayOrder(req) {
    return {
      gatewayOrderId: `PENDING-${req.orderId}`,
      configured: false,
      note: 'Order recorded in pending state. Connect a payment gateway adapter in backend/src/paymentProvider.ts to accept online payments.'
    };
  },
  async verifyPayment() {
    return {
      verified: false,
      reason: 'Payment gateway is not configured on the backend. Orders cannot be marked paid without server-side gateway verification.'
    };
  },
  async refundPayment() {
    return {
      refunded: false,
      reason: 'Payment gateway is not configured for automated refunds.'
    };
  }
};
