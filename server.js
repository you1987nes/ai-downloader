const express = require("express");
const ytdl = require("@distube/ytdl-core");
const cors = require("cors");

const app = express();
app.use(cors());

// 🎬 تحميل فيديو مباشر
app.get("/download", async (req, res) => {
  try {
    const url = req.query.url;

    const info = await ytdl.getInfo(url);

    res.header(
      "Content-Disposition",
      `attachment; filename="${info.videoDetails.title}.mp4"`
    );

    ytdl(url, { quality: "18" }).pipe(res);
  } catch {
    res.send("Error downloading");
  }
});

// 🎧 تحميل MP3
app.get("/mp3", async (req, res) => {
  try {
    const url = req.query.url;

    const info = await ytdl.getInfo(url);

    res.header(
      "Content-Disposition",
      `attachment; filename="${info.videoDetails.title}.mp3"`
    );

    ytdl(url, {
      filter: "audioonly",
      quality: "highestaudio"
    }).pipe(res);
  } catch {
    res.send("Error MP3");
  }
});

app.listen(process.env.PORT || 3000);
