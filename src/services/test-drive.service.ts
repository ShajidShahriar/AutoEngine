import type {
  CreateTestDriveRequest,
  TestDriveConfirmation,
} from "@/types/test-drive.types";
import { VehicleService } from "./vehicle.service";
import { generateId } from "@/lib/utils";


const testDrives: Map<string, TestDriveConfirmation> = new Map();


export const TestDriveService = {
  /**
   * Creates a new test drive booking.
   * Generates a confirmation ID and stores the booking.
   *
   * @throws Error if the vehicleId doesn't correspond to an existing vehicle
   */
  create(data: CreateTestDriveRequest): TestDriveConfirmation {
    const vehicle = VehicleService.getById(data.vehicleId);

    if (!vehicle) {
      throw new Error(`Vehicle with ID "${data.vehicleId}" not found`);
    }

    const confirmationId = generateId("AE-TD");

    const confirmation: TestDriveConfirmation = {
      confirmationId,
      vehicleSummary: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      date: data.date,
      time: data.timeSlot,
      location: data.location,
    };

    testDrives.set(confirmationId, confirmation);

    return confirmation;
  },

  /**
   * Retrieves a test drive booking by confirmation ID.
   */
  getByConfirmationId(
    confirmationId: string
  ): TestDriveConfirmation | undefined {
    return testDrives.get(confirmationId);
  },
};
