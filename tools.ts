import { tool } from "ai";
import { simpleGit } from "simple-git";
import { z } from "zod";

const fileChange = z.object({
  rootDir: z.string().min(1).describe("The root directory of the project"),
});

type FileChange = z.infer<typeof fileChange>;

const excludeFiles = ["dist", "bun.lock", "node_modules", ".git"];

async function getFileChangesInDirectory({
  rootDir,
}: FileChange): Promise<any> {
  const git = simpleGit(rootDir);
  const summary = await git.diffSummary();
  const diffs: { file: string; diffs: string }[] = [];

  for (const file of summary.files) {
    if (excludeFiles.includes(file.file)) continue;
    const diff = await git.diff(["--", file.file]);
    diffs.push({ file: file.file, diffs: diff });
  }

  return diffs;
}

export const getFileChangesInDirectoryTool = tool({
  description: "Get the git diffs for all changed files in a directory",
  name: "get_file_changes_in_directory",
  inputSchema: fileChange,
  execute: getFileChangesInDirectory,
});
