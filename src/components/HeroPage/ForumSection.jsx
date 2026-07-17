
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Plus, X } from "lucide-react";
import { getTopicWithPosts, getTopics, submitReply, submitTopic } from "../../lib/forum";
import { loadForumIdentity, persistForumIdentity } from "../../lib/forumIdentity";

const ANIM_STYLE = `
  @keyframes fsec-fade-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  .fsec-row {
    opacity: 0;
  }
  .fsec-row.fsec-animate {
    animation: fsec-fade-up 420ms ease-out forwards;
  }
  @media (prefers-reduced-motion: reduce) {
    .fsec-row.fsec-animate {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
  .fsec-scroll {
    scrollbar-width: thin;
    scrollbar-color: #d8d3c8 transparent;
  }
  .fsec-scroll::-webkit-scrollbar {
    width: 8px;
  }
  .fsec-scroll::-webkit-scrollbar-track {
    background: transparent;
  }
  .fsec-scroll::-webkit-scrollbar-thumb {
    background-color: #d8d3c8;
    border-radius: 999px;
  }
  .fsec-scroll::-webkit-scrollbar-thumb:hover {
    background-color: #c4bdae;
  }
`;

const AVATAR_COLORS = ["#06164F", "#D68A2E", "#1E3A8A"];
const INITIAL_IDENTITY = { name: "", email: "", place: "", designation: "" };

function getInitials(name) {
  return (name || "AN")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "AN";
}

function getAvatarColor(seed) {
  const value = (seed || "anonymous")
    .split("")
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return AVATAR_COLORS[value % AVATAR_COLORS.length];
}

function formatTimeAgo(value) {
  if (!value) return "just now";

  const diffMs = Date.now() - new Date(value).getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));

  if (diffMinutes < 1) return "just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return `${Math.floor(diffDays / 7)}w ago`;
}

function Avatar({ name, seed, size = 36 }) {
  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        backgroundColor: getAvatarColor(seed || name),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        color: "#ffffff",
        fontSize: size <= 32 ? "11px" : "12px",
        fontWeight: 600,
        fontFamily: "'Inter', sans-serif",
        letterSpacing: "0.03em",
      }}
    >
      {getInitials(name)}
    </div>
  );
}

function CategoryBadge({ category }) {
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] text-xs font-semibold"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {category}
    </span>
  );
}

const overlayStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(6, 22, 79, 0.55)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  zIndex: 2000,
};

const inputStyle = {
  border: "1px solid #E7E5E4",
  borderRadius: "12px",
  padding: "10px 12px",
  fontSize: "14px",
  fontFamily: "'Inter', sans-serif",
  color: "#111827",
};

const linkButtonStyle = {
  border: "none",
  background: "transparent",
  color: "#D68A2E",
  cursor: "pointer",
  fontSize: "12px",
  fontFamily: "'Inter', sans-serif",
  padding: 0,
  textDecoration: "underline",
};

const startDiscussionButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  backgroundColor: "#c94f0c",
  color: "#FAF3EC",
  borderRadius: "8px",
  padding: "9px 16px",
  fontSize: "13px",
  fontFamily: "'Inter', sans-serif",
  fontWeight: 500,
  border: "none",
  cursor: "pointer",
  whiteSpace: "nowrap",
  transition: "opacity 0.2s",
};

const primaryButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",
  backgroundColor: "rgb(4, 27, 63)",
  color: "#ffffff",
  borderRadius: "12px",
  padding: "12px 22px",
  fontSize: "15px",
  fontFamily: "'Inter', sans-serif",
  fontWeight: 600,
  border: "none",
  cursor: "pointer",
  whiteSpace: "nowrap",
  transition: "background-color 0.3s, transform 0.3s",
  boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
};

export default function ForumSection() {
  const listRef = useRef(null);
  const [topics, setTopics] = useState([]);
  const [loadingTopics, setLoadingTopics] = useState(true);
  const [isNewTopicModalOpen, setIsNewTopicModalOpen] = useState(false);
  const [isTopicDetailOpen, setIsTopicDetailOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState(null);
  const [topicDetails, setTopicDetails] = useState({});
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [identityData, setIdentityData] = useState(INITIAL_IDENTITY);
  const [storedIdentity, setStoredIdentity] = useState(null);
  const [showIdentityForm, setShowIdentityForm] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [showBottomFade, setShowBottomFade] = useState(false);

  const updateBottomFade = () => {
    const el = listRef.current;
    if (!el) {
      setShowBottomFade(false);
      return;
    }
    const hasOverflow = el.scrollHeight > el.clientHeight + 1;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    setShowBottomFade(hasOverflow && !atBottom);
  };

  const activeTopicDetails = activeTopicId ? topicDetails[activeTopicId] : null;

  const loadTopics = async () => {
    setLoadingTopics(true);
    try {
      const data = await getTopics();
      setTopics(data);
    } catch (error) {
      setFormError(error.message || "Unable to load discussions right now.");
    } finally {
      setLoadingTopics(false);
    }
  };

  const loadTopicDetails = async (topicId) => {
    setDetailsLoading(true);
    try {
      const data = await getTopicWithPosts(topicId);
      setTopicDetails((prev) => ({ ...prev, [topicId]: data }));
    } catch (error) {
      setTopicDetails((prev) => ({
        ...prev,
        [topicId]: { error: error.message || "Unable to load replies." },
      }));
    } finally {
      setDetailsLoading(false);
    }
  };

  useEffect(() => {
    loadTopics();
    const identity = loadForumIdentity();
    if (!identity) return;
    setStoredIdentity(identity);
    setIdentityData(identity);
  }, []);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const rows = container.querySelectorAll(".fsec-row");

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        rows.forEach((row, index) => {
          row.style.animationDelay = `${index * 90}ms`;
          row.classList.add("fsec-animate");
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [topics.length]);

  useEffect(() => {
    updateBottomFade();
    window.addEventListener("resize", updateBottomFade);
    return () => window.removeEventListener("resize", updateBottomFade);
  }, [loadingTopics, topics.length]);

  useEffect(() => {
    if (!isNewTopicModalOpen && !isTopicDetailOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (isTopicDetailOpen) closeTopicDetail();
        else closeNewTopicModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isNewTopicModalOpen, isTopicDetailOpen]);

  const openNewTopicModal = () => {
    setNewComment("");
    setShowIdentityForm(!storedIdentity);
    setIdentityData(storedIdentity ?? INITIAL_IDENTITY);
    setFormError("");
    setIsNewTopicModalOpen(true);
  };

  const closeNewTopicModal = () => {
    setIsNewTopicModalOpen(false);
    setNewComment("");
    setShowIdentityForm(false);
    setFormError("");
    setIsSubmitting(false);
  };

  const openTopicDetail = (topicId) => {
    const identity = loadForumIdentity();
    if (identity) {
      setStoredIdentity(identity);
      setIdentityData(identity);
    }
    setActiveTopicId(topicId);
    setReplyContent("");
    setFormError("");
    setShowIdentityForm(!identity);
    setIdentityData(identity ?? INITIAL_IDENTITY);
    setIsTopicDetailOpen(true);
    loadTopicDetails(topicId);
  };

  const closeTopicDetail = () => {
    setIsTopicDetailOpen(false);
    setActiveTopicId(null);
    setReplyContent("");
    setFormError("");
    setIsSubmitting(false);
    setShowIdentityForm(false);
  };

  const handleNewTopicSubmit = async (event) => {
    event.preventDefault();

    const comment = newComment.trim();
    if (!comment) {
      setFormError("Please enter your comment before submitting.");
      return;
    }

    const identity = showIdentityForm || !storedIdentity
      ? {
        name: identityData.name.trim(),
        email: identityData.email.trim(),
        place: identityData.place.trim(),
        designation: identityData.designation.trim(),
      }
      : storedIdentity;

    if (!identity.email) {
      setFormError("An email address is required.");
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    try {
      await submitTopic({
        name: identity.name,
        designation: identity.designation,
        comment,
        email: identity.email,
      });

      persistForumIdentity(identity);
      setStoredIdentity(identity);
      await loadTopics();
      closeNewTopicModal();
    } catch (error) {
      setFormError(error.message || "Something went wrong while saving your post.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTopicReplySubmit = async (event) => {
    event.preventDefault();
    if (!activeTopicId) return;

    const content = replyContent.trim();
    if (!content) {
      setFormError("Please enter your reply before submitting.");
      return;
    }

    const identity = showIdentityForm || !storedIdentity
      ? {
        name: identityData.name.trim(),
        email: identityData.email.trim(),
        place: identityData.place.trim(),
        designation: identityData.designation.trim(),
      }
      : storedIdentity;

    if (!identity.email) {
      setFormError("An email address is required.");
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    const optimisticReply = {
      id: `temp-${Date.now()}`,
      content,
      created_at: new Date().toISOString(),
      authorName: identity.name || "You",
      authorPlace: identity.place || "",
      authorDesignation: identity.designation || "",
    };

    setTopicDetails((prev) => {
      const current = prev[activeTopicId];
      if (!current || current.error) return prev;
      return {
        ...prev,
        [activeTopicId]: {
          ...current,
          posts: [...(current.posts || []), optimisticReply],
        },
      };
    });

    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === activeTopicId
          ? { ...topic, replyCount: (topic.replyCount ?? 0) + 1 }
          : topic
      )
    );

    setReplyContent("");

    try {
      const savedReply = await submitReply({
        topicId: activeTopicId,
        content,
        ...identity,
      });

      persistForumIdentity(identity);
      setStoredIdentity(identity);
      setShowIdentityForm(false);
      setIdentityData(identity);

      setTopicDetails((prev) => {
        const current = prev[activeTopicId];
        if (!current || current.error) return prev;
        return {
          ...prev,
          [activeTopicId]: {
            ...current,
            posts: (current.posts || []).map((post) =>
              post.id === optimisticReply.id
                ? {
                  ...post,
                  id: savedReply.id,
                  created_at: savedReply.created_at,
                  authorId: savedReply.author_id,
                }
                : post
            ),
          },
        };
      });
    } catch (error) {
      setTopicDetails((prev) => {
        const current = prev[activeTopicId];
        if (!current || current.error) return prev;
        return {
          ...prev,
          [activeTopicId]: {
            ...current,
            posts: (current.posts || []).filter((post) => post.id !== optimisticReply.id),
          },
        };
      });

      setTopics((prev) =>
        prev.map((topic) =>
          topic.id === activeTopicId
            ? { ...topic, replyCount: Math.max((topic.replyCount ?? 1) - 1, 0) }
            : topic
        )
      );

      setFormError(error.message || "Something went wrong while saving your reply.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const visibleTopics = useMemo(() => topics.slice(0, 4), [topics]);

  const originalPost = activeTopicDetails?.posts?.[0] ?? null;
  const threadReplies = activeTopicDetails?.posts?.slice(1) ?? [];

  return (
    <>
      <style>{ANIM_STYLE}</style>

      <section
        id="forum"
        className="relative overflow-hidden py-6 sm:py-10 lg:py-16 px-4 sm:px-6"
        style={{ backgroundColor: "#FAF3EC" }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "160px",
            background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "160px",
            background: "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8D2A8] bg-[#F8EEDC] text-[#06164F] text-sm font-semibold mb-6 shadow-sm">
                <span>Community</span>
              </div>

              <h2
                className="max-w-4xl leading-[1.05] font-bold tracking-[-2px] text-[#06164F]"
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontSize: "clamp(28px, 4.5vw, 42px)",
                }}
              >
                Community{" "}
                <span className="text-[#D68A2E]">Forum</span>
              </h2>

              <div className="flex items-center gap-3 mt-6 mb-4">
                <div className="w-16 h-[2px] bg-[#D68A2E]/40" />
                <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]" />
                <div className="w-16 h-[2px] bg-[#D68A2E]/40" />
              </div>

              <p
                className="max-w-2xl leading-7 text-[#64748B]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(14px, 1.5vw, 17px)",
                }}
              >
                Join the conversation with fellow Kannada IT professionals
              </p>
            </div>

            <div className="flex-shrink-0">
              <button
                type="button"
                style={startDiscussionButtonStyle}
                onClick={openNewTopicModal}
                onMouseEnter={(event) => (event.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(event) => (event.currentTarget.style.opacity = "1")}
              >
                <Plus size={14} strokeWidth={2.5} color="#FAF3EC" />
                Start a discussion
              </button>
            </div>
          </div>

          <div
            className="relative overflow-hidden rounded-[24px] border border-gray-200/60 shadow-[0_10px_35px_rgba(15,23,42,0.04)] bg-white"
          >
            <div
              ref={listRef}
              className="fsec-scroll"
              onScroll={updateBottomFade}
              style={{
                maxHeight: "520px",
                overflowY: "auto",
              }}
            >
              {loadingTopics ? (
                <div
                  className="px-5 py-6 text-[#64748B]"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px" }}
                >
                  Loading discussions…
                </div>
              ) : visibleTopics.length === 0 ? (
                <div
                  className="px-5 py-6 text-[#64748B]"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px" }}
                >
                  No discussions yet. Start the first one.
                </div>
              ) : (
                visibleTopics.map((topic, index) => {
                  const isLast = index === visibleTopics.length - 1;

                  return (
                    <div
                      key={topic.id}
                      className="fsec-row"
                      style={{ borderBottom: isLast ? "none" : "1px solid rgba(229, 231, 235, 0.9)" }}
                    >
                      <button
                        type="button"
                        onClick={() => openTopicDetail(topic.id)}
                        className="group w-full flex items-start gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 sm:py-4 text-left border-none bg-transparent cursor-pointer transition-all duration-300"
                        style={{ backgroundColor: "transparent" }}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.backgroundColor = "#FAFAF8";
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        <Avatar name={topic.authorName} seed={topic.authorId || topic.id} />

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p
                            className="text-sm sm:text-base font-semibold text-[#111827] leading-snug mb-1.5"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              whiteSpace: "pre-wrap",
                              overflowWrap: "anywhere",
                            }}
                          >
                            {topic.body}
                          </p>
                          <p
                            className="text-xs text-[#64748B]"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {[topic.authorName, topic.authorDesignation, formatTimeAgo(topic.created_at)]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        </div>

                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] flex-shrink-0 mt-0.5"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          <MessageCircle size={14} strokeWidth={1.8} className="text-[#D68A2E]" />
                          {topic.replyCount}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {showBottomFade ? (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: "28px",
                  background:
                    "linear-gradient(to bottom, rgba(255, 255, 255, 0), #ffffff)",
                  pointerEvents: "none",
                }}
              />
            ) : null}
          </div>

          <div className="text-center mt-6">
            <Link
              to="/discussions"
              className="inline-flex items-center font-semibold text-[#D68A2E] hover:opacity-80 transition-opacity"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              See more discussions →
            </Link>
          </div>
        </div>

        {isNewTopicModalOpen && (
          <div style={overlayStyle} onClick={closeNewTopicModal}>
            <div
              onClick={(event) => event.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "560px",
                backgroundColor: "#fff",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 18px 70px rgba(0, 0, 0, 0.22)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                <div>
                  <h3 style={{ margin: 0, color: "#06164F", fontSize: "20px", fontFamily: "'Sora', sans-serif" }}>
                    Start a discussion
                  </h3>
                  <p style={{ margin: "4px 0 0", color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
                    Share your thoughts with the community.
                  </p>
                </div>
                <button type="button" onClick={closeNewTopicModal} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#64748B" }}>
                  <X size={20} />
                </button>
              </div>

              {formError ? (
                <div style={{ marginBottom: "12px", color: "#D68A2E", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
                  {formError}
                </div>
              ) : null}

              <form onSubmit={handleNewTopicSubmit} style={{ display: "grid", gap: "12px" }}>
                {!showIdentityForm && storedIdentity ? (
                  <div style={{ fontSize: "13px", color: "#64748B", fontFamily: "'Inter', sans-serif" }}>
                    Posting as{" "}
                    <span style={{ fontWeight: 600, color: "#06164F" }}>{storedIdentity.name || storedIdentity.email}</span>{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setShowIdentityForm(true);
                        setIdentityData(storedIdentity);
                      }}
                      style={linkButtonStyle}
                    >
                      not you?
                    </button>
                  </div>
                ) : (
                  <>
                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#06164F", fontFamily: "'Inter', sans-serif" }}>
                      <span>Name</span>
                      <input
                        value={identityData.name}
                        onChange={(event) => setIdentityData((prev) => ({ ...prev, name: event.target.value }))}
                        placeholder="Your full name"
                        style={inputStyle}
                      />
                    </label>

                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#06164F", fontFamily: "'Inter', sans-serif" }}>
                      <span>Designation</span>
                      <input
                        value={identityData.designation}
                        onChange={(event) => setIdentityData((prev) => ({ ...prev, designation: event.target.value }))}
                        placeholder="Software Engineer"
                        style={inputStyle}
                      />
                    </label>

                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#06164F", fontFamily: "'Inter', sans-serif" }}>
                      <span>Email</span>
                      <input
                        type="email"
                        value={identityData.email}
                        onChange={(event) => setIdentityData((prev) => ({ ...prev, email: event.target.value }))}
                        placeholder="you@example.com"
                        required
                        style={inputStyle}
                      />
                    </label>
                  </>
                )}

                <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#06164F", fontFamily: "'Inter', sans-serif" }}>
                  <span>Comment</span>
                  <textarea
                    value={newComment}
                    onChange={(event) => setNewComment(event.target.value)}
                    placeholder="Share your view or question..."
                    rows={6}
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </label>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "4px" }}>
                  <button type="button" onClick={closeNewTopicModal} style={{ border: "1px solid #E7E5E4", backgroundColor: "#fff", color: "#06164F", borderRadius: "12px", padding: "10px 16px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "14px" }}>
                    Cancel
                  </button>
                  <button type="submit" disabled={isSubmitting} style={{ border: "none", backgroundColor: "rgb(4, 27, 63)", color: "#fff", borderRadius: "12px", padding: "10px 16px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "14px", opacity: isSubmitting ? 0.8 : 1 }}>
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {isTopicDetailOpen && (
          <div style={overlayStyle} onClick={closeTopicDetail}>
            <div
              onClick={(event) => event.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "680px",
                maxHeight: "90vh",
                backgroundColor: "#fff",
                borderRadius: "16px",
                boxShadow: "0 18px 70px rgba(0, 0, 0, 0.22)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "20px 24px 16px",
                  borderBottom: "1px solid #E5E7EB",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "12px",
                  flexShrink: 0,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  {detailsLoading && !activeTopicDetails ? (
                    <div style={{ color: "#64748B", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>
                      Loading discussion…
                    </div>
                  ) : activeTopicDetails?.error ? (
                    <div style={{ color: "#D68A2E", fontSize: "14px", fontFamily: "'Inter', sans-serif" }}>
                      {activeTopicDetails.error}
                    </div>
                  ) : (
                    <>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }}>
                        <h3
                          style={{
                            margin: 0,
                            color: "#06164F",
                            fontSize: "20px",
                            fontFamily: "'Sora', sans-serif",
                            lineHeight: 1.3,
                          }}
                        >
                          {activeTopicDetails?.title}
                        </h3>
                        {activeTopicDetails?.category ? (
                          <CategoryBadge category={activeTopicDetails.category} />
                        ) : null}
                      </div>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={closeTopicDetail}
                  style={{ border: "none", background: "transparent", cursor: "pointer", color: "#64748B", flexShrink: 0 }}
                >
                  <X size={20} />
                </button>
              </div>

              <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
                {detailsLoading && !activeTopicDetails ? (
                  <div style={{ color: "#64748B", fontSize: "13px", fontFamily: "'Inter', sans-serif", padding: "12px 0" }}>
                    Loading thread…
                  </div>
                ) : activeTopicDetails?.error ? null : (
                  <>
                    {originalPost ? (
                      <div
                        style={{
                          backgroundColor: "#FAF3EC",
                          borderRadius: "12px",
                          padding: "14px 16px",
                          marginBottom: "18px",
                        }}
                      >
                        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                          <Avatar
                            name={originalPost.authorName || activeTopicDetails.authorName}
                            seed={originalPost.authorId || activeTopicDetails.authorId}
                            size={40}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                fontSize: "13px",
                                fontWeight: 600,
                                color: "#06164F",
                                fontFamily: "'Inter', sans-serif",
                                marginBottom: "2px",
                              }}
                            >
                              {originalPost.authorName || activeTopicDetails.authorName}
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                fontSize: "12px",
                                color: "#888780",
                                fontFamily: "'Inter', sans-serif",
                                marginBottom: "8px",
                              }}
                            >
                              {[
                                originalPost.authorDesignation || activeTopicDetails.authorDesignation,
                                formatTimeAgo(originalPost.created_at || activeTopicDetails.created_at),
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </div>
                              <div
                                style={{
                                  fontSize: "14px",
                                  color: "#06164F",
                                  fontFamily: "'Inter', sans-serif",
                                  lineHeight: 1.6,
                                  whiteSpace: "pre-wrap",
                                }}
                              >
                                {originalPost.content}
                              </div>
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {threadReplies.length === 0 ? (
                      <div
                        style={{
                          color: "#64748B",
                          fontSize: "13px",
                          fontFamily: "'Inter', sans-serif",
                          textAlign: "center",
                          padding: "20px 0",
                        }}
                      >
                        Be the first to reply
                      </div>
                    ) : (
                      <div style={{ display: "grid", gap: "12px" }}>
                        {threadReplies.map((post) => (
                          <div
                            key={post.id}
                            style={{
                              border: "1px solid #E5E7EB",
                              borderRadius: "12px",
                              padding: "12px 14px",
                            }}
                          >
                            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                              <Avatar name={post.authorName} seed={post.authorId || post.id} size={32} />
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div
                                  style={{
                                    fontSize: "13px",
                                    fontWeight: 600,
                                    color: "#06164F",
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  {post.authorName}
                                </div>
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    fontSize: "12px",
                                    color: "#888780",
                                    fontFamily: "'Inter', sans-serif",
                                    marginBottom: "6px",
                                  }}
                                >
                                  {[post.authorDesignation, formatTimeAgo(post.created_at)]
                                    .filter(Boolean)
                                    .join(" · ")}
                                </div>
                                  <div
                                    style={{
                                      fontSize: "14px",
                                      color: "#06164F",
                                      fontFamily: "'Inter', sans-serif",
                                      lineHeight: 1.6,
                                      whiteSpace: "pre-wrap",
                                    }}
                                  >
                                    {post.content}
                                  </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>

              <div
                style={{
                  borderTop: "1px solid #E5E7EB",
                  padding: "16px 24px 20px",
                  backgroundColor: "#fff",
                  flexShrink: 0,
                }}
              >
                {formError ? (
                  <div style={{ marginBottom: "10px", color: "#D68A2E", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
                    {formError}
                  </div>
                ) : null}

                <form onSubmit={handleTopicReplySubmit} style={{ display: "grid", gap: "10px" }}>
                  {!showIdentityForm && storedIdentity ? (
                    <div style={{ fontSize: "13px", color: "#64748B", fontFamily: "'Inter', sans-serif" }}>
                      Replying as{" "}
                      <span style={{ fontWeight: 600, color: "#06164F" }}>{storedIdentity.name || storedIdentity.email}</span>{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setShowIdentityForm(true);
                          setIdentityData(storedIdentity);
                        }}
                        style={linkButtonStyle}
                      >
                        not you?
                      </button>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                        gap: "8px",
                      }}
                    >
                      <input
                        value={identityData.name}
                        onChange={(event) => setIdentityData((prev) => ({ ...prev, name: event.target.value }))}
                        placeholder="Name"
                        style={inputStyle}
                      />
                      <input
                        value={identityData.designation}
                        onChange={(event) => setIdentityData((prev) => ({ ...prev, designation: event.target.value }))}
                        placeholder="Designation"
                        style={inputStyle}
                      />
                      <input
                        type="email"
                        value={identityData.email}
                        onChange={(event) => setIdentityData((prev) => ({ ...prev, email: event.target.value }))}
                        placeholder="Email"
                        required
                        style={inputStyle}
                      />
                    </div>
                  )}

                  <textarea
                    value={replyContent}
                    onChange={(event) => setReplyContent(event.target.value)}
                    placeholder="Write your reply..."
                    rows={3}
                    style={{ ...inputStyle, resize: "vertical" }}
                  />

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button
                      type="submit"
                      disabled={isSubmitting || detailsLoading}
                      style={{
                        ...primaryButtonStyle,
                        padding: "10px 18px",
                        fontSize: "14px",
                        opacity: isSubmitting || detailsLoading ? 0.8 : 1,
                      }}
                    >
                      {isSubmitting ? "Posting..." : "Post reply"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
