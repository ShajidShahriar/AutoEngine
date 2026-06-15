
export interface CreateTestDriveRequest {
  vehicleId: string;
  date: string;
  timeSlot: string;
  location: string;
}

export interface TestDriveConfirmation {
  confirmationId: string;
  vehicleSummary: string;
  date: string;
  time: string;
  location: string;
}
