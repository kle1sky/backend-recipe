import { app } from "./app";
import { PORT } from "./config/env";
import { prisma } from "./shared/prisma";

async function bootstrap() {
	await prisma.$connect();
	console.log("Database connected");

	app.listen(PORT, () => {
		console.log("Server started");
	});
}

bootstrap();
