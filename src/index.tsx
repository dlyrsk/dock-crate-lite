import { render } from "@gtkx/react";
import pkg from "../package.json" with { type: "json" };
import { App } from "./app/app.js";

render(<App />, pkg.gtkx.appId);
