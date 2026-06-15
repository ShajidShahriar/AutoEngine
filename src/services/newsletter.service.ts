import type {
  NewsletterSubscribeResponse,
} from "@/types/newsletter.types";


const subscribers: Set<string> = new Set();


export const NewsletterService = {
  /**
   * Subscribes an email to the newsletter.
   * Prevents duplicate subscriptions.
   */
  subscribe(email: string): NewsletterSubscribeResponse {
    const normalizedEmail = email.toLowerCase().trim();

    if (subscribers.has(normalizedEmail)) {
      return {
        subscribed: false,
        message: "This email is already subscribed to our newsletter.",
      };
    }

    subscribers.add(normalizedEmail);

    return {
      subscribed: true,
      message: "Successfully subscribed! You'll receive our latest updates.",
    };
  },

  /**
   * Checks if an email is already subscribed.
   */
  isSubscribed(email: string): boolean {
    return subscribers.has(email.toLowerCase().trim());
  },

  /**
   * Returns the total number of subscribers.
   */
  getSubscriberCount(): number {
    return subscribers.size;
  },
};
