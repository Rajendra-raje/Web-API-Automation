import { APIRequestContext } from '@playwright/test';
import { BookingData } from '../../utils/dataGenerator';

export class BookingClient {
  protected request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async createBooking(payload: BookingData) {
    return await this.request.post('/booking', { data: payload });
  }

  async getBooking(id: number) {
    return await this.request.get(`/booking/${id}`);
  }
}