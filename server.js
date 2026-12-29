const http = require('http');
const { execFile } = require('child_process');

// Fixed allowlist: request values select a predefined executable with constant
// arguments; request data is never interpreted by a shell.
const ALLOWED_COMMANDS = new Map([
	['uptime', { file: 'uptime', args: [] }],
]);

http.createServer((request, response) => {
	const command = new URL(request.url, 'http://localhost').searchParams.get('command');
	const allowed = typeof command === 'string' && ALLOWED_COMMANDS.get(command);
	if (!allowed) {
		response.statusCode = 400;
		response.end('Bad Request');
		return;
	}
	execFile(allowed.file, allowed.args, (error, stdout) => {
		response.statusCode = error ? 500 : 200;
		response.end(stdout);
	});
}).listen(3000);
