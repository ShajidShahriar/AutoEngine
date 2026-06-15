//  Generic API Response Envelope 

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  errors?: Record<string, string[]>;
}

//Helper to create typed responses 

export function successResponse<T>(data: T): ApiResponse<T> {
  return { success: true, data };
}

export function errorResponse(
  error: string,
  errors?: Record<string, string[]>
): ApiResponse<never> {
  return { success: false, error, errors };
}
