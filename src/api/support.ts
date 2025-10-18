// Mock API for support - replace with real backend calls later
export interface SupportTicket {
  name: string;
  email: string;
  subject: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
}

export interface SupportResponse {
  success: boolean;
  ticketId: string;
  message: string;
}

export const submitSupportTicket = async (ticket: SupportTicket): Promise<SupportResponse> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    ticketId: `TICK-${Date.now()}`,
    message: 'Your support ticket has been submitted successfully. We will get back to you soon.',
  };
};
