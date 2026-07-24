const express = require("express");
const router = express.Router();
const mangaController = require("../controllers/mangaController");

router.get("/hero", mangaController.getHeroManga);
router.get("/latest", mangaController.getLatestManga);
router.get("/rankings", mangaController.getRankingManga);
router.get("/search", mangaController.searchManga);

router.get("/", mangaController.getAllManga);
router.get("/:id", mangaController.getMangaById);
router.post("/", mangaController.createManga);
router.put("/:id", mangaController.updateManga);
router.delete("/:id", mangaController.deleteManga);

module.exports = router;
