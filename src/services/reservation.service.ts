import type {
  CreateReservationRequest,
  ReservationReceipt,
} from "@/types/reservation.types";
import { VehicleService } from "./vehicle.service";
import { generateId } from "@/lib/utils";


const reservations: Map<string, ReservationReceipt> = new Map();


export const ReservationService = {
  /**
   * Creates a new vehicle reservation.
   * Generates an order number, calculates deposit, and stores the receipt.
   *
   * @throws Error if the vehicleId doesn't correspond to an existing vehicle
   */
  create(data: CreateReservationRequest): ReservationReceipt {
    const vehicle = VehicleService.getById(data.vehicleId);

    if (!vehicle) {
      throw new Error(`Vehicle with ID "${data.vehicleId}" not found`);
    }

    const orderNumber = generateId("AE-RE");

    const receipt: ReservationReceipt = {
      orderNumber,
      name: data.name,
      email: data.email,
      vehicleSummary: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      basePrice: vehicle.price,
      securityDeposit: 1000,
      estimatedDelivery: "14-21 Business Days",
      timestamp: new Date().toISOString(),
    };

    reservations.set(orderNumber, receipt);

    return receipt;
  },

  /**
   * Retrieves a reservation by its order number.
   */
  getByOrderNumber(orderNumber: string): ReservationReceipt | undefined {
    return reservations.get(orderNumber);
  },
};
