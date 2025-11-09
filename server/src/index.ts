import Fastify from "fastify";
import apiRoutes from "./routes/api";

const app = Fastify({ logger: true });

app.register(apiRoutes, { prefix: "/api" });

const PORT = 3000;
app.listen({ port: PORT }, (err, address) => {
    if (err) throw err;
    console.log(`🚀 Server running at ${address}`);
});
