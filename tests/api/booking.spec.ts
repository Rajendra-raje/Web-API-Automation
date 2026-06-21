import { test, expect } from './apiFixtures';
import { DataGenerator } from '../../src/utils/dataGenerator';

test.describe('Restful-Booker API Management Engine', () => {
    let bookingId1: number;
    let bookingId2: number;
    const bookingPayload1 = DataGenerator.generateBooking();
    const bookingPayload2 = DataGenerator.generateBooking();

    test('Should gracefully perform CRUD sequence across Clients', async ({ bookingClient, authedClient }) => {
        // 1. Create multiple bookings & Validate Creation Response Schema + Payload Data
        const res1 = await bookingClient.createBooking(bookingPayload1);
        expect(res1.status()).toBe(200);
        const body1 = await res1.json();

        expect(body1).toHaveProperty('bookingid');
        expect(typeof body1.bookingid).toBe('number');
        expect(body1.booking).toMatchObject({
            firstname: bookingPayload1.firstname,
            lastname: bookingPayload1.lastname,
            totalprice: bookingPayload1.totalprice,
            depositpaid: bookingPayload1.depositpaid,
            bookingdates: {
                checkin: bookingPayload1.bookingdates.checkin,
                checkout: bookingPayload1.bookingdates.checkout
            },
            additionalneeds: bookingPayload1.additionalneeds
        });
        bookingId1 = body1.bookingid;

        const res2 = await bookingClient.createBooking(bookingPayload2);
        expect(res2.status()).toBe(200);
        const body2 = await res2.json();
        expect(body2.bookingid).not.toBeNull();
        bookingId2 = body2.bookingid;

        // 2. Retrieve and deeply validate details match the created record
        const getRes = await bookingClient.getBooking(bookingId1);
        expect(getRes.status()).toBe(200);
        const getBody = await getRes.json();

        expect(getBody).toEqual({
            firstname: bookingPayload1.firstname,
            lastname: bookingPayload1.lastname,
            totalprice: bookingPayload1.totalprice,
            depositpaid: bookingPayload1.depositpaid,
            bookingdates: {
                checkin: bookingPayload1.bookingdates.checkin,
                checkout: bookingPayload1.bookingdates.checkout
            },
            additionalneeds: bookingPayload1.additionalneeds
        });

        // 3. Update one booking and deeply verify changes took place
        const updatePayload = DataGenerator.generateBooking();
        const putRes = await authedClient.updateBooking(bookingId1, updatePayload);
        expect(putRes.status()).toBe(200);
        const putBody = await putRes.json();

        expect(putBody).toEqual({
            firstname: updatePayload.firstname,
            lastname: updatePayload.lastname,
            totalprice: updatePayload.totalprice,
            depositpaid: updatePayload.depositpaid,
            bookingdates: {
                checkin: updatePayload.bookingdates.checkin,
                checkout: updatePayload.bookingdates.checkout
            },
            additionalneeds: updatePayload.additionalneeds
        });

        // 4. Delete another booking and validate deletion response format
        const delRes = await authedClient.deleteBooking(bookingId2);
        expect(delRes.status()).toBe(201);
        expect(await delRes.text()).toBe('Created'); // Restful-Booker confirms deletes with raw text "Created"

        // 5. Final validation: Querying the deleted record must produce a 404 response
        const getDeletedRes = await bookingClient.getBooking(bookingId2);
        expect(getDeletedRes.status()).toBe(404);
        expect(await getDeletedRes.text()).toBe('Not Found');
    });

    // --- NEGATIVE TESTS ---

    test('Negative 1 - Should reject updates without an authentic token configuration', async ({ bookingClient }) => {
        const maliciousPayload = DataGenerator.generateBooking();
        const response = await bookingClient['request'].put(`/booking/${bookingId1}`, {
            data: maliciousPayload
        });

        expect(response.status()).toBe(403);
        expect(await response.text()).toBe('Forbidden'); // Confirms the exact security authorization text token
    });

    test('Negative 2 - Should gracefully fail when querying non-existent booking ID references', async ({ bookingClient }) => {
        const response = await bookingClient.getBooking(99999999);

        expect(response.status()).toBe(404);
        expect(await response.text()).toBe('Not Found'); // Validates standard server string body for missing keys
    });

    test('Negative 3 - Should reject requests containing corrupted or incomplete schema data', async ({ bookingClient }) => {
        const invalidPayload = { firstname: 'OnlyAName' };
        const response = await bookingClient['request'].post('/booking', {
            data: invalidPayload
        });

        expect(response.status()).toBeGreaterThanOrEqual(400);
        // Restful-Booker yields a plain string 'Internal Server Error' on partial data bodies instead of a 400 JSON
        expect(await response.text()).toBe('Internal Server Error');
    });
});