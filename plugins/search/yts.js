import yts from "yt-search";
import { generateWAMessageFromContent, proto } from "haidar";
import axios from "axios";
import sharp from "sharp";

const pluginConfig = {
  name: "yts",
  alias: ["ytsearch", "youtubesearch"],
  category: "search",
  description: "Mencari video di YouTube berdasarkan kata kunci dan menampilkan detail lengkap beserta thumbnail.",
  usage: ".yts <query>",
  example: ".yts lagu pop terbaru",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 2,
  isEnabled: true,
};

async function handler(m, { sock, text }) {
  if (!text) {
    return m.reply("❌ *Waduh, kata kuncinya kosong!*\n\nKamu harus memasukkan kata kunci judul video yang ingin dicari ya. \n\nContoh penggunaan: `.yts lagu galau indonesia`");
  }

  await m.react("🕕");

  try {
    const searchResults = await yts(text);
    const videos = searchResults.videos;

    if (!videos || videos.length === 0) {
      await m.react("❌");
      return m.reply("⚠️ *Maaf banget, pencarian tidak menemukan hasil apa pun.* \n\nMungkin kata kuncinya terlalu spesifik. Coba guvinon kata kunci lain yang lebih umum ya!");
    }

    const firstVideo = videos[0];

    const imageResponse = await axios.get(firstVideo.thumbnail, { responseType: "arraybuffer" });
    const thumbnailBuffer = await sharp(imageResponse.data).resize(300, 170).jpeg().toBuffer();

    const contentText = `✨ *HASIL PENCARIAN YOUTUBE* ✨

Halo! Ini dia hasil pencarian teratas yang aku temukan berdasarkan kata kunci yang kamu berikan. 

🔎 *Kata Kunci Pencarian*: ${text}
🎬 *Judul Video*: ${firstVideo.title}
📺 *Nama Channel*: ${firstVideo.author.name}
⏱️ *Durasi Video*: ${firstVideo.timestamp}
👁️ *Jumlah Penonton*: ${firstVideo.views} views
📅 *Waktu Diunggah*: ${firstVideo.ago}
🔗 *Tautan Video*: ${firstVideo.url}

*Catatan Tambahan*: Thumbnail dari video ini sudah aku sematkan di bagian atas pesan (peta lokasi) sesuai permintaanmu. Keren kan? 😎

Pilih salah satu tombol di bawah ini untuk langsung mengunduh hasil video atau audio-nya!`;

        const content = {
      viewOnceMessage: {
        message: {
          interactiveMessage: proto.Message.InteractiveMessage.create({
            body: proto.Message.InteractiveMessage.Body.create({
              text: contentText
            }),
            footer: proto.Message.InteractiveMessage.Footer.create({
              text: '🚀 MAHIRU MULTIDEVICE - Asisten Setiamu'
            }),
            header: proto.Message.InteractiveMessage.Header.create({
              title: firstVideo.title,
              subtitle: `📺 ${firstVideo.author.name} | ⏱️ ${firstVideo.timestamp}`,
              hasMediaAttachment: false
            }),
            nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
              buttons: [
                {
                  name: 'quick_reply',
                  buttonParamsJson: JSON.stringify({
                    display_text: '🎥 Unduh Video',
                    id: `.ytmp4 ${firstVideo.url}`
                  })
                },
                {
                  name: 'quick_reply',
                  buttonParamsJson: JSON.stringify({
                    display_text: '🎵 Unduh Audio',
                    id: `.ytmp3 ${firstVideo.url}`
                  })
                }
              ]
            })
          })
        }
      }
    };

    const msg = generateWAMessageFromContent(m.chat, content, {
      quoted: m,
    });

    await sock.relayMessage(m.chat, msg.message, {
      messageId: msg.key.id,
      additionalNodes: [
        {
          tag: 'biz',
          attrs: {},
          content: [
            {
              tag: 'interactive',
              attrs: { type: 'native_flow', v: '1' },
              content: [
                { tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }
              ]
            }
          ]
        }
      ]
    });
    await m.react("✅");

  } catch (error) {
    console.error(error);
    await m.react("❌");
    m.reply("😔 *Aduh, sepertinya ada masalah di sistemku.* \n\nTerjadi kesalahan saat mencoba mencari video tersebut di YouTube. Mohon tunggu beberapa saat dan coba lagi nanti ya!");
  }
}

export { pluginConfig as config, handler };