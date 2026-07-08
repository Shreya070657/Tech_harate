/**
 * Forum E2E verification — run: node scripts/forum-e2e-verify.mjs
 */
import { chromium } from "playwright";
import { createClient } from "@supabase/supabase-js";
import { readFileSync, mkdirSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const REPORT_DIR = join(ROOT, "scripts", "e2e-report");

const envText = readFileSync(join(ROOT, ".env"), "utf8");
const env = Object.fromEntries(
  envText
    .split("\n")
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const i = line.indexOf("=");
      return [line.slice(0, i), line.slice(i + 1)];
    })
);

const SUPABASE_URL = env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY;
const BASE_URL = process.env.E2E_BASE_URL || "http://localhost:5173";

const RUN_ID = Date.now();
const TEST = {
  title: `QA test topic - delete me ${RUN_ID}`,
  category: "General",
  comment: "QA test opening comment - delete me",
  reply: "QA test reply - delete me",
  identity: {
    name: "QA Tester",
    email: `qa-test-${RUN_ID}@example.com`,
    place: "Bengaluru",
    designation: "QA Engineer",
  },
};

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const results = [];

function log(section, status, evidence) {
  results.push({ section, status, evidence });
  const icon = status === "PASS" ? "✓" : "✗";
  console.log(`\n[${icon}] ${section}: ${status}`);
  console.log(evidence);
}

async function querySupabase(label, fn) {
  const data = await fn();
  return `${label}:\n${JSON.stringify(data, null, 2)}`;
}

async function cleanup() {
  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, email")
    .ilike("email", "qa-test-%@example.com");

  const profileIds = (profiles ?? []).map((p) => p.id);

  const { data: topics } = await supabase
    .from("topics")
    .select("id")
    .like("title", "QA test topic - delete me%");

  const topicIds = (topics ?? []).map((t) => t.id);

  let deleteEvidence = { postsDeleted: 0, topicsDeleted: 0, profilesDeleted: 0, errors: null };

  if (topicIds.length) {
    const { data: deletedPosts, error: postsDeleteError } = await supabase
      .from("posts")
      .delete()
      .in("topic_id", topicIds)
      .select("id");
    const { data: deletedTopics, error: topicsDeleteError } = await supabase
      .from("topics")
      .delete()
      .in("id", topicIds)
      .select("id");

    deleteEvidence.postsDeleted = deletedPosts?.length ?? 0;
    deleteEvidence.topicsDeleted = deletedTopics?.length ?? 0;
    deleteEvidence.errors = {
      posts: postsDeleteError?.message ?? null,
      topics: topicsDeleteError?.message ?? null,
    };
  }

  if (profileIds.length) {
    const { data: deletedProfiles, error: profilesDeleteError } = await supabase
      .from("profiles")
      .delete()
      .in("id", profileIds)
      .select("id");
    deleteEvidence.profilesDeleted = deletedProfiles?.length ?? 0;
    deleteEvidence.errors = {
      ...(deleteEvidence.errors ?? {}),
      profiles: profilesDeleteError?.message ?? null,
    };
  }

  return { deletedTopics: topicIds, deletedProfiles: profileIds, deleteEvidence };
}

async function waitForTopicByTitle(title, attempts = 15) {
  for (let i = 0; i < attempts; i++) {
    const { data } = await supabase.from("topics").select("*").eq("title", title).maybeSingle();
    if (data) return data;
    await new Promise((r) => setTimeout(r, 500));
  }
  return null;
}

async function main() {
  mkdirSync(REPORT_DIR, { recursive: true });

  // Pre-cleanup any leftover test data
  await cleanup();

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  const supabaseRequests = [];
  page.on("request", (req) => {
    const url = req.url();
    if (url.includes("supabase.co/rest/v1/")) {
      supabaseRequests.push({ method: req.method(), url });
    }
  });

  let topicsBefore = [];
  try {
    const { data } = await supabase.from("topics").select("id, title, created_at").order("created_at", { ascending: false }).limit(10);
    topicsBefore = data ?? [];
  } catch (e) {
    topicsBefore = { error: e.message };
  }

  // ── 1. LANDING ──
  await page.goto(BASE_URL, { waitUntil: "networkidle" });

  const videoSection = page.locator("text=ಹರಟೆ ಭಾಗವಹಿಸಿದವರ ಮಾತು").first();
  await videoSection.scrollIntoViewIfNeeded();
  await page.screenshot({ path: join(REPORT_DIR, "01-video-section.png") });

  const forumHeading = page.locator("text=Community forum");
  await forumHeading.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const forumVisible = await forumHeading.isVisible();
  const forumBox = await page.locator("text=Community forum").locator("..").locator("..").boundingBox();
  const videoBox = await videoSection.boundingBox();
  const forumBelowVideo = forumBox && videoBox ? forumBox.y > videoBox.y : false;

  await page.waitForSelector("text=Loading discussions", { state: "detached", timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1500);

  const topicsFetchCalls = supabaseRequests.filter((r) => r.url.includes("/rest/v1/topics"));
  const listItems = await page.locator(".fsec-row").count();
  const firstCardText = listItems > 0 ? await page.locator(".fsec-row").first().innerText() : "(empty)";

  const { data: topicsFromDb } = await supabase
    .from("topics")
    .select("id, title, created_at")
    .order("created_at", { ascending: false })
    .limit(6);

  const dbTitles = (topicsFromDb ?? []).map((t) => t.title);
  const pageTitles = [];
  for (let i = 0; i < Math.min(listItems, 6); i++) {
    pageTitles.push(await page.locator(".fsec-row").nth(i).locator("p").first().innerText());
  }

  await page.screenshot({ path: join(REPORT_DIR, "01-forum-section.png") });

  const landingPass =
    forumVisible &&
    forumBelowVideo &&
    topicsFetchCalls.length > 0 &&
    listItems > 0 &&
    JSON.stringify(pageTitles) === JSON.stringify(dbTitles.slice(0, pageTitles.length));

  log(
    "1. LANDING",
    landingPass ? "PASS" : "FAIL",
    [
      `forumVisible=${forumVisible}`,
      `forumBelowVideo=${forumBelowVideo} (forum y=${forumBox?.y}, video y=${videoBox?.y})`,
      `getTopics Supabase calls=${topicsFetchCalls.length}: ${JSON.stringify(topicsFetchCalls.slice(0, 3))}`,
      `Rendered cards=${listItems}, first card text:\n${firstCardText}`,
      `DB newest titles: ${JSON.stringify(dbTitles)}`,
      `Page titles: ${JSON.stringify(pageTitles)}`,
      `Screenshot: scripts/e2e-report/01-forum-section.png`,
    ].join("\n")
  );

  if (!landingPass) throw new Error("Section 1 failed");

  // ── 2. STARTING A DISCUSSION ──
  supabaseRequests.length = 0;
  await forumHeading.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Start a discussion" }).click();
  await page.getByPlaceholder("What would you like to discuss?").waitFor({ state: "visible", timeout: 10000 });

  await page.getByPlaceholder("What would you like to discuss?").fill(TEST.title);
  await page.locator("select").last().selectOption(TEST.category);
  await page.getByPlaceholder("Share your view or question...").fill(TEST.comment);
  await page.getByRole("button", { name: "Next", exact: true }).click();

  await page.getByPlaceholder("Your full name").waitFor({ state: "visible", timeout: 10000 });
  const identityFields = await page.getByPlaceholder("Your full name").count() +
    await page.getByPlaceholder("you@example.com").count() +
    await page.getByPlaceholder("Bengaluru").count() +
    await page.getByPlaceholder("Software Engineer").count();
  const hasPassword = (await page.locator('input[type="password"]').count()) > 0;

  await page.getByPlaceholder("Your full name").fill(TEST.identity.name);
  await page.getByPlaceholder("you@example.com").fill(TEST.identity.email);
  await page.getByPlaceholder("Bengaluru").fill(TEST.identity.place);
  await page.getByPlaceholder("Software Engineer").fill(TEST.identity.designation);
  await page.screenshot({ path: join(REPORT_DIR, "02-identity-form.png") });

  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByPlaceholder("What would you like to discuss?").waitFor({ state: "hidden", timeout: 20000 });

  const topicRow = await waitForTopicByTitle(TEST.title);

  const { data: profileRow } = await supabase
    .from("profiles")
    .select("*")
    .eq("email", TEST.identity.email)
    .maybeSingle();

  const { data: postRows } = topicRow
    ? await supabase.from("posts").select("*").eq("topic_id", topicRow.id)
    : { data: [] };

  const openingPost = (postRows ?? []).find((p) => p.content === TEST.comment);

  const step2Pass =
    profileRow &&
    topicRow &&
    topicRow.author_id === profileRow.id &&
    openingPost &&
    !hasPassword &&
    identityFields >= 4;

  log(
    "2. STARTING A DISCUSSION",
    step2Pass ? "PASS" : "FAIL",
    [
      `identityFields=${identityFields}, hasPassword=${hasPassword}`,
      await querySupabase("profiles", () => profileRow),
      await querySupabase("topics", () => topicRow),
      await querySupabase("posts (opening)", () => openingPost),
      `author_id match: topic.author_id=${topicRow?.author_id} profile.id=${profileRow?.id}`,
      `Screenshot: scripts/e2e-report/02-identity-form.png`,
    ].join("\n")
  );

  if (!step2Pass) throw new Error("Section 2 failed");

  // ── 3. LIST UPDATES ──
  await forumHeading.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);

  const topCardTitle = await page.locator(".fsec-row").first().locator("p").first().innerText();
  const topCardReplyCount = await page.locator(".fsec-row").first().locator("text=/\\d+/").last().innerText().catch(() => "0");

  const { data: allPostsForTopic } = await supabase
    .from("posts")
    .select("id")
    .eq("topic_id", topicRow.id);

  const expectedCount = String((allPostsForTopic ?? []).length);

  const step3Pass = topCardTitle === TEST.title && topCardReplyCount === expectedCount;

  await page.screenshot({ path: join(REPORT_DIR, "03-list-updated.png") });

  log(
    "3. LIST UPDATES",
    step3Pass ? "PASS" : "FAIL",
    [
      `Top card title="${topCardTitle}" (expected "${TEST.title}")`,
      `Reply count on card="${topCardReplyCount}" (DB post count=${expectedCount})`,
      `Screenshot: scripts/e2e-report/03-list-updated.png`,
    ].join("\n")
  );

  if (!step3Pass) throw new Error("Section 3 failed");

  // ── 4. VIEWING A TOPIC ──
  supabaseRequests.length = 0;
  const urlBeforeClick = page.url();
  await page.locator(".fsec-row").filter({ hasText: TEST.title }).first().click();
  await page.getByRole("button", { name: "Post reply" }).waitFor({ state: "visible" });
  await page.getByText("Loading thread…", { exact: false }).waitFor({ state: "detached", timeout: 15000 }).catch(() => {});
  await page.getByText(TEST.comment, { exact: true }).waitFor({ state: "visible", timeout: 15000 });

  const urlAfterClick = page.url();
  const modalOpen = await page.getByRole("button", { name: "Post reply" }).isVisible();
  const modalTitle = await page.locator("h3").filter({ hasText: TEST.title }).first().innerText().catch(() => "");
  const originalVisible = await page.getByText(TEST.comment, { exact: true }).isVisible();
  const authorVisible = await page.getByText(TEST.identity.name, { exact: true }).first().isVisible();

  await page.waitForTimeout(1000);
  const topicDetailCalls = supabaseRequests.filter(
    (r) => r.url.includes("/rest/v1/topics") || r.url.includes("/rest/v1/posts")
  );

  await page.screenshot({ path: join(REPORT_DIR, "04-topic-modal.png") });

  const step4Pass =
    modalOpen &&
    urlBeforeClick === urlAfterClick &&
    modalTitle.includes(TEST.title) &&
    originalVisible &&
    authorVisible &&
    topicDetailCalls.length > 0;

  log(
    "4. VIEWING A TOPIC",
    step4Pass ? "PASS" : "FAIL",
    [
      `URL unchanged: ${urlBeforeClick} -> ${urlAfterClick}`,
      `Modal open=${modalOpen}`,
      `Title in modal="${modalTitle}"`,
      `Original comment visible=${originalVisible}`,
      `Author visible=${authorVisible}`,
      `Supabase fetch calls on open=${topicDetailCalls.length}: ${JSON.stringify(topicDetailCalls.slice(0, 5))}`,
      `Screenshot: scripts/e2e-report/04-topic-modal.png`,
    ].join("\n")
  );

  if (!step4Pass) throw new Error("Section 4 failed");

  // ── 5. IDENTITY MEMORY ──
  const storedIdentity = await page.evaluate(() => localStorage.getItem("forumIdentity"));
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Post reply" }).waitFor({ state: "hidden" });

  // Click a different topic if exists, else reopen test topic
  const cardCount = await page.locator(".fsec-row").count();
  const otherCard = page.locator(".fsec-row").filter({ hasNotText: "QA test topic" }).first();
  supabaseRequests.length = 0;
  if (cardCount > 1 && (await otherCard.count())) {
    await otherCard.click();
  } else {
    await page.locator(".fsec-row").filter({ hasText: TEST.title }).first().click();
  }
  await page.getByRole("button", { name: "Post reply" }).waitFor({ state: "visible" });
  await page.getByText("Loading thread…", { exact: false }).waitFor({ state: "detached", timeout: 15000 }).catch(() => {});

  const topicFetch = supabaseRequests.find((r) => r.url.includes("/topics?") && r.url.includes("id=eq."));
  const replyTopicId = topicFetch?.url.match(/id=eq\.([^&]+)/)?.[1]
    ? decodeURIComponent(topicFetch.url.match(/id=eq\.([^&]+)/)[1])
    : null;

  const { data: replyTopicRow } = replyTopicId
    ? await supabase.from("topics").select("id, title").eq("id", replyTopicId).maybeSingle()
    : { data: null };
  const replyTopicTitle = replyTopicRow?.title || "";

  const replyingAsVisible = await page.getByText(`Replying as ${TEST.identity.name}`).isVisible();
  const fullFormHidden = (await page.getByPlaceholder("Name").count()) === 0;

  await page.screenshot({ path: join(REPORT_DIR, "05-identity-memory.png") });

  let parsedIdentity = null;
  try {
    parsedIdentity = JSON.parse(storedIdentity);
  } catch {}

  const step5Pass =
    parsedIdentity?.email === TEST.identity.email &&
    replyingAsVisible &&
    fullFormHidden &&
    !!replyTopicId;

  log(
    "5. IDENTITY MEMORY",
    step5Pass ? "PASS" : "FAIL",
    [
      `localStorage forumIdentity=${storedIdentity}`,
      `Opened topic id=${replyTopicId} title="${replyTopicTitle}"`,
      `Replying as visible=${replyingAsVisible}`,
      `Full form hidden=${fullFormHidden}`,
      `Screenshot: scripts/e2e-report/05-identity-memory.png`,
    ].join("\n")
  );

  if (!step5Pass) throw new Error("Section 5 failed");

  // ── 6. REPLYING ──
  supabaseRequests.length = 0;
  const postsBeforeReply = await supabase
    .from("posts")
    .select("id")
    .eq("topic_id", replyTopicRow?.id);

  await page.getByPlaceholder("Write your reply...").fill(TEST.reply);
  await page.getByRole("button", { name: "Post reply" }).click();
  await page.waitForTimeout(500);

  const replyVisibleImmediately = await page.getByText(TEST.reply, { exact: true }).isVisible();
  await page.screenshot({ path: join(REPORT_DIR, "06-reply-optimistic.png") });

  let replyInDb = null;
  for (let i = 0; i < 10; i++) {
    const { data } = await supabase
      .from("posts")
      .select("*")
      .eq("topic_id", replyTopicRow?.id)
      .eq("content", TEST.reply)
      .maybeSingle();
    if (data) {
      replyInDb = data;
      break;
    }
    await new Promise((r) => setTimeout(r, 500));
  }

  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  await forumHeading.scrollIntoViewIfNeeded();

  const repliedCard = page.locator(".fsec-row").filter({ hasText: replyTopicRow?.title || replyTopicTitle });
  const updatedCount = await repliedCard.locator("text=/\\d+/").last().innerText().catch(() => "?");

  const { data: postsAfterReply } = await supabase
    .from("posts")
    .select("id")
    .eq("topic_id", replyTopicRow?.id);

  const step6Pass =
    replyTopicRow &&
    replyVisibleImmediately &&
    replyInDb &&
    updatedCount === String((postsAfterReply ?? []).length);

  log(
    "6. REPLYING",
    step6Pass ? "PASS" : "FAIL",
    [
      `Reply topic="${replyTopicRow?.title || replyTopicTitle}" id=${replyTopicRow?.id}`,
      `Reply visible immediately (optimistic)=${replyVisibleImmediately}`,
      await querySupabase("posts (reply in DB)", () => replyInDb),
      `Posts before=${(postsBeforeReply.data ?? []).length}, after=${(postsAfterReply ?? []).length}`,
      `Background card reply count="${updatedCount}"`,
      `Screenshot: scripts/e2e-report/06-reply-optimistic.png`,
    ].join("\n")
  );

  if (!step6Pass) throw new Error("Section 6 failed");

  await browser.close();

  // ── 7. CLEANUP ──
  const cleanupResult = await cleanup();

  const { data: leftoverTopics } = await supabase.from("topics").select("id").like("title", "QA test topic - delete me%");
  const { data: leftoverProfiles } = await supabase.from("profiles").select("id").ilike("email", "qa-test-%@example.com");

  const step7Pass =
    (leftoverTopics ?? []).length === 0 &&
    (leftoverProfiles ?? []).length === 0 &&
    cleanupResult.deleteEvidence.topicsDeleted > 0;

  log(
    "7. CLEANUP",
    step7Pass ? "PASS" : "FAIL",
    [
      `Attempted topic ids=${cleanupResult.deletedTopics.length}, profile ids=${cleanupResult.deletedProfiles.length}`,
      `Rows actually deleted: posts=${cleanupResult.deleteEvidence.postsDeleted}, topics=${cleanupResult.deleteEvidence.topicsDeleted}, profiles=${cleanupResult.deleteEvidence.profilesDeleted}`,
      `Delete API errors: ${JSON.stringify(cleanupResult.deleteEvidence.errors)}`,
      `Leftover after cleanup: topics=${(leftoverTopics ?? []).length}, profiles=${(leftoverProfiles ?? []).length}`,
      !step7Pass
        ? "Root cause: Supabase RLS allows INSERT/SELECT for anon key but DELETE returns 0 rows (no error). Cleanup requires service-role key or DELETE policies in Supabase dashboard."
        : "",
    ].filter(Boolean).join("\n")
  );

  writeFileSync(join(REPORT_DIR, "results.json"), JSON.stringify(results, null, 2));
  console.log(`\nFull report saved to scripts/e2e-report/results.json`);

  const failed = results.filter((r) => r.status === "FAIL");
  if (failed.length) process.exit(1);
}

main().catch(async (err) => {
  console.error("\nE2E RUN FAILED:", err.message);
  try {
    const cleanupResult = await cleanup();
    console.log("Emergency cleanup:", cleanupResult);
  } catch {}
  process.exit(1);
});
