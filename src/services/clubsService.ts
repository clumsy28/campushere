import {
  initialClubMessages,
  initialClubPosts,
  initialClubs,
} from "../data/mockData";

let clubs = [...initialClubs];
const posts = [...initialClubPosts];
const messages = [...initialClubMessages];

function delay() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 140);
  });
}

export async function getClubsOverview() {
  await delay();
  return {
    clubs: [...clubs],
    posts: [...posts].sort((a, b) => b.date.localeCompare(a.date)),
    messages: [...messages].sort((a, b) =>
      b.timestamp.localeCompare(a.timestamp),
    ),
  };
}

export async function toggleClubFollow(clubId: string) {
  await delay();
  clubs = clubs.map((club) =>
    club.id === clubId
      ? {
          ...club,
          isFollowing: !club.isFollowing,
          memberCount: club.memberCount + (club.isFollowing ? -1 : 1),
        }
      : club,
  );
  return [...clubs];
}

export const clubsService = {
  getClubsOverview,
  toggleClubFollow,
};
