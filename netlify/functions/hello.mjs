export default async (req, context) => {
	const options = {
		status: 200,
		headers: {
			"Content-Type": "application/json",
		},
	};
	const body = JSON.stringify({
		message: "Hello, world!",
		requestHeaders: Object.fromEntries(req.headers),
		responseHeaders: Object.fromEntries(Object.entries(options.headers)),
	});
	return new Response(body, options);
};
