import { test as base, APIRequestContext } from '@playwright/test';
import { BookingClient } from '../../src/api/clients/bookingClient';
import { AuthedClient } from '../../src/api/clients/authedClient';

type ApiWorkerFixtures = {
  apiToken: string;
};

type ApiTestFixtures = {
  bookingClient: BookingClient;
  authedClient: AuthedClient;
};

export const test = base.extend<ApiTestFixtures, ApiWorkerFixtures>({
  // Worker-scoped fixture generates auth token exactly once per worker process
  apiToken: [async ({ playwright }, use) => {
    const requestContext = await playwright.request.newContext({
      baseURL: 'https://restful-booker.herokuapp.com'
    });

    const response = await requestContext.post('/auth', {
      data: { username: 'admin', password: 'password123' }
    });
    
    const body = await response.json();
    await requestContext.dispose();
    await use(body.token);
  }, { scope: 'worker' }],

  bookingClient: async ({ request }, use) => {
    await use(new BookingClient(request));
  },

  authedClient: async ({ request, apiToken }, use) => {
    await use(new AuthedClient(request, apiToken));
  },
});

export { expect } from '@playwright/test';