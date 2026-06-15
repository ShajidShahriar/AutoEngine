
export interface CreateReservationRequest {
  name: string;
  email: string;
  phone: string;
  vehicleId: string;
}

export interface ReservationReceipt {
  orderNumber: string;
  name: string;
  email: string;
  vehicleSummary: string;
  basePrice: number;
  securityDeposit: number;
  estimatedDelivery: string;
  timestamp: string;
}
