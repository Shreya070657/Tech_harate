export const FORUM_IDENTITY_KEY = "forumIdentity";

export function loadForumIdentity() {
  try {
    const raw = localStorage.getItem(FORUM_IDENTITY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.email) return null;
    return {
      name: parsed.name || "",
      email: parsed.email || "",
      place: parsed.place || "",
      designation: parsed.designation || "",
    };
  } catch {
    return null;
  }
}

export function persistForumIdentity(identity) {
  localStorage.setItem(
    FORUM_IDENTITY_KEY,
    JSON.stringify({
      name: identity.name || "",
      email: identity.email || "",
      place: identity.place || "",
      designation: identity.designation || "",
    })
  );
}
