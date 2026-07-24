const sequelize = require("../config/database");
const Manga = require("../models/Manga");

const dummyManga = [
  {
    title: "Black Clover",
    genre: "Aksi",
    views: "94rb views",
    latest_chapter: "Chapter 392",
    img: "https://cdn.myanimelist.net/images/anime/2/88336.jpg",
    update_badge: "UP 1",
    country_flag: "🇯🇵",
    is_featured: true,
  },
  {
    title: "Tsue to Tsurugi no Wistoria",
    genre: "Fantasi",
    views: "89rb views",
    latest_chapter: "Chapter 63",
    img: "https://cdn.myanimelist.net/images/anime/1281/144104.jpg",
    update_badge: null,
    country_flag: "🇯🇵",
    is_featured: false,
  },
  {
    title: "The Demon King Overrun...",
    genre: "Fantasi",
    views: "12rb views",
    latest_chapter: "Chapter 29",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop",
    update_badge: "UP 1",
    country_flag: "🇰🇷",
    is_featured: false,
  },
  {
    title: "From Goblin to Goblin God",
    genre: "Fantasi",
    views: "45rb views",
    latest_chapter: "Chapter 107",
    img: "https://images.unsplash.com/photo-1563089145-599997674d42?w=400&auto=format&fit=crop",
    update_badge: "UP 1",
    country_flag: "🇨🇳",
    is_featured: false,
  },
];

async function seedData() {
  try {
    await sequelize.sync({ force: true }); // Reset & re-create table
    await Manga.bulkCreate(dummyManga);
    console.log("Dummy data berhasil ditambahkan ke Database!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Gagal seeding data:", error);
    process.exit(1);
  }
}

seedData();
