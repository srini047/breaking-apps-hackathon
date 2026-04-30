import { test, expect } from "@playwright/test";
import { runSteps, configure } from "passmark";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

configure({
  ai: {
    gateway: "openrouter",
    models: {
      stepExecution: "google/gemini-2.5-flash",
      utility: "google/gemini-2.5-flash",
    },
  },
});

const BASE_URL = "http://localhost:3000/docs/next/test-components";

// ─── Page Structure ───────────────────────────────────────────────────────────

test("page loads with correct title and all major sections", async ({
  page,
}) => {
  test.setTimeout(120000);

  await runSteps({
    page,
    userFlow: "Verify the Component Test Suite page structure",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "Component Test Suite heading is visible",
      },
    ],
    assertions: [
      { assertion: 'The page title contains "Component Test Suite"' },
      {
        assertion:
          'There is exactly one H1 heading that says "Component Test Suite"',
      },
      { assertion: 'The page has an "Admonitions" section heading' },
      { assertion: 'The page has a "Code Blocks" section heading' },
      { assertion: 'The page has a "Tabs" section heading' },
      { assertion: 'The page has a "Tables" section heading' },
      { assertion: 'The page has a "YouTube Embed" section heading' },
      { assertion: 'The page has a "Lists" section heading' },
    ],
    test,
    expect,
  });
});

// ─── Admonitions ─────────────────────────────────────────────────────────────

test("all six admonition types render correctly", async ({ page }) => {
  test.setTimeout(120000);

  await runSteps({
    page,
    userFlow: "Verify all admonition types are visible on the docs page",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "Admonitions section is visible",
      },
    ],
    assertions: [
      {
        assertion:
          'There is a green tip admonition with the title "Tip Admonition"',
      },
      {
        assertion:
          'There is a note admonition with the title "Note Admonition"',
      },
      {
        assertion:
          'There is an info admonition with the title "Info Admonition"',
      },
      {
        assertion:
          'There is a warning admonition with the title "Warning Admonition"',
      },
      {
        assertion:
          'There is a caution admonition with the title "Caution Admonition"',
      },
      {
        assertion:
          'There is a danger admonition with the title "Danger Admonition"',
      },
    ],
    test,
    expect,
  });
});

// ─── Code Blocks ─────────────────────────────────────────────────────────────

test("code blocks render for shell, python, and yaml", async ({ page }) => {
  test.setTimeout(120000);

  await runSteps({
    page,
    userFlow: "Verify code blocks are present and showing correct content",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "Code Blocks section is visible",
      },
    ],
    assertions: [
      {
        assertion:
          'There is a shell code block containing "pip install haystack-ai"',
      },
      {
        assertion:
          'There is a Python code block containing "from haystack import Pipeline"',
      },
      { assertion: 'There is a YAML code block containing "init_parameters"' },
      { assertion: "There are at least 3 code blocks on the page" },
    ],
    test,
    expect,
  });
});

// ─── Tabs ─────────────────────────────────────────────────────────────────────

test("provider tabs switch content correctly", async ({ page }) => {
  test.setTimeout(240000);

  await runSteps({
    page,
    userFlow:
      "Switch between LLM provider tabs and verify the correct code is shown",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "OpenAI tab is visible",
      },
      {
        description:
          "Verify the OpenAI tab is active by default and shows OpenAIChatGenerator code",
      },
      {
        description: "Click the Anthropic tab",
        waitUntil: "AnthropicChatGenerator code is visible",
      },
      {
        description: "Click the Google tab",
        waitUntil: "GoogleAIGeminiChatGenerator code is visible",
      },
    ],
    assertions: [
      { assertion: "The Google tab is currently selected" },
      {
        assertion:
          'The visible code block contains "GoogleAIGeminiChatGenerator"',
      },
      { assertion: "There are three tabs: OpenAI, Anthropic, and Google" },
    ],
    test,
    expect,
  });
});

// ─── Tables ───────────────────────────────────────────────────────────────────

test("standard table and key-value table render correctly", async ({
  page,
}) => {
  test.setTimeout(60000);

  await runSteps({
    page,
    userFlow: "Verify tables render with correct content",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "Tables section is visible",
      },
    ],
    assertions: [
      {
        assertion:
          "There is a table with columns Component, Type, and Description",
      },
      { assertion: "The table has a row for InMemoryDocumentStore" },
      { assertion: "The table has a row for OpenAIChatGenerator" },
      { assertion: "The table has a row for InMemoryBM25Retriever" },
      {
        assertion:
          'There is a key-value table showing "Mandatory init variables" and "Optional init variables"',
      },
    ],
    test,
    expect,
  });
});

// ─── ClickableImage ───────────────────────────────────────────────────────────

test("ClickableImage zooms in and out on click", async ({ page }) => {
  test.setTimeout(240000);

  await runSteps({
    page,
    userFlow: "Test the ClickableImage zoom interaction on the docs page",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "ClickableImage section is visible",
      },
      {
        description:
          "Scroll down to the pipeline architecture image in the ClickableImage section",
      },
      {
        description: "Click the pipeline architecture image to zoom in",
        waitUntil: "zoomed image overlay is visible",
      },
    ],
    assertions: [
      {
        assertion:
          "A zoomed version of the pipeline architecture image is now visible as an overlay",
      },
    ],
    test,
    expect,
  });
});

// ─── YouTubeEmbed ────────────────────────────────────────────────────────────

test("YouTube embed iframe is present on the page", async ({ page }) => {
  test.setTimeout(60000);

  await runSteps({
    page,
    userFlow: "Verify the YouTube video embed renders on the docs page",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "page content is visible",
      },
    ],
    assertions: [
      { assertion: "There is a YouTube video embed (iframe) on the page" },
      {
        assertion: 'The YouTube iframe src contains the video ID "SxAwyeCkguc"',
      },
    ],
    test,
    expect,
  });
});

// ─── Inline Formatting ────────────────────────────────────────────────────────

test("inline formatting elements render correctly", async ({ page }) => {
  test.setTimeout(60000);

  await runSteps({
    page,
    userFlow:
      "Verify inline formatting renders in the Inline Formatting section",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "Inline Formatting section is visible",
      },
    ],
    assertions: [
      { assertion: "There is bold text on the page" },
      { assertion: "There is italic text on the page" },
      { assertion: "There is inline code on the page" },
      { assertion: "There is strikethrough text on the page" },
      { assertion: 'There is a link labeled "link to the Introduction page"' },
    ],
    test,
    expect,
  });
});

// ─── Lists ────────────────────────────────────────────────────────────────────

test("ordered, unordered, and nested lists render correctly", async ({
  page,
}) => {
  test.setTimeout(60000);

  await runSteps({
    page,
    userFlow: "Verify all list types render in the Lists section",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "Lists section is visible",
      },
    ],
    assertions: [
      {
        assertion:
          "There is a numbered (ordered) list with 4 items, starting with installing Haystack",
      },
      {
        assertion:
          "There is a bullet (unordered) list mentioning components, pipelines, and Document Stores",
      },
      {
        assertion:
          'There is a nested list with "Core concepts" as a top-level item containing Components, Pipelines, and Document Stores as sub-items',
      },
      {
        assertion:
          'There is a nested list with "Integrations" as a top-level item containing OpenAI, Anthropic, and Hugging Face',
      },
    ],
    test,
    expect,
  });
});

// ─── Light / Dark Mode ───────────────────────────────────────────────────────

test("light/dark mode toggle works and all components remain visible in dark mode", async ({
  page,
}) => {
  test.setTimeout(120000);

  await runSteps({
    page,
    userFlow:
      "Toggle between light and dark mode and verify the page renders correctly in both modes",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "page content is visible",
      },
      { description: "Verify the page is currently in light mode" },
      {
        description:
          "Click the dark/light mode toggle button in the navbar to switch to dark mode",
        waitUntil: "the page background becomes dark",
      },
    ],
    assertions: [
      { assertion: "The page is now in dark mode with a dark background" },
      {
        assertion:
          'The H1 heading "Component Test Suite" is still visible in dark mode',
      },
      { assertion: "The admonitions section is still visible in dark mode" },
      { assertion: "The code blocks are still readable in dark mode" },
      { assertion: "The navbar is visible in dark mode" },
    ],
    test,
    expect,
  });
});

// ─── Sidebar Navigation ───────────────────────────────────────────────────────

test("Component Test Suite page is linked in the sidebar", async ({ page }) => {
  test.setTimeout(60000);

  await runSteps({
    page,
    userFlow:
      "Verify the Component Test Suite page appears in the docs sidebar navigation",
    steps: [
      {
        description: `Navigate to ${BASE_URL}`,
        waitUntil: "sidebar is visible",
      },
    ],
    assertions: [
      {
        assertion:
          'The sidebar navigation contains a link to "Component Test Suite"',
      },
      {
        assertion:
          'The "Component Test Suite" sidebar link is highlighted as the active/current page',
      },
    ],
    test,
    expect,
  });
});
