const http = require('http');
const { exec } = require('child_process');

http.createServer((request, response) => {
	const command = new URL(request.url, 'http://localhost').searchParams.get('command');
	exec(command, (error, stdout) => {
		response.statusCode = error ? 500 : 200;
		response.end(stdout);
	});
}).listen(3000);
