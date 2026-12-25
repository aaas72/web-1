/** Everything about this site that is the same on each page. */
export const site = {
  name: "forkready",
  toolName: "forkready",
  tool: "https://github.com/forkready/forkready",
  source: "https://github.com/forkready/web",
  /** After this many days a page says that its results are old. */
  oldAfterDays: 8,
  limits: "They look only at public code, which may differ from what a team runs.",
  menu: [
    ["index.html", "Board"],
    ["upgrade.html", "The upgrade"],
  ] as [path: string, text: string][],
};
