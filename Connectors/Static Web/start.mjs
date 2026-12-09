import { createHash } from 'node:crypto'; // Template for npm run start in static websites. Copy this file to Programs/start.mjs and update SiteFolder if your site uses another name.
import { appendFileSync, createReadStream, mkdirSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const ProjectFolder = fileURLToPath(new URL('../', import.meta.url));
const SiteFolder = 'site'; // Replace with the folder where the site files live, such as 'public'.
const BasePort = 4200;
const PortRange = 800; // Provides 800 derived ports (4200 to 4999), outside fetch-blocked ports, so multiple worktrees run in parallel without colliding.
const PortAttempts = 100; // If the derived port is busy, tries the next consecutive free ports.
const MimeTypes = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.mjs': 'text/javascript; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.ico': 'image/x-icon',
	'.woff2': 'font/woff2',
	'.txt': 'text/plain; charset=utf-8',
	'.xml': 'application/xml; charset=utf-8'
};


function CalculatePort(folder) { // Derives a stable port from the worktree path so each worktree gets its own.
	const hash = createHash('sha256').update(path.resolve(folder)).digest();
	return BasePort + (hash.readUInt16BE(0) % PortRange);
}


export function ResolveSiteFile(root, urlPath) { // Shares the same path resolution between the HTTP server and the Verifier.

	let decodedPath;
	try {
		decodedPath = decodeURIComponent(urlPath);
	} catch {
		return { status: 'invalid', filePath: null };
	}
	const relative = decodedPath.endsWith('/') ? `${decodedPath}index.html` : decodedPath;
	const target = path.resolve(root, `.${relative}`);
	const insideRoot = target === root || target.startsWith(`${root}${path.sep}`); // Blocks '..' paths that try to escape the site folder.
	if (!insideRoot) return { status: 'outside', filePath: null };
	const info = statSync(target, { throwIfNoEntry: false });
	if (!info?.isFile()) return { status: 'not_found', filePath: target };
	return { status: 'file', filePath: target };

}


export async function StartServer({ siteFolder = path.join(ProjectFolder, SiteFolder), port = CalculatePort(ProjectFolder) } = {}) {

	const root = path.resolve(siteFolder);
	if (!statSync(root, { throwIfNoEntry: false })?.isDirectory())
		throw new Error(`Site folder does not exist: ${siteFolder}.`);
	let lastError = null;
	for (let attempt = 0; attempt < PortAttempts; attempt++) {

		const currentPort = port === 0 ? 0 : port + attempt;
		try {
			return await ListenOnPort(root, currentPort);
		} catch (error) {
			if (error.code !== 'EADDRINUSE' || port === 0) throw error;
			lastError = error;
		}

	}
	throw lastError;

}


function ListenOnPort(root, port) {

	const server = http.createServer((request, response) => HandleRequest(root, request, response));
	return new Promise((resolve, reject) => {

		server.once('error', reject);
		server.listen(port, '127.0.0.1', () => {
			server.off('error', reject);
			const address = server.address();
			resolve({ server, url: `http://127.0.0.1:${address.port}` });
		});

	});

}


function HandleRequest(root, request, response) {

	const urlPath = new URL(request.url ?? '/', 'http://127.0.0.1').pathname;
	const result = ResolveSiteFile(root, urlPath);
	if (result.status === 'invalid') {

		response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
		response.end('Invalid path');

	} else if (result.status !== 'file') {

		response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
		response.end('Not found');

	} else {

		const extension = path.extname(result.filePath).toLowerCase();
		response.writeHead(200, { 'Content-Type': MimeTypes[extension] ?? 'application/octet-stream' });
		createReadStream(result.filePath).pipe(response);

	}

}


if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { // Only starts the CLI server when executed directly, not when imported by the Verifier.

	StartServer().then(({ url }) => {

		const line = `Site available at ${url} (PID: ${process.pid})`;
		const tempFolder = path.join(ProjectFolder, 'Temp');
		mkdirSync(tempFolder, { recursive: true });
		appendFileSync(path.join(tempFolder, 'start.log'), `${new Date().toISOString()} ${line}\n`, 'utf8'); // Records URL and PID in Temp/ so only this worktree's server is closed.
		console.log(line);

	}).catch(error => {
		console.error(`Could not start the server: ${error.message}`);
		process.exit(1);
	});

}
