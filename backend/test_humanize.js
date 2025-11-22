const http = require('http');

// First login
const loginData = JSON.stringify({
    email: 'test@example.com',
    password: 'password123'
});

const loginOptions = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': loginData.length
    }
};

console.log('Logging in...');
const loginReq = http.request(loginOptions, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        console.log('Login response:', data);
        const loginResponse = JSON.parse(data);
        const token = loginResponse.token;

        // Now humanize
        const humanizeData = JSON.stringify({
            text: 'Artificial intelligence is changing the world.',
            mode: 'professional',
            settings: {
                preserveTechnicalTerms: true,
                humannessLevel: 5
            }
        });

        const humanizeOptions = {
            hostname: 'localhost',
            port: 5000,
            path: '/api/humanize',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'Content-Length': humanizeData.length
            }
        };

        console.log('Calling humanize...');
        const humanizeReq = http.request(humanizeOptions, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                console.log('Humanize response status:', res.statusCode);
                console.log('Humanize response:', data);
            });
        });

        humanizeReq.on('error', (e) => {
            console.error('Humanize error:', e);
        });

        humanizeReq.write(humanizeData);
        humanizeReq.end();
    });
});

loginReq.on('error', (e) => {
    console.error('Login error:', e);
});

loginReq.write(loginData);
loginReq.end();
