import * as supportApi from '../api/support';

export const submitSupport = async (ticket: supportApi.SupportTicket): Promise<supportApi.SupportResponse> => {
  return await supportApi.submitSupportTicket(ticket);
};
