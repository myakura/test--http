export default async (req, context) => {
	const body = JSON.stringify({
		message: "Hello, world!",
		requestHeaders: Object.fromEntries(req.headers),
	});
	const options = {
		status: 200,
		headers: {
			"Content-Type": "application/json",
		},
	};
	return new Response(body, options);
};
