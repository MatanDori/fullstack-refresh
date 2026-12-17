import { config } from "./config/env.js";
import { app } from "./app.js";

app.listen(config.port, () => {
  console.log(`${config.appName} is running`);
  console.log(`Port: ${config.port}`);
  console.log(`Environment: ${config.environment}`);
});