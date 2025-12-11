import { PactV3, MatchersV3,} from '@pact-foundation/pact';
import {describe, it, beforeAll, afterAll, expect} from '@jest/globals';
import path from 'path';
import { eachLike, like } from '@pact-foundation/pact/src/v3/matchers';
import axios, { AxiosPromise } from 'axios';

// Create a 'pact' between the two applications in the integration we are testing
const provider = new PactV3({
  dir: path.resolve(process.cwd(), 'pacts'),
  consumer: 'MyConsumer',
  provider: 'MyProvider',
});

const getItems = (baseUrl: string): AxiosPromise => {
  return axios.request({
    baseURL: baseUrl,
    headers: { Accept: 'application/json' },
    method: 'GET',
    url: '/items',
  });
};

const itemExample = { id: 123456, name: 'Burger' };
const EXPECTED_BODY = MatchersV3.eachLike(itemExample);

describe('GET /items', () => {

  it('returns an HTTP 200 and a list of items', () => {
    // Arrange: Setup our expected interactions
    //
    // We use Pact to mock out the backend API
     provider
      .given('I have a list of items')
      .uponReceiving('a request for all items with the builder pattern')
      .withRequest({
        method: 'GET',
        path: '/items',
        headers: { Accept: 'application/json' },
      })
      .willRespondWith({
        status: 200,
        headers: { 'Content-Type': 'application/json' },
        body: EXPECTED_BODY,
      });

    return provider.executeTest(async (mockServer) => {
      // Act: test our API client behaves correctly
      //
      // Note we configure the DogService API client dynamically to
      // point to the mock service Pact created for us, instead of
      // the real one
      const response = await getItems(mockServer.url);

      // Assert: check the result
      expect(response.data[0]).toEqual(itemExample);
      })
    });
  });