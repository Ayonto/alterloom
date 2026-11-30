import { statSync } from "node:fs";
import path from "node:path";

function checkProject({ inputPath, data }) {
  const fail = (message) => {
    throw new Error(`${inputPath}: ${message}`);
  };
  for (const key of [
    "title",
    "description",
    "category",
    "icon",
    "github",
    "download",
  ]) {
    if (typeof data[key] !== "string" || !data[key].trim())
      fail(`Missing ${key}`);
  }
  for (const key of ["download", "github"]) {
    if (!URL.canParse(data[key]) || new URL(data[key]).protocol !== "https:") {
      fail(`Use a full HTTPS URL for ${key}`);
    }
  }
  if (data.screenshots != null && !Array.isArray(data.screenshots))
    fail("screenshots must be a list");
  const files = [data.icon];
  for (const shot of data.screenshots ?? []) {
    if (!shot?.file || !shot.caption)
      fail("Each screenshot needs a file and caption");
    files.push(shot.file);
  }
  for (const file of files) {
    if (
      typeof file !== "string" ||
      !/\.(png|jpe?g|webp|avif|svg|gif)$/.test(file) ||
      file.split("/").includes("..") ||
      /[\\#?]/.test(file) ||
      path.isAbsolute(file) ||
      !statSync(path.join(path.dirname(inputPath), file), {
        throwIfNoEntry: false,
      })?.isFile()
    ) {
      fail(`Check the local image path "${file}"`);
    }
  }
}

export default function (config) {
  config.addPassthroughCopy("src/assets");
  config.addPassthroughCopy(
    "src/projects/**/*.{png,jpg,jpeg,webp,avif,svg,gif}",
  );
  config.addCollection("apps", (api) => {
    const projects = api.getFilteredByGlob("src/projects/*/index.md");
    projects.forEach(checkProject);
    return projects.sort(
      (a, b) =>
        (a.data.order ?? 999) - (b.data.order ?? 999) ||
        a.data.title.localeCompare(b.data.title),
    );
  });
  return {
    dir: { input: "src", output: "dist" },
    markdownTemplateEngine: false,
  };
}
