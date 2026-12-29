const http = require('http');
const { execFile } = require('child_process');

// Fixed mapping of permitted command names to executables; no shell is involved.
const ALLOWED_COMMANDS = Object.freeze({
	uptime: 'uptime',
});

http.createServer((request, response) => {
	const command = request.headers['x-auto-command'];

	if (typeof command !== 'string' || !Object.prototype.hasOwnProperty.call(ALLOWED_COMMANDS, command)) {
		response.statusCode = 400;
		response.end('Bad Request');
		return;
	}

	execFile(ALLOWED_COMMANDS[command], [], (error, stdout) => {
		response.statusCode = error ? 500 : 200;
		response.end(stdout);
	});
}).listen(3002);
