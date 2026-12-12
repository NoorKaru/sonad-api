import { buildServices } from '../lib/config/service-locator';
import createServer from '../lib/primary-adapters/http/server';
import request from 'supertest';
import { Express } from 'express';

// keeps a local .env file out of the test run
jest.mock('dotenv');

let server: Express;

beforeEach(async () => {
	const services = await buildServices();

	server = createServer(services);
});

describe('GET /v2/:searchTerm', () => {
	it('returns the word forms of the search term', async () => {
		const response = await request(server).get('/v2/tubli').send();

		const expectedWordForms = [
			{ code: 'SgN', value: 'tubli' },
			{ code: 'SgG', value: 'tubli' },
			{ code: 'SgP', value: 'tublit' },
			{ code: 'PlN', value: 'tublid' },
			{ code: 'PlG', value: 'tublide' },
			{ code: 'PlP', value: 'tublisid' },
		];

		expect(response.status).toBe(200);
		expect(response.body.searchResult[0].wordForms).toEqual(
			expect.arrayContaining(expectedWordForms.map((wordForm) => expect.objectContaining(wordForm)))
		);
	});
});
