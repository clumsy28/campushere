import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../components/ui/Button";
import { Card, CardHeader } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";
import { PageHeader } from "../components/ui/PageHeader";
import { Tabs } from "../components/ui/Tabs";
import { clubsService } from "../services/clubsService";
import type { Club, ClubMessage, ClubPost } from "../types";
import { formatDateTime } from "../utils/formatters";
import { getLocalizedText, isLocale } from "../utils/locale";
import { useParams } from "react-router-dom";

export function ClubsPage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const currentLocale = isLocale(locale) ? locale : "tr";
  const [tab, setTab] = useState("discover");
  const [clubs, setClubs] = useState<Club[]>([]);
  const [posts, setPosts] = useState<ClubPost[]>([]);
  const [messages, setMessages] = useState<ClubMessage[]>([]);

  async function refresh() {
    const overview = await clubsService.getClubsOverview();
    setClubs(overview.clubs);
    setPosts(overview.posts);
    setMessages(overview.messages);
  }

  useEffect(() => {
    clubsService.getClubsOverview().then((overview) => {
      setClubs(overview.clubs);
      setPosts(overview.posts);
      setMessages(overview.messages);
    });
  }, []);

  const followedClubs = clubs.filter((club) => club.isFollowing);
  const visiblePosts =
    tab === "following"
      ? posts.filter((post) =>
          followedClubs.some((club) => club.id === post.clubId),
        )
      : posts;
  const visibleMessages =
    tab === "chat"
      ? messages.filter((message) =>
          followedClubs.some((club) => club.id === message.clubId),
        )
      : [];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={t("clubs")}
        title={t("clubs")}
        description={t("discover")}
      />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "discover", label: t("discover") },
          { value: "following", label: t("following") },
          { value: "chat", label: t("chat") },
        ]}
      />

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          {clubs.map((club) => (
            <Card key={club.id}>
              <CardHeader
                title={getLocalizedText(club.name, currentLocale)}
                description={getLocalizedText(club.category, currentLocale)}
                action={
                  <Button
                    type="button"
                    variant={club.isFollowing ? "soft" : "primary"}
                    onClick={async () => {
                      await clubsService.toggleClubFollow(club.id);
                      refresh();
                    }}
                  >
                    {club.isFollowing ? t("unfollow") : t("follow")}
                  </Button>
                }
              />
              <p className="text-sm leading-6 text-[var(--muted)]">
                {getLocalizedText(club.description, currentLocale)}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--muted-soft)]">
                {club.memberCount} {t("members")}
              </p>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          {tab !== "chat" ? (
            visiblePosts.length ? (
              visiblePosts.map((post) => (
                <Card key={post.id}>
                  <CardHeader
                    title={getLocalizedText(post.title, currentLocale)}
                    description={formatDateTime(post.date, currentLocale)}
                  />
                  <p className="text-sm text-[var(--muted)]">
                    {getLocalizedText(post.excerpt, currentLocale)}
                  </p>
                </Card>
              ))
            ) : (
              <EmptyState title={t("noData")} />
            )
          ) : visibleMessages.length ? (
            visibleMessages.map((message) => (
              <Card key={message.id}>
                <CardHeader
                  title={message.author}
                  description={formatDateTime(message.timestamp, currentLocale)}
                />
                <p className="text-sm text-[var(--muted)]">
                  {getLocalizedText(message.text, currentLocale)}
                </p>
              </Card>
            ))
          ) : (
            <EmptyState title={t("noData")} />
          )}
        </div>
      </section>
    </div>
  );
}
