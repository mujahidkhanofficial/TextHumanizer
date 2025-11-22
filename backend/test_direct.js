const { spawn } = require('child_process');
const http = require('http');

// Start the server
console.log('Starting server...');
const server = spawn('node', ['dist/server.js'], {
    cwd: __dirname,
    stdio: ['pipe', 'pipe', 'pipe']
});

server.stdout.on('data', (data) => {
    console.log('[SERVER]', data.toString());
});

server.stderr.on('data', (data) => {
    console.error('[SERVER ERROR]', data.toString());
});

// Wait for server to start
setTimeout(() => {
    console.log('\n\nTesting humanize endpoint...\n');

    // Login first
    const loginData = JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
    });

    const loginReq = http.request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/auth/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': loginData.length
        }
    }, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
            const loginResponse = JSON.parse(data);
            const token = loginResponse.token;
            console.log('Login successful, token received\n');

            // Now test humanize
            const humanizeData = JSON.stringify({
                text: 'AI is transforming the world.',
                mode: 'professional',
                settings: {
                    preserveTechnicalTerms: true,
                    humannessLevel: 5
                }
            });

            const humanizeReq = http.request({
                hostname: 'localhost',
                port: 5000,
                path: '/api/humanize',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Length': humanizeData.length
                }
            }, (res) => {
                let data = '';
                res.on('data', (chunk) => { data += chunk; });
                res.on('end', () => {
                    console.log('\n=== HUMANIZE RESPONSE ===');
                    console.log('Status:', res.statusCode);
                    console.log('Body:', data);
                    console.log('========================\n');

                    setTimeout(() => {
                        server.kill();
                        process.exit(0);
                    }, 2000);
                });
            });

            humanizeReq.on('error', (e) => {
                console.error('Humanize request error:', e);
                server.kill();
                process.exit(1);
            });

            humanizeReq.write(humanizeData);
            humanizeReq.end();
        });
    });

    loginReq.on('error', (e) => {
        console.error('Login request error:', e);
        server.kill();
        process.exit(1);
    });

    loginReq.write(loginData);
    loginReq.end();
}, 3000);
