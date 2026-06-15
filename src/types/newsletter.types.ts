
export interface NewsletterSubscribeRequest {
  email: string;
}

export interface NewsletterSubscribeResponse {
  subscribed: boolean;
  message: string;
}
