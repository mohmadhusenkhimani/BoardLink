
import test from 'node:test'
import assert from 'node:assert/strict'

import validateEnv from '../utils/validateEnv.js'

test('valid environment variables should pass', () => {
    process.env.PORT = '5000'
    process.env.CLIENT_URL = 'http://localhost:5173'
    process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/boardlink'

    assert.doesNotThrow(() => validateEnv())
})

test('missing environment variables should throw an error', () => {
    const originalPort = process.env.PORT

    delete process.env.PORT

    assert.throws(
        () => validateEnv(),
        /Missing environment variables: PORT/
    )

    if (originalPort !== undefined) {
        process.env.PORT = originalPort
    }
})
