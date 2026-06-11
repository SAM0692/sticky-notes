import '@testing-library/jest-dom';

let counter = 0;

beforeEach(() => {
    counter = 0;
});

Object.defineProperty(global, 'crypto', {
    value: {
        randomUUID: () => `test-id-${counter++}`
    }
});