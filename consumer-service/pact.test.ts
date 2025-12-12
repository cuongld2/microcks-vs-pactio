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

const getItemById = (baseUrl: string, id: string): AxiosPromise => {
  return axios.request({
    baseURL: baseUrl,
    headers: { Accept: 'application/json' },
    method: 'GET',
    url: '/items' + '/' + id,
  });
};


const createItem = (baseUrl: string, body: {name: string}): AxiosPromise => {
  return axios.request({
    baseURL: baseUrl,
    headers: { Accept: 'application/json' },
    method: 'POST',
    url: '/items',
    data: body,
  });
};

const updateItem = (baseUrl: string, body: {name: string}, id: string | Record<string, string>): AxiosPromise => {
  return axios.request({
    baseURL: baseUrl,
    headers: { Accept: 'application/json' },
    method: 'PUT',
    url: '/items' + '/' + id,
    data: body,
  });
};

const deleteItem = (baseUrl: string, id: string | Record<string, string>): AxiosPromise => {
  return axios.request({
    baseURL: baseUrl,
    headers: { Accept: 'application/json' },
    method: 'DELETE',
    url: '/items' + '/' + id,
  });
};



describe('Items APIs', () => {

  it('Get list of items', () => {
    const itemExample = { id: 123456, name: 'Burger' };
    const EXPECTED_BODY = MatchersV3.eachLike(itemExample);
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

    it('Get a specific item based on its id', () => {
    // Arrange: Setup our expected interactions
    //
    // We use Pact to mock out the backend API
    const itemExample = { id: 123456, name: 'Burger' };
    const EXPECTED_BODY = MatchersV3.like(itemExample);
     provider
      .given('Get a specific item based on its id')
      .uponReceiving('a request for all items with the builder pattern')
      .withRequest({
        method: 'GET',
        path: '/items/1',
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
      const response = await getItemById(mockServer.url, '1');

      // Assert: check the result
      expect(response.data).toEqual(itemExample);
      })
    });

    it('POST to create a new item', () => {
    // Arrange: Setup our expected interactions
    //
    // We use Pact to mock out the backend API
    const itemExample = { id: 123456, name: 'Burger' };
    const requestItem = { name: 'Burger' };
    const EXPECTED_BODY_REQUEST = MatchersV3.like(requestItem);
    const EXPECTED_BODY = MatchersV3.like(itemExample);
     provider
      .given('Create a new item')
      .uponReceiving('a request for all items with the builder pattern')
      .withRequest({
        method: 'POST',
        path: '/items',
        headers: { Accept: 'application/json' },
        body: EXPECTED_BODY_REQUEST,
      })
      .willRespondWith({
        status: 201,
        headers: { 'Content-Type': 'application/json' },
        body: EXPECTED_BODY,
      });

    return provider.executeTest(async (mockServer) => {
      // Act: test our API client behaves correctly
      //
      // Note we configure the DogService API client dynamically to
      // point to the mock service Pact created for us, instead of
      // the real one
      const response = await createItem(mockServer.url, requestItem);

      // Assert: check the result
      expect(response.data).toEqual(itemExample);
      })
    });

    it('PUT to update an existing item', () => {
    // Arrange: Setup our expected interactions
    //
    // We use Pact to mock out the backend API
    const itemExample = { id: 123456, name: 'Burger' };
    const requestItem = { name: 'Burger' };
    const itemId = MatchersV3.like('1');
    const EXPECTED_BODY_REQUEST = MatchersV3.like(requestItem);
    const EXPECTED_BODY = MatchersV3.like(itemExample);
     provider
      .given('Update an existing item')
      .uponReceiving('a request for all items with the builder pattern')
      .withRequest({
        method: 'PUT',
        path: '/items/' + '1',
        headers: { Accept: 'application/json' },
        body: EXPECTED_BODY_REQUEST,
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
      const response = await updateItem(mockServer.url, requestItem, itemId.value);
      console.log(response);

      // Assert: check the result
      expect(response.data).toEqual(itemExample);
      })
    });

    it('DELETE to remove an existing item', () => {
    // Arrange: Setup our expected interactions
    //
    // We use Pact to mock out the backend API
    const itemExample = { id: 123456, name: 'Burger' };
    const itemId = MatchersV3.like('1');
    const EXPECTED_BODY = MatchersV3.like(itemExample);
     provider
      .given('Delete an existing item')
      .uponReceiving('a request for all items with the builder pattern')
      .withRequest({
        method: 'DELETE',
        path: '/items/' + '1',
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
      const response = await deleteItem(mockServer.url, itemId.value);
      console.log(response);

      // Assert: check the result
      expect(response.data).toEqual(itemExample);
      })
    });
  });