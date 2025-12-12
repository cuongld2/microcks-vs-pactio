import { Verifier, VerifierOptions } from '@pact-foundation/pact';
import path from 'path';
import {createItem, getItems, getItemById, updateItem, deleteItem} from './../ts-node-express/src/controllers/itemController';
import {Item, items} from './../ts-node-express/src/models/item';
import {describe, it, beforeAll, afterAll, expect} from '@jest/globals';
import express from 'express';
import itemRoutes from '../ts-node-express/src/routes/itemRoutes';
import { errorHandler } from '../ts-node-express/src/middlewares/errorHandler';

// Setup provider server to verify
const app = express();

app.use(express.json());

// Routes
app.use('/api/items', itemRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

const server = app.listen(3000, () => {
    console.log(`Server running on port ${3000}`);
});

describe("Pact Verification", () => {
    it("validates the expectations of ProductService", () => {
        const item: Item = { id: 1, name: 'Burger' };

        const opts: VerifierOptions = {
            provider: "ProductService",
            providerVersion: "1.0.0",
            pactUrls: [
                path.resolve(__dirname, '../consumer-service/pacts/MyConsumer-MyProvider.json')
            ],
            providerBaseUrl: "http://localhost:3000/api",
            publishVerificationResult: true,
            stateHandlers:{
                "Update an existing item": () => {
                    return Promise.resolve(items.push(item));
                },
                "Delete an existing item": () => {
                    return Promise.resolve(items.push(item));
                },
                "Get a specific item based on its id": () => {
                    return Promise.resolve(items.push(item));
                },
                "I have a list of items": () => {
                    return Promise.resolve(items.push(item));
                }
            }
        };

        return new Verifier(opts).verifyProvider().then(output => {
            console.log(output);
        }).finally(() => {
            server.close();
        });
    })
});