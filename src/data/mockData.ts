export const AVATARS = {
priya: "https://images.unsplash.com/photo-1674278882093-3870ef98e826?crop=entropy&cs=srgb&fm=jpg&w=400&q=80",
aarav: "https://images.unsplash.com/photo-1603185030522-05d4497bb180?crop=entropy&cs=srgb&fm=jpg&w=400&q=80",
rohan: "https://images.pexels.com/photos/18176286/pexels-photo-18176286.jpeg?auto=compress&cs=tinysrgb&w=400",
vikram: "https://images.pexels.com/photos/6723354/pexels-photo-6723354.jpeg?auto=compress&cs=tinysrgb&w=400",
ananya: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
neha: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
aditya: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
sneha: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
me: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&q=80",
};

export const POST_IMAGES = {
    street: "https://images.pexels.com/photos/19764951/pexels-photo-19764951.jpeg?auto=compress&cs=tinysrgb&w=900",
  night: "https://images.unsplash.com/photo-1687931139179-42dfd2101c44?w=900&q=80",
  cafe: "https://images.pexels.com/photos/34806927/pexels-photo-34806927.jpeg?auto=compress&cs=tinysrgb&w=900",
  food: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=80",
};

export const MEETUP_IMAGES = {
    badminton: "https://images.unsplash.com/photo-1582872546084-191fc20b8676?w=900&q=80",
  football: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=900&q=80",
  study: "https://images.unsplash.com/photo-1497486751825-1233686f5d54?w=900&q=80",
  gaming: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&q=80",
  gym: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80",
  cafe: "https://images.pexels.com/photos/12967045/pexels-photo-12967045.jpeg?auto=compress&cs=tinysrgb&w=900",
};

export const GROUP_IMAGES = {
    football: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&q=80",
  foodies: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
  coders: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&q=80",
  readers: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=80",
  travel: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&q=80",
};

export type PostType = "discussion" | "meetup" | "recommendation" | "help";

export type Post = {
    id: string;
    user: { name: string; handle: string; avatar: string; location: string };
    type: PostType;
    text: string;
    image?: string;
    likes: number;
    comments: number;
    liked?: boolean;
    time: string;
};

export const POSTS: Post[] = [
    {
        id: "p1",
    user: {
        name: "Priya Sharma", handle: "@priya", avatar: AVATARS.priya, location: "Koramangala, Bengaluru" },
    type: "recommendation",
    text: "Found the most amazing filter coffee spot in 5th Block. Place is tiny but the vibe is unmatched. Anyone want to join me Saturday morning? ☕",
    image: POST_IMAGES.cafe,
        likes: 142,
        comments: 28,
        liked: true,
        time: "2h",
  },
    {
        id: "p2",
    user: {
        name: "Aarav Mehta", handle: "@aarav", avatar: AVATARS.aarav, location: "Bandra, Mumbai" },
    type: "help",
    text: "Hey neighbours! Anyone knows a reliable plumber in Bandra West? Tap leaking since morning 😩",
    likes: 24,
        comments: 11,
        time: "4h",
  },
    {
        id: "p3",
    user: {
        name: "Rohan Iyer", handle: "@rohan", avatar: AVATARS.rohan, location: "HSR Layout, Bengaluru" },
    type: "meetup",
    text: "Quick badminton game tonight at 8 PM, HSR Sector 2 court. Need 1 more player. DM me!",
    image: MEETUP_IMAGES.badminton,
        likes: 67,
        comments: 14,
        time: "6h",
  },
    {
        id: "p4",
    user: {
        name: "Ananya Verma", handle: "@ananya", avatar: AVATARS.ananya, location: "Hauz Khas, Delhi" },
    type: "discussion",
    text: "Why is Delhi traffic worse on Fridays specifically? Is it just me or do you all feel it too? 🚗💨",
    likes: 312,
        comments: 89,
        time: "8h",
  },
    {
        id: "p5",
    user: {
        name: "Vikram Singh", handle: "@vikram", avatar: AVATARS.vikram, location: "Koregaon Park, Pune" },
    type: "recommendation",
    text: "New rooftop café opened near Lane 5. Sunset views are insane, food is decent. 8/10 would recommend.",
    image: POST_IMAGES.night,
        likes: 198,
        comments: 32,
        time: "1d",
  },
];

export type Meetup = {
    id: string;
    title: string;
    category: "Sports" | "Study" | "Gaming" | "Fitness" | "Food";
    description: string;
    image: string;
    time: string;
    date: string;
    location: string;
    host: { name: string; avatar: string };
    attendees: number;
    maxAttendees: number;
    joined?: boolean;
};

export const MEETUPS: Meetup[] = [
    {
        id: "m1",
    title: "Sunday Football Match",
    category: "Sports",
    description: "Casual 7v7 game. All skill levels welcome. Bring water + studs.",
    image: MEETUP_IMAGES.football,
        time: "6:30 AM",
    date: "Sun, 18 Feb",
    location: "Kanteerava Stadium",
    host: {
        name: "Rohan", avatar: AVATARS.rohan },
    attendees: 11,
        maxAttendees: 14,
    },
    {
        id: "m2",
    title: "CAT Prep Study Group",
    category: "Study",
    description: "Quant + LRDI focus this week. Bring your mock test results.",
    image: MEETUP_IMAGES.study,
        time: "4:00 PM",
    date: "Sat, 17 Feb",
    location: "Cubbon Park Library",
    host: {
        name: "Ananya", avatar: AVATARS.ananya },
    attendees: 6,
        maxAttendees: 10,
        joined: true,
    },
    {
        id: "m3",
    title: "Valorant Squad Up",
    category: "Gaming",
    description: "Looking for 2 more for ranked grind. Diamond+ only.",
    image: MEETUP_IMAGES.gaming,
        time: "9:00 PM",
    date: "Tonight",
    location: "Online · Bengaluru",
    host: {
        name: "Aditya", avatar: AVATARS.aditya },
    attendees: 3,
        maxAttendees: 5,
    },
    {
        id: "m4",
    title: "Morning Gym Buddy",
    category: "Fitness",
    description: "Cult.fit Koramangala. Looking for someone to spot bench days.",
    image: MEETUP_IMAGES.gym,
        time: "6:00 AM",
    date: "Mon, 19 Feb",
    location: "Cult.fit, Koramangala",
    host: {
        name: "Vikram", avatar: AVATARS.vikram },
    attendees: 2,
        maxAttendees: 4,
    },
    {
        id: "m5",
    title: "Badminton Doubles",
    category: "Sports",
    description: "Need 2 more for doubles. Court booked till 9 PM.",
    image: MEETUP_IMAGES.badminton,
        time: "7:00 PM",
    date: "Fri, 16 Feb",
    location: "HSR Sector 2 Court",
    host: {
        name: "Priya", avatar: AVATARS.priya },
    attendees: 2,
        maxAttendees: 4,
    },
    {
        id: "m6",
    title: "Café Hopping Walk",
    category: "Food",
    description: "Hitting 3 new cafés in Indiranagar. Slow walk, lots of talk.",
    image: MEETUP_IMAGES.cafe,
        time: "11:00 AM",
    date: "Sun, 18 Feb",
    location: "Indiranagar 100ft Rd",
    host: {
        name: "Neha", avatar: AVATARS.neha },
    attendees: 5,
        maxAttendees: 8,
    },
];

export type Group = {
    id: string;
    name: string;
    cover: string;
    members: number;
    description: string;
    location: string;
    joined?: boolean;
};

export const GROUPS: Group[] = [
    {
        id: "g1", name: "Koramangala Football Club", cover: GROUP_IMAGES.football, members: 1248, description: "Weekly games + tournaments.", location: "Koramangala, Bengaluru", joined: true },
  {
            id: "g2", name: "Bandra Foodies", cover: GROUP_IMAGES.foodies, members: 3421, description: "New spots, hidden gems, honest reviews.", location: "Bandra, Mumbai", joined: true },
  {
                id: "g3", name: "Delhi Coders Hub", cover: GROUP_IMAGES.coders, members: 892, description: "Hackathons, study jams, side projects.", location: "Hauz Khas, Delhi" },
  {
                    id: "g4", name: "Pune Book Club", cover: GROUP_IMAGES.readers, members: 567, description: "Monthly meetups + book swaps.", location: "Koregaon Park, Pune" },
  { id: "g5", name: "Weekend Wanderers", cover: GROUP_IMAGES.travel, members: 2104, description: "Day trips around your city.", location: "Bengaluru" },
];

export type ChatPreview = {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    time: string;
    unread: number;
    isGroup?: boolean;
};

export const CHATS: ChatPreview[] = [
    {
        id: "c1", name: "Priya Sharma", avatar: AVATARS.priya, lastMessage: "Saturday morning works! 9 AM?", time: "2m", unread: 2 },
  {
            id: "c2", name: "Koramangala Football Club", avatar: GROUP_IMAGES.football, lastMessage: "Rohan: Court booked guys 🔥", time: "12m", unread: 5, isGroup: true },
  {
                id: "c3", name: "Aarav Mehta", avatar: AVATARS.aarav, lastMessage: "Thanks man, you saved my day!", time: "1h", unread: 0 },
  {
                    id: "c4", name: "Bandra Foodies", avatar: GROUP_IMAGES.foodies, lastMessage: "Neha: That new sushi spot is 🔥🔥", time: "3h", unread: 0, isGroup: true },
  {
                        id: "c5", name: "Ananya Verma", avatar: AVATARS.ananya, lastMessage: "See you at the library 📚", time: "1d", unread: 0 },
  { id: "c6", name: "Vikram Singh", avatar: AVATARS.vikram, lastMessage: "Gym at 6 tomorrow?", time: "1d", unread: 0 },
];

export type Message = {
    id: string;
    text: string;
    mine: boolean;
    time: string;
    sender?: string;
};

export const MESSAGES: Record<string, Message[]> = {
    c1: [
        {
            id: "m1", text: "Hey! Saw your post about the café ☕", mine: false, time: "10:12" },
    {
                id: "m2", text: "Yes! It's amazing. We should go this weekend?", mine: true, time: "10:13" },
    {
                    id: "m3", text: "Definitely. Saturday morning?", mine: false, time: "10:14" },
    {
                        id: "m4", text: "9 AM works for me. Let's meet at the metro?", mine: true, time: "10:14" },
    { id: "m5", text: "Saturday morning works! 9 AM?", mine: false, time: "10:15" },
  ],
    c2: [
        {
            id: "m1", text: "Anyone up for a game tonight?", mine: false, time: "8:01", sender: "Rohan" },
    {
                id: "m2", text: "I'm in 🙋", mine: true, time: "8:02" },
    {
                    id: "m3", text: "Count me in too", mine: false, time: "8:03", sender: "Aarav" },
    { id: "m4", text: "Court booked guys 🔥", mine: false, time: "8:10", sender: "Rohan" },
  ],
};

export type Notification = {
    id: string;
    type: "like" | "comment" | "join" | "message" | "follow";
    user: { name: string; avatar: string };
    text: string;
    time: string;
    read?: boolean;
};

export const NOTIFICATIONS: Notification[] = [
    {
        id: "n1", type: "like", user: { name: "Priya", avatar: AVATARS.priya }, text: "liked your post about the café", time: "5m" },
  {
            id: "n2", type: "join", user: { name: "Rohan", avatar: AVATARS.rohan }, text: "joined your Badminton Doubles meetup", time: "1h" },
  {
                id: "n3", type: "comment", user: { name: "Ananya", avatar: AVATARS.ananya }, text: 'commented: "Same here! Friday traffic is wild"', time: "2h" },
  {
                    id: "n4", type: "message", user: { name: "Aarav", avatar: AVATARS.aarav }, text: "sent you a message", time: "3h", read: true },
  {
                        id: "n5", type: "follow", user: { name: "Vikram", avatar: AVATARS.vikram }, text: "started following you", time: "1d", read: true },
  { id: "n6", type: "like", user: { name: "Neha", avatar: AVATARS.neha }, text: "and 23 others liked your post", time: "1d", read: true },
];

export const ME = {
    name: "Kabir Rao",
  handle: "@kabir",
  bio: "Coffee enthusiast ☕ · Weekend footballer ⚽ · Indiranagar local",
  avatar: AVATARS.me,
    cover: POST_IMAGES.night,
    location: "Indiranagar, Bengaluru",
  stats: { posts: 24, meetups: 12, friends: 187 },
};
