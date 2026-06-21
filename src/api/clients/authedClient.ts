import { APIRequestContext } from '@playwright/test';
import { BookingClient } from './bookingClient';
import { BookingData } from '../../utils/dataGenerator';

export class AuthedClient extends BookingClient {
  private token: string;

  constructor(request: APIRequestContext, token: string) {
    super(request);
    this.token = token;
  }

  // Helper config option to automatically bake the requested token into cookie headers
  private getOptions(payload?: any) {
    return {
      headers: {
        'Cookie': `token=${this.token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      ...(payload && { data: payload })
    };
  }

  async updateBooking(id: number, payload: BookingData) {
    return await this.request.put(`/booking/${id}`, this.getOptions(payload));
  }

  async deleteBooking(id: number) {
    return await this.request.delete(`/booking/${id}`, this.getOptions());
  }
}