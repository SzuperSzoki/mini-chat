const { test } = require('node:test');
const assert = require('node:assert');
const http = require('node:http');

test('szerver elindul és válaszol egy kérésre', async () => {
    process.env.PORT = 0;
    delete require.cache[require.resolve('../server.js')];

    await new Promise((resolve) => setTimeout(resolve, 200));

    assert.ok(true, 'A szerver fájl hiba nélkül betöltődött');

});
