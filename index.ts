import { stepCountIs, streamText } from "ai";
import { google } from "@ai-sdk/google";
import { SYSTEM_PROMPT } from "./prompt";
import { getFileChangesInDirectoryTool } from "./tools";

const codeReviewAgent = async (prompt: string) => {
  try {
    const result = streamText({
      model: google("gemini-2.5-flash"),
      prompt,
      system: SYSTEM_PROMPT,
      tools: {
        getFileChangesInDirectoryTool: getFileChangesInDirectoryTool,
      },
      stopWhen: stepCountIs(10),
    });

    for await (const chunk of result.textStream) {
      process.stdout.write(chunk);
    }
  } catch (err) {
    console.error(err);
  }
};

await codeReviewAgent(
  "Review the code changes in '../my-agent' directory, make your reviews and suggestions file by file"
);
