/**
 * Traduction des trois profils figés de 2005.
 * Sert de données initiales pour l'affichage et pour le seed MongoDB.
 */
export type LegacyUser = {
  id: string;
  name: string;
  member_since: string;
  last_update: string;
  school: string;
  status: string;
  sex: string;
  birthday: string;
  home_town: string;
  high_school: string;
  email: string;
  screenname: string;
  mobile: string;
  looking_for: string;
  interested_in: string;
  relationship: string;
  political_view: string;
  interests: string;
  favourite_music: string;
  picture: string;
};

export const legacyUsers: LegacyUser[] = [
  {
    id: "1",
    name: "Dupont",
    member_since: "04-04-2004",
    last_update: "05-05-2005",
    school: "Harvard",
    status: "Student",
    sex: "Male",
    birthday: "14-05-1984",
    home_town: "Paris",
    high_school: "Carnot",
    email: "dupont@example.com",
    screenname: "dupont",
    mobile: "5551234",
    looking_for: "Friendship",
    interested_in: "Woman",
    relationship: "Single",
    political_view: "Democrat",
    interests: "Traveling, Reading",
    favourite_music: "Hip Hop",
    picture: "default.jpg",
  },
  {
    id: "2",
    name: "Durand",
    member_since: "04-04-2004",
    last_update: "05-05-2005",
    school: "Harvard",
    status: "Student",
    sex: "Male",
    birthday: "14-05-1984",
    home_town: "Paris",
    high_school: "Carnot",
    email: "durand@example.com",
    screenname: "durand",
    mobile: "5551234",
    looking_for: "Friendship",
    interested_in: "Woman",
    relationship: "Single",
    political_view: "Democrat",
    interests: "Traveling, Reading",
    favourite_music: "Hip Hop",
    picture: "default.jpg",
  },
  {
    id: "3",
    name: "Mark Zuckerberg",
    member_since: "04-04-2004",
    last_update: "05-05-2005",
    school: "Harvard",
    status: "Student",
    sex: "Male",
    birthday: "14-05-1984",
    home_town: "San Francisco, CA",
    high_school: "MIT",
    email: "mark.zuckerberg@facebook.com",
    screenname: "zuck",
    mobile: "5551234",
    looking_for: "Friendship",
    interested_in: "Woman",
    relationship: "Single",
    political_view: "Liberal",
    interests: "Traveling, Reading",
    favourite_music: "Hip Hop",
    picture: "1234567890.jpg",
  },
];

export function findLegacyUser(id: string): LegacyUser | undefined {
  return legacyUsers.find((user) => user.id === id);
}
