import { s } from "@auaust/primitive-kit";
import bodyparser from "body-parser";
import express from "express";

import { resolveAdapter } from "../helpers.js";
import { renderVisit } from "./pont.js";

const { name, port, testAppDistDirectory } = resolveAdapter(
  process.env.PACKAGE
);

const app = express();

app.use(express.static(testAppDistDirectory, { index: false }));
app.use(bodyparser.urlencoded({ extended: true }));
app.use(bodyparser.json({ extended: true }));

app.get("/", (req, res) =>
  renderVisit(req, res, {
    page: "Home",
    title: s(name).capitalize().append(" test app").toString(),
    propsGroups: {
      page: {},
    },
  })
);

app.get("/about", (req, res) =>
  renderVisit(req, res, {
    page: "About",
    title: "About us!",
    propsGroups: {
      page: {},
    },
  })
);

app.listen(port, () => console.log(`Server is running on port ${port}`));
