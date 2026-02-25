import { bench, describe } from "vitest";
import data from "../src/app/api/data.json";

describe("dinosaur data lookup", () => {
  bench("find a dinosaur by name", () => {
    data.find(
      (item) => item.name.toLowerCase() === "tyrannosaurus rex"
    );
  });

  bench("filter dinosaurs by name prefix", () => {
    data.filter((item) =>
      item.name.toLowerCase().startsWith("a")
    );
  });

  bench("sort dinosaurs by name", () => {
    [...data].sort((a, b) => a.name.localeCompare(b.name));
  });

  bench("map dinosaur names", () => {
    data.map((item) => item.name);
  });
});
