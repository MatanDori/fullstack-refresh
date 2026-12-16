import { server } from "./server.js";
import { config } from "./config/env.js";

server.listen(config.port, () => {
  console.log(`${config.appName} is running`);
  console.log(`Port: ${config.port}`);
  console.log(`Environment: ${config.environment}`);
});