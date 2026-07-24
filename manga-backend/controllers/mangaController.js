const Manga = require("../models/Manga");
const { Op } = require("sequelize");

exports.getHeroManga = async (req, res) => {
  try {
    const manga = await Manga.findOne({ where: { is_featured: true } });
    return res.status(200).json(manga);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal mengambil data Hero", error: error.message });
  }
};

exports.getLatestManga = async (req, res) => {
  try {
    const mangas = await Manga.findAll({
      limit: 4,
      order: [["updatedAt", "DESC"]],
    });
    return res.status(200).json(mangas);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal mengambil data Terbaru", error: error.message });
  }
};

exports.getRankingManga = async (req, res) => {
  try {
    const mangas = await Manga.findAll({
      limit: 10,
      order: [["id", "ASC"]],
    });
    return res.status(200).json(mangas);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal mengambil data Ranking", error: error.message });
  }
};

exports.searchManga = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res
        .status(400)
        .json({ message: "Query pencarian 'q' tidak boleh kosong" });
    }
    const mangas = await Manga.findAll({
      where: {
        title: {
          [Op.like]: `%${q}%`,
        },
      },
    });
    return res.status(200).json(mangas);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal mencari komik", error: error.message });
  }
};

exports.getAllManga = async (req, res) => {
  try {
    const mangas = await Manga.findAll();
    return res.status(200).json(mangas);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal mengambil semua data", error: error.message });
  }
};

exports.getMangaById = async (req, res) => {
  try {
    const manga = await Manga.findByPk(req.params.id);
    if (!manga)
      return res.status(404).json({ message: "Komik tidak ditemukan" });
    return res.status(200).json(manga);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal mengambil detail komik", error: error.message });
  }
};

exports.createManga = async (req, res) => {
  try {
    const {
      title,
      genre,
      views,
      latest_chapter,
      img,
      update_badge,
      country_flag,
      is_featured,
    } = req.body;

    if (!title || !genre || !latest_chapter || !img) {
      return res.status(400).json({
        message: "Field title, genre, latest_chapter, dan img wajib diisi!",
      });
    }

    const newManga = await Manga.create({
      title,
      genre,
      views: views || "0 views",
      latest_chapter,
      img,
      update_badge: update_badge || null,
      country_flag: country_flag || "🇯🇵",
      is_featured: is_featured || false,
    });

    return res
      .status(201)
      .json({ message: "Komik berhasil ditambahkan", data: newManga });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal menambahkan komik", error: error.message });
  }
};

exports.updateManga = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Manga.update(req.body, { where: { id } });

    if (!updated)
      return res.status(404).json({
        message: "Komik tidak ditemukan atau tidak ada perubahan data",
      });

    return res.status(200).json({ message: "Komik berhasil diperbarui" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal memperbarui komik", error: error.message });
  }
};

exports.deleteManga = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Manga.destroy({ where: { id } });

    if (!deleted)
      return res.status(404).json({ message: "Komik tidak ditemukan" });

    return res.status(200).json({ message: "Komik berhasil dihapus" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Gagal menghapus komik", error: error.message });
  }
};
