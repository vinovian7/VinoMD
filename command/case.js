const {
    BufferJSON,
    WA_DEFAULT_EPHEMERAL,
    generateWAMessageFromContent,
    proto,
    generateWAMessageContent,
    generateWAMessage,
    prepareWAMessageMedia,
    downloadContentFromMessage,
    areJidsSameUser,
    getContentType,
    delay,
  } = require('@adiwajshing/baileys'),
  fs = require('fs'),
  fetch = (...fetcher) =>
    import('node-fetch').then(({ default: fetchx }) =>
      fetchx(...fetcher)
    ),
  translate = require('@vitalets/google-translate-api'),
  util = require('util'),
  chalk = require('chalk'),
  { exec, spawn, execSync } = require('child_process'),
  axios = require('axios'),
  path = require('path'),
  { Configuration, OpenAIApi } = require('openai'),
  os = require('os'),
  toMS = require('ms'),
  ms = require('parse-ms'),
  nou = require('node-os-utils'),
  kotz = require('kotz-api')
const instagramGetUrl = require('instagram-url-direct'),
  gtts = require('node-gtts'),
  bochil = require('@bochilteam/scraper'),
  hxz = require('hxz-api'),
  yts = require('yt-search'),
  FormData = require('form-data'),
  moment = require('moment-timezone'),
  { JSDOM } = require('jsdom'),
  speed = require('performance-now'),
  { performance } = require('perf_hooks'),
  { sizeFormatter } = require('human-readable'),
  similarity = require('similarity'),
  threshold = 0.72,
  vina = {}
vina.std = 'JEDEC'
vina.decimalPlaces = 2
vina.keepTrailingZeroes = false
vina.render = (vinx, vinz) => vinx + ' ' + vinz + 'B'
let format = sizeFormatter(vina)
var dbs = []
global.dbc = dbs
const _prem = require('../lib/premium'),
  _sewa = require('../lib/sewa'),
  {
    isSetWelcome,
    addSetWelcome,
    changeSetWelcome,
    removeSetWelcome,
  } = require('../lib/setwelcome'),
  {
    isSetLeft,
    addSetLeft,
    removeSetLeft,
    changeSetLeft,
  } = require('../lib/setleft'),
  {
    getLimit,
    isLimit,
    limitAdd,
    giveLimit,
    addBalance,
    kurangBalance,
    getBalance,
    isGame,
    gameAdd,
    givegame,
    cekGLimit,
  } = require('../lib/limit'),
  {
    addResponList,
    delResponList,
    isAlreadyResponList,
    isAlreadyResponListGroup,
    sendResponList,
    updateResponList,
    getDataResponList,
  } = require('../lib/respon-list'),
  { addRespons, checkRespons, deleteRespons } = require('../lib/respon'),
  {
    isSetProses,
    addSetProses,
    removeSetProses,
    changeSetProses,
    getTextSetProses,
  } = require('../lib/setproses'),
  {
    isSetDone,
    addSetDone,
    removeSetDone,
    changeSetDone,
    getTextSetDone,
  } = require('../lib/setdone'),
  {
    isSetOpen,
    addSetOpen,
    removeSetOpen,
    changeSetOpen,
    getTextSetOpen,
  } = require('../lib/setopen'),
  {
    isSetClose,
    addSetClose,
    removeSetClose,
    changeSetClose,
    getTextSetClose,
  } = require('../lib/setclose'),
  { casinoSave, setCasino, deleteCasino } = require('../lib/casino'),
  msgFilter = require('../lib/antispam'),
  {
    generateProfilePicture,
    removeEmojis,
    smsg,
    tanggal,
    formatDate,
    getTime,
    isUrl,
    sleep,
    clockString,
    runtime,
    fetchJson,
    getBuffer,
    jsonformat,
    parseMention,
    getRandom,
    getGroupAdmins,
  } = require('../lib/myfunc'),
  { yta, ytv } = require('../lib/y2mate'),
  { goLens } = require('../lib/googlens'),
  { topUp } = require('../lib/duniagames'),
  { TelegraPh } = require('../lib/uploader'),
  { pinterest } = require('../lib/scraper'),
  { color, bgcolor } = require('../lib/color'),
  { getTextSetWelcome } = require('../lib/setwelcome'),
  { getTextSetLeft } = require('../lib/setleft'),
  afk = require('../lib/afk')
let setiker = JSON.parse(fs.readFileSync('./database/stik.json')),
  audionye = JSON.parse(fs.readFileSync('./database/vn.json')),
  imagenye = JSON.parse(fs.readFileSync('./database/image.json'))
let videonye = JSON.parse(fs.readFileSync('./database/video.json'))
let set_welcome_db = JSON.parse(fs.readFileSync('./database/set_welcome.json')),
  set_left_db = JSON.parse(fs.readFileSync('./database/set_left.json')),
  set_proses = JSON.parse(fs.readFileSync('./database/set_proses.json')),
  set_done = JSON.parse(fs.readFileSync('./database/set_done.json')),
  set_open = JSON.parse(fs.readFileSync('./database/set_open.json')),
  set_close = JSON.parse(fs.readFileSync('./database/set_close.json')),
  _afk = JSON.parse(fs.readFileSync('./database/afk.json')),
  db_respon_list = JSON.parse(fs.readFileSync('./database/list-message.json')),
  sewa = JSON.parse(fs.readFileSync('./database/sewa.json')),
  opengc = JSON.parse(fs.readFileSync('./database/opengc.json')),
  _nsfw = JSON.parse(fs.readFileSync('./database/nsfw.json')),
  pendaftar = JSON.parse(fs.readFileSync('./database/user.json')),
  mess = JSON.parse(fs.readFileSync('./command/mess.json')),
  premium = JSON.parse(fs.readFileSync('./database/premium.json')),
  balance = JSON.parse(fs.readFileSync('./database/balance.json')),
  limit = JSON.parse(fs.readFileSync('./database/limit.json'))
let glimit = JSON.parse(fs.readFileSync('./database/glimit.json')),
  antilink = JSON.parse(fs.readFileSync('./database/antilink.json')),
  antiwame = JSON.parse(fs.readFileSync('./database/antiwame.json')),
  antilink2 = JSON.parse(fs.readFileSync('./database/antilink2.json')),
  antiwame2 = JSON.parse(fs.readFileSync('./database/antiwame2.json')),
  listCmd = JSON.parse(fs.readFileSync('./database/listcmd.json')),
  _cmd = JSON.parse(fs.readFileSync('./database/command.json')),
  _cmdUser = JSON.parse(fs.readFileSync('./database/commandUser.json')),
  modsNumber = JSON.parse(fs.readFileSync('./database/modsNumber.json')),
  responDB = JSON.parse(fs.readFileSync('./database/respon.json')),
  listStore = JSON.parse(fs.readFileSync('./database/list-message.json')),
  _limit = JSON.parse(fs.readFileSync('./database/user/limit.json')),
  _buruan = JSON.parse(fs.readFileSync('./database/user/hasil_buruan.json')),
  _darahOrg = JSON.parse(fs.readFileSync('./database/user/darah.json')),
  openaipc = JSON.parse(fs.readFileSync('./database/openaipc.json')),
  openaigc = JSON.parse(fs.readFileSync('./database/openaigc.json'))
const _petualang = JSON.parse(
    fs.readFileSync('./database/user/inventory.json')
  ),
  {
    addInventoriDarah,
    cekDuluJoinAdaApaKagaDiJson,
    addDarah,
    kurangDarah,
    getDarah,
  } = require('../database/user/darah.js'),
  { cekInventoryAdaAtauGak } = require('../database/user/alat_tukar.js'),
  {
    addInventoriMonay,
    cekDuluJoinAdaApaKagaMonaynyaDiJson,
    addMonay,
    kurangMonay,
    getMonay,
  } = require('../database/user/monay.js'),
  {
    addInventoriLimit,
    cekDuluJoinAdaApaKagaLimitnyaDiJson,
    addLimit,
    kurangLimit,
  } = require('../database/user/limit.js'),
  {
    cekDuluHasilBuruanNya,
    addInventoriBuruan,
    addAyam,
    addKelinci,
    addDomba,
    addSapi,
    addGajah,
    kurangIkan,
    kurangAyam,
    kurangKelinci,
    kurangDomba,
    kurangSapi,
    kurangGajah,
    getIkan,
    getAyam,
    getKelinci,
    getDomba,
    getSapi,
    getGajah,
  } = require('../database/user/buruan.js')
const {
  getLevelingXp,
  getLevelingLevel,
  getLevelingId,
  addLevelingXp,
  addLevelingLevel,
  addLevelingId,
  addATM,
  addKoinUser,
  checkATMuser,
  addIkan,
  getMancingIkan,
  getMancingId,
  addMancingId,
  jualIkan,
  addPlanet,
  getBertualangPlanet,
  getPlaneId,
  addPlaneId,
  jualbahankimia,
  addCoal,
  getMiningcoal,
  getMiningId,
  addMiningId,
  jualcoal,
  addStone,
  getMiningstone,
  getBatuId,
  addBatuId,
  jualstone,
  addOre,
  getMiningore,
  getOreId,
  addOreId,
  jualore,
  addIngot,
  getMiningingot,
  getIngotId,
  addIngotId,
  jualingot,
  addKayu,
  getNebangKayu,
  getNebangId,
  addNebangId,
  jualKayu,
  checkPetualangUser,
  addInventori,
  sellBesi,
  addDm,
  sellDm,
  getDm,
  sellEmas,
  addFish,
  sellFish,
  getFish,
  addBesi,
  addEmas,
  addEmerald,
  addUmpan,
  addPotion,
  kurangBesi,
  kurangEmas,
  kurangEmerald,
  kurangUmpan,
  kurangPotion,
  getBesi,
  getEmas,
  getEmerald,
  getUmpan,
  getPotion,
} = require('../database/user/rpg.js')
let DarahAwal = 100
const ikan = ['\uD83D\uDC1F', '\uD83D\uDC20', '\uD83D\uDC21'],
  enter = '\n'
let tictactoe = [],
  kuis = []
const kuismath = {},
  _family100 = {},
  tebakgambar = {},
  tebakkata = {},
  tebakbendera = {},
  siapaaku = {},
  tebakkalimat = {},
  caklontong = {},
  susunkata = {},
  tekateki = {},
  tebakkabupaten = {},
  tebakkimia = {},
  tebaklirik = {},
  tebaktebakan = {}
setInterval(function () {
  var wkt = new Date().toLocaleTimeString('en-US', {
    timeZone: 'Asia/Jakarta',
  })
  var wktx = wkt.split(':')[0] < 10 ? '0' + wkt : wkt
  if (wktx === '12:00:00 AM') {
    limit = []
    fs.writeFileSync('./database/limit.json', JSON.stringify(limit))
    glimit = []
    fs.writeFileSync('./database/glimit.json', JSON.stringify(glimit))
    console.log('Limit Sudah Di Reset!')
  }
}, 1000)
async function checkBandwidth() {
  let qwertx = 0,
    qwerty = 0
  for (let qwertz of await require('node-os-utils').netstat.stats()) {
    qwertx += parseInt(qwertz.inputBytes)
    qwerty += parseInt(qwertz.outputBytes)
  }
  return {
    download: format(qwertx),
    upload: format(qwerty),
  }
}
moment.tz.setDefault('Asia/Jakarta').locale('id')
module.exports = haruka = async (
  buffery,
  bufferx,
  bufferz,
  buffera,
  bufferb,
  bufferc,
  bufferd,
  buffere,
  bufferf,
  bufferg,
  bufferh,
  bufferi,
  bufferj,
  bufferk,
  bufferl,
  bufferm
) => {
  try {
    var vinol =
        bufferx.mtype === 'conversation'
          ? bufferx.message.conversation
          : bufferx.mtype == 'imageMessage'
          ? bufferx.message.imageMessage.caption
          : bufferx.mtype == 'videoMessage'
          ? bufferx.message.videoMessage.caption
          : bufferx.mtype == 'extendedTextMessage'
          ? bufferx.message.extendedTextMessage.text
          : bufferx.mtype == 'buttonsResponseMessage'
          ? bufferx.message.buttonsResponseMessage.selectedButtonId
          : bufferx.mtype == 'listResponseMessage'
          ? bufferx.message.listResponseMessage.singleSelectReply
              .selectedRowId
          : bufferx.mtype == 'templateButtonReplyMessage'
          ? bufferx.message.templateButtonReplyMessage.selectedId
          : bufferx.mtype == 'messageContextInfo'
          ? bufferx.message.buttonsResponseMessage?.selectedButtonId ||
            bufferx.message.listResponseMessage?.singleSelectReply
              .selectedRowId ||
            bufferx.text
          : '',
      qwerta = typeof bufferx.text == 'string' ? bufferx.text : ''
    const qwertb = JSON.stringify(buffera.message),
      qwertc = Object.keys(buffera.message)[0]
    if (bufferx && qwertc == 'protocolMessage') {
      buffery.ev.emit('message.delete', bufferx.message.protocolMessage.key)
    }
    const qwertd = /^[°•π÷×¶∆£¢€¥®™�✓_=|~!?#/$%^&.+-,\\\©^]/.test(vinol),
      _0x488eb4 = qwertd ? qwerta[0] : '',
      _0x50aa9b = qwertd
        ? vinol.slice(1).trim().split(' ').shift().toLowerCase()
        : '',
      _0x1368c9 = vinol.trim().split(/ +/).slice(1),
      _0x4d3cde = bufferx.pushName || 'No Name',
      _0x4261cd = await buffery.decodeJid(buffery.user.id),
      {
        ownerNumber: _0x3d6c4d,
        ownerName: _0x438dc7,
        botName: _0x4b7d6e,
        footer: _0x4220cf,
        pathimg: _0x4954db,
        gamewaktu: _0x162873,
        limitCount: _0x1ebfe6,
      } = bufferc,
      _0x1a31d4 = [_0x4261cd, ..._0x3d6c4d]
        .map(
          (_0x2bd7c9) => _0x2bd7c9.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        )
        .includes(bufferx.sender),
      _0x49737c = bufferx.sender == _0x4261cd ? true : false,
      _0x4eeed5 = (q = _0x1368c9.join(' ')),
      _0x4f0491 = bufferx.quoted ? bufferx.quoted : bufferx,
      _0x11ccef = (_0x4f0491.msg || _0x4f0491).mimetype || '',
      _0x4ca99f = /image|video|sticker|audio/.test(_0x11ccef),
      { allMenu: _0x1bd9e8, donate: _0x43827c } = require('./help')
    let _0x5b50fe = '' + _0x4220cf
    const _0x5ab0e8 = moment(Date.now())
        .tz('Asia/Jakarta')
        .locale('id')
        .format('HH:mm:ss z'),
      _0x4b9087 = moment().format('HH:mm:ss z')
    let _0x37cdc4 = moment(Date.now())
      .tz('Asia/Jakarta')
      .locale('id')
      .format('a')
    var _0x425654 =
      _0x37cdc4 == 'pagi'
        ? _0x37cdc4 + '\uD83C\uDF1D'
        : _0x37cdc4 == 'siang'
        ? _0x37cdc4 + '\uD83C\uDF1E'
        : _0x37cdc4 == 'sore'
        ? _0x37cdc4 + '\uD83C\uDF1D'
        : _0x37cdc4 + '\uD83C\uDF1A'
    const _0x35b973 = _0x425654.charAt(0).toUpperCase() + _0x425654.slice(1),
      _0xaf1a36 = bufferx.isGroup
        ? await buffery.groupMetadata(bufferx.chat).catch((_0x22c678) => {})
        : '',
      _0x2312c6 = bufferx.isGroup ? _0xaf1a36.subject : '',
      _0x13f6f4 = bufferx.isGroup ? _0xaf1a36.participants : '',
      _0x3698c0 = bufferx.isGroup ? await _0xaf1a36.participants : '',
      _0x148af3 = bufferx.isGroup ? await getGroupAdmins(_0x3698c0) : '',
      _0x5b5978 = bufferx.isGroup ? _0x148af3.includes(_0x4261cd) : false,
      _0x28c746 = bufferx.isGroup
        ? _0x148af3.includes(bufferx.sender)
        : false,
      _0x30b06f = pendaftar.includes(bufferx.sender),
      _0x193c25 = checkPetualangUser(bufferx.sender),
      _0x220fef = _0x1a31d4
        ? true
        : _prem.checkPremiumUser(bufferx.sender, premium),
      _0x130d4d = _sewa.checkSewaGroup(bufferx.chat, sewa),
      _0x754c5f = antilink.includes(bufferx.chat) ? true : false,
      _0x147608 = antilink2.includes(bufferx.chat) ? true : false,
      _0x1aa2a4 = bufferl.includes(bufferx.chat) ? true : false,
      _0x1b21b9 = bufferm.includes(bufferx.chat) ? true : false,
      _0x169f42 = openaigc.includes(bufferx.chat) ? true : false,
      _0x2d66dd = openaipc.includes(_0x4261cd) ? true : false,
      _0x52b9bf = bufferj.includes(bufferx.chat) ? true : false,
      _0x27334b = bufferk.includes(bufferx.chat) ? true : false,
      _0x3796db = afk.checkAfkUser(bufferx.sender, _afk),
      _0x3f6ba9 = _nsfw.includes(bufferx.chat) ? true : false,
      _0x21e4ee = antiwame.includes(bufferx.chat) ? true : false,
      _0x21dbff = antiwame2.includes(bufferx.chat) ? true : false,
      _0x28c67e = bufferc.gcount,
      _0x32c3ae = _0x220fef ? _0x28c67e.prem : _0x28c67e.user
    let _0x17c411 = speed(),
      _0x1efa6d = speed() - _0x17c411
    const _0x579391 = { remoteJid: '6283136505591-1614953337@g.us' }
    const _0x114be9 = {
        participant: '0@s.whatsapp.net',
        ...(bufferx.chat ? _0x579391 : {}),
      },
      _0x24ffc0 = {
        key: _0x114be9,
        message: {
          contactMessage: {
            displayName: '' + _0x4d3cde,
            vcard:
              'BEGIN:VCARD\nVERSION:3.0\nN:XL;' +
              _0x4d3cde +
              ',;;;\nFN:' +
              _0x4d3cde +
              ',\nitem1.TEL;waid=' +
              bufferx.sender.split('@')[0] +
              ':' +
              bufferx.sender.split('@')[0] +
              '\nitem1.X-ABLabel:Ponsel\nEND:VCARD',
            jpegThumbnail: _0x4954db,
            thumbnail: _0x4954db,
            sendEphemeral: true,
          },
        },
      },
      _0x51e6bb = { remoteJid: 'status@broadcast' }
    const _0x105017 = {
        participant: '0@s.whatsapp.net',
        ...(bufferx.chat ? _0x51e6bb : {}),
      },
      _0x4d060f = {
        key: _0x105017,
        message: {
          contactMessage: {
            displayName: '' + _0x4d3cde,
            vcard:
              'BEGIN:VCARD\nVERSION:3.0\nN:XL;' +
              _0x4d3cde +
              ',;;;\nFN:' +
              _0x4d3cde +
              ',\nitem1.TEL;waid=' +
              bufferx.sender.split('@')[0] +
              ':' +
              bufferx.sender.split('@')[0] +
              '\nitem1.X-ABLabel:Ponsel\nEND:VCARD',
            jpegThumbnail: _0x4954db,
            thumbnail: _0x4954db,
            sendEphemeral: true,
          },
        },
      },
      _0x1f2533 = await cekDuluJoinAdaApaKagaDiJson(bufferx.sender),
      _0xaf9f64 = await getDarah(bufferx.sender),
      _0x15ccae = await getUmpan(bufferx.sender),
      _0x1bec5f = await getPotion(bufferx.sender),
      _0x40200e = await getIkan(bufferx.sender),
      _0x5b8a3a = await getAyam(bufferx.sender),
      _0x49cd8f = await getKelinci(bufferx.sender),
      _0x3c150b = await getDomba(bufferx.sender),
      _0x5ef80c = await getSapi(bufferx.sender),
      _0x5a6e48 = await getGajah(bufferx.sender),
      _0x21b8da = await getMonay(bufferx.sender),
      _0x5c55ec = await getBesi(bufferx.sender),
      _0x3f4914 = await getEmas(bufferx.sender),
      _0x35895b = await getEmerald(bufferx.sender),
      _0x4bffbf = await cekInventoryAdaAtauGak(bufferx.sender),
      _0x59c810 = await cekDuluHasilBuruanNya(bufferx.sender),
      _0x26b96c = await cekDuluJoinAdaApaKagaLimitnyaDiJson(bufferx.sender),
      _0x410289 = await cekDuluJoinAdaApaKagaMonaynyaDiJson(bufferx.sender),
      _0xf12852 = {
        id: bufferx.key.id,
        m: bufferx,
      }
    dbs.push(_0xf12852)
    const _0x4fd82e = (_0x16b700) => {
        return buffery.sendMessage(
          bufferx.chat,
          {
            text: _0x16b700,
            mentions: parseMention(_0x16b700),
          },
          { quoted: bufferx }
        )
      },
      _0x40c1f9 = (_0x1b0933) => {
        return Math.floor(_0x1b0933)
      }
    if (!_0x193c25) {
      reqXp = 5000 * (Math.pow(2, getLevelingLevel(bufferx.sender)) - 1)
      await _petualang.push(bufferx.sender)
      await addInventoriDarah(bufferx.sender, DarahAwal)
      await addInventori(bufferx.sender)
      await addInventoriBuruan(bufferx.sender)
      await fs.writeFileSync(
        './database/user/inventory.json',
        JSON.stringify(_petualang)
      )
      await addLevelingId(bufferx.sender)
      console.log(_0x4d3cde + ' telah di tambahkan ke rpg games')
    }
    function _0x24cc2f(_0x34d523, _0x316dda) {
      let _0x28f651 = new Date(
          _0x34d523 + ' ' + _0x316dda + ', 2023 00:00:00'
        ).getTime(),
        _0x429e68 = Date.now(),
        _0x3580cb = _0x28f651 - _0x429e68,
        _0x37bf4b = Math.floor(_0x3580cb / 86400000),
        _0x522c24 = Math.floor((_0x3580cb % 86400000) / 3600000),
        _0x54a740 = Math.floor((_0x3580cb % 3600000) / 60000),
        _0x14b6b = Math.floor((_0x3580cb % 60000) / 1000)
      return (
        _0x37bf4b +
        'Hari ' +
        _0x522c24 +
        'Jam ' +
        _0x54a740 +
        'Menit ' +
        _0x14b6b +
        'Detik'
      )
    }
    const _0x566458 = (_0x4e562c) => {
      let _0x551ab8 = new RegExp(
        /(?:[\u2700-\u27bf]|(?:\ud83c[\udde6-\uddff]){2}|[\ud800-\udbff][\udc00-\udfff]|[\u0023-\u0039]\ufe0f?\u20e3|\u3299|\u3297|\u303d|\u3030|\u24c2|\ud83c[\udd70-\udd71]|\ud83c[\udd7e-\udd7f]|\ud83c\udd8e|\ud83c[\udd91-\udd9a]|\ud83c[\udde6-\uddff]|\ud83c[\ude01-\ude02]|\ud83c\ude1a|\ud83c\ude2f|\ud83c[\ude32-\ude3a]|\ud83c[\ude50-\ude51]|\u203c|\u2049|[\u25aa-\u25ab]|\u25b6|\u25c0|[\u25fb-\u25fe]|\u00a9|\u00ae|\u2122|\u2139|\ud83c\udc04|[\u2600-\u26FF]|\u2b05|\u2b06|\u2b07|\u2b1b|\u2b1c|\u2b50|\u2b55|\u231a|\u231b|\u2328|\u23cf|[\u23e9-\u23f3]|[\u23f8-\u23fa]|\ud83c\udccf|\u2934|\u2935|[\u2190-\u21ff])/g,
        'gi'
      )
      return _0x4e562c.match(_0x551ab8)
    }
    async function _0x236cf2(_0x4439e5) {
      return _0x4439e5[Math.floor(Math.random() * _0x4439e5.length)]
    }
    async function _0x5bbf62(_0x835e92) {
      try {
        let _0x55f2b4 = await buffery.groupMetadata(_0x835e92)
        return _0x55f2b4.subject
      } catch (_0x12eea2) {
        return '-'
      }
    }
    function _0x49bbb2(_0x1c9da5, _0x3e9f7e = null) {
      if (_0x3e9f7e !== null) {
        return (
          (_0x1c9da5 = Math.ceil(_0x1c9da5)),
          (_0x3e9f7e = Math.floor(_0x3e9f7e)),
          Math.floor(Math.random() * (_0x3e9f7e - _0x1c9da5 + 1)) + _0x1c9da5
        )
      } else {
        return Math.floor(Math.random() * _0x1c9da5) + 1
      }
    }
    try {
      let _0x122e78 = db.data.chats[bufferx.chat]
      if (typeof _0x122e78 !== 'object') {
        db.data.chats[bufferx.chat] = {}
      }
      if (_0x122e78) {
        if (!('goodbye' in _0x122e78)) {
          _0x122e78.goodbye = bufferc.auto_leaveMsg
        }
        if (!('welcome' in _0x122e78)) {
          _0x122e78.welcome = bufferc.auto_welcomeMsg
        }
      } else {
        db.data.chats[bufferx.chat] = {
          goodbye: bufferc.auto_leaveMsg,
          welcome: bufferc.auto_welcomeMsg,
        }
      }
    } catch (_0x216f37) {
      console.log(_0x216f37)
    }
    if (!buffery.public) {
      if (!bufferx.key.fromMe) {
        return
      }
    }
    if (bufferx.isGroup) {
      const _0x1b1589 = await getMancingIkan(bufferx.sender),
        _0x2e2d8f = await getMancingId(bufferx.sender)
      if (_0x1b1589 === undefined && _0x2e2d8f === undefined) {
        await addMancingId(bufferx.sender)
      }
    }
    if (bufferx.isGroup) {
      const _0x35c8fe = await getBertualangPlanet(bufferx.sender),
        _0x121a72 = await getPlaneId(bufferx.sender)
      if (_0x35c8fe === undefined && _0x121a72 === undefined) {
        await addPlaneId(bufferx.sender)
      }
    }
    if (bufferx.isGroup) {
      const _0x902d8a = await getMiningcoal(bufferx.sender),
        _0x2b5c4c = await getMiningId(bufferx.sender)
      if (_0x902d8a === undefined && _0x2b5c4c === undefined) {
        await addMiningId(bufferx.sender)
      }
    }
    if (bufferx.isGroup) {
      const _0x4dbeec = await getMiningstone(bufferx.sender),
        _0x69407 = await getBatuId(bufferx.sender)
      if (_0x4dbeec === undefined && _0x69407 === undefined) {
        await addBatuId(bufferx.sender)
      }
    }
    if (bufferx.isGroup) {
      const _0x6d8f9c = await getMiningore(bufferx.sender),
        _0x17da45 = await getOreId(bufferx.sender)
      if (_0x6d8f9c === undefined && _0x17da45 === undefined) {
        await addOreId(bufferx.sender)
      }
    }
    if (bufferx.isGroup) {
      const _0x280e7f = await getMiningingot(bufferx.sender),
        _0x284edf = await getIngotId(bufferx.sender)
      if (_0x280e7f === undefined && _0x284edf === undefined) {
        await addIngotId(bufferx.sender)
      }
    }
    if (bufferx.isGroup) {
      const _0x3f2714 = await getNebangKayu(bufferx.sender),
        _0x4c1b59 = await getNebangId(bufferx.sender)
      if (_0x3f2714 === undefined && _0x4c1b59 === undefined) {
        await addNebangId(bufferx.sender)
      }
    }
    if (bufferx.isGroup) {
      const _0x72370d = await checkATMuser(bufferx.sender)
      try {
        if (_0x72370d === undefined) {
          await addATM(bufferx.sender)
        }
        const _0x23c275 = Math.floor(Math.random() * 10) + 90
        addKoinUser(bufferx.sender, _0x23c275)
      } catch (_0x144624) {
        console.error(_0x144624)
      }
    }
    const _0x48c7d3 = await getLevelingLevel(bufferx.sender)
    var _0x1d004a = 'Bronze 1'
    if (_0x48c7d3 <= 2) {
      _0x1d004a = 'Bronze 1'
    } else {
      if (_0x48c7d3 <= 10) {
        _0x1d004a = 'Bronze 2'
      } else {
        if (_0x48c7d3 <= 20) {
          _0x1d004a = 'Bronze 3'
        } else {
          if (_0x48c7d3 <= 30) {
            _0x1d004a = 'Bronze 4'
          } else {
            if (_0x48c7d3 <= 40) {
              _0x1d004a = 'Bronze 5'
            } else {
              if (_0x48c7d3 <= 70) {
                _0x1d004a = 'Silver 1'
              } else {
                if (_0x48c7d3 <= 85) {
                  _0x1d004a = 'Silver 2'
                } else {
                  if (_0x48c7d3 <= 95) {
                    _0x1d004a = 'Silver 3'
                  } else {
                    if (_0x48c7d3 <= 105) {
                      _0x1d004a = 'Silver 4'
                    } else {
                      if (_0x48c7d3 <= 125) {
                        _0x1d004a = 'Silver 5'
                      } else {
                        if (_0x48c7d3 <= 150) {
                          _0x1d004a = 'Gold 1'
                        } else {
                          if (_0x48c7d3 <= 170) {
                            _0x1d004a = 'Gold 2'
                          } else {
                            if (_0x48c7d3 <= 190) {
                              _0x1d004a = 'Gold 3'
                            } else {
                              if (_0x48c7d3 <= 210) {
                                _0x1d004a = 'Gold 4'
                              } else {
                                if (_0x48c7d3 <= 230) {
                                  _0x1d004a = 'Gold 5'
                                } else {
                                  if (_0x48c7d3 <= 260) {
                                    _0x1d004a = 'Platinum 1'
                                  } else {
                                    if (_0x48c7d3 <= 290) {
                                      _0x1d004a = 'Platinum 2'
                                    } else {
                                      if (_0x48c7d3 <= 320) {
                                        _0x1d004a = 'Platinum 3'
                                      } else {
                                        if (_0x48c7d3 <= 350) {
                                          _0x1d004a = 'Platinum 4'
                                        } else {
                                          if (_0x48c7d3 <= 380) {
                                            _0x1d004a = 'Platinum 5'
                                          } else {
                                            if (_0x48c7d3 <= 410) {
                                              _0x1d004a = 'Diamond 1'
                                            } else {
                                              if (_0x48c7d3 <= 450) {
                                                _0x1d004a = 'Diamond 2'
                                              } else {
                                                if (_0x48c7d3 <= 500) {
                                                  _0x1d004a = 'Diamond 3'
                                                } else {
                                                  if (_0x48c7d3 <= 550) {
                                                    _0x1d004a = 'Diamond 4'
                                                  } else {
                                                    if (_0x48c7d3 <= 600) {
                                                      _0x1d004a = 'Diamond 5'
                                                    } else {
                                                      if (_0x48c7d3 <= 700) {
                                                        _0x1d004a = 'Master'
                                                      } else {
                                                        if (_0x48c7d3 <= 800) {
                                                          _0x1d004a =
                                                            'Master \u2729'
                                                        } else {
                                                          if (
                                                            _0x48c7d3 <= 900
                                                          ) {
                                                            _0x1d004a =
                                                              'Master \u2729\u2729'
                                                          } else {
                                                            if (
                                                              _0x48c7d3 <= 1000
                                                            ) {
                                                              _0x1d004a =
                                                                'Master \u2729\u2729\u2729'
                                                            } else {
                                                              if (
                                                                _0x48c7d3 <=
                                                                1100
                                                              ) {
                                                                _0x1d004a =
                                                                  'Master \u272F'
                                                              } else {
                                                                if (
                                                                  _0x48c7d3 <=
                                                                  1225
                                                                ) {
                                                                  _0x1d004a =
                                                                    'Master \u272F\u272F'
                                                                } else {
                                                                  if (
                                                                    _0x48c7d3 <=
                                                                    1340
                                                                  ) {
                                                                    _0x1d004a =
                                                                      'Master \u272F\u272F\u272F'
                                                                  } else {
                                                                    if (
                                                                      _0x48c7d3 <=
                                                                      1400
                                                                    ) {
                                                                      _0x1d004a =
                                                                        'GrandMaster'
                                                                    } else {
                                                                      if (
                                                                        _0x48c7d3 <=
                                                                        1555
                                                                      ) {
                                                                        _0x1d004a =
                                                                          'GrandMaster \u2729'
                                                                      } else {
                                                                        if (
                                                                          _0x48c7d3 <=
                                                                          1660
                                                                        ) {
                                                                          _0x1d004a =
                                                                            'GrandMaster \u2729\u2729'
                                                                        } else {
                                                                          if (
                                                                            _0x48c7d3 <=
                                                                            1710
                                                                          ) {
                                                                            _0x1d004a =
                                                                              'GrandMaster \u2729\u2729\u2729'
                                                                          } else {
                                                                            if (
                                                                              _0x48c7d3 <=
                                                                              1825
                                                                            ) {
                                                                              _0x1d004a =
                                                                                'GrandMaster \u272F'
                                                                            } else {
                                                                              if (
                                                                                _0x48c7d3 <=
                                                                                1950
                                                                              ) {
                                                                                _0x1d004a =
                                                                                  'GrandMaster \u272F\u272F'
                                                                              } else {
                                                                                if (
                                                                                  _0x48c7d3 <=
                                                                                  2000
                                                                                ) {
                                                                                  _0x1d004a =
                                                                                    'GrandMaster \u272F\u272F\u272F'
                                                                                } else {
                                                                                  if (
                                                                                    _0x48c7d3 <=
                                                                                    2220
                                                                                  ) {
                                                                                    _0x1d004a =
                                                                                      'Legends'
                                                                                  } else {
                                                                                    if (
                                                                                      _0x48c7d3 <=
                                                                                      2500
                                                                                    ) {
                                                                                      _0x1d004a =
                                                                                        'Legends 2'
                                                                                    } else {
                                                                                      if (
                                                                                        _0x48c7d3 <=
                                                                                        2700
                                                                                      ) {
                                                                                        _0x1d004a =
                                                                                          'Legends 3'
                                                                                      } else {
                                                                                        if (
                                                                                          _0x48c7d3 <=
                                                                                          2900
                                                                                        ) {
                                                                                          _0x1d004a =
                                                                                            'Legends 4'
                                                                                        } else {
                                                                                          if (
                                                                                            _0x48c7d3 <=
                                                                                            3100
                                                                                          ) {
                                                                                            _0x1d004a =
                                                                                              'Legends 5'
                                                                                          } else {
                                                                                            if (
                                                                                              _0x48c7d3 <=
                                                                                              3300
                                                                                            ) {
                                                                                              _0x1d004a =
                                                                                                'Legends 6'
                                                                                            } else {
                                                                                              if (
                                                                                                _0x48c7d3 <=
                                                                                                3600
                                                                                              ) {
                                                                                                _0x1d004a =
                                                                                                  'Legends 7'
                                                                                              } else {
                                                                                                if (
                                                                                                  _0x48c7d3 <=
                                                                                                  3900
                                                                                                ) {
                                                                                                  _0x1d004a =
                                                                                                    'Legends 8'
                                                                                                } else {
                                                                                                  if (
                                                                                                    _0x48c7d3 <=
                                                                                                    4200
                                                                                                  ) {
                                                                                                    _0x1d004a =
                                                                                                      'Legends 9'
                                                                                                  } else {
                                                                                                    if (
                                                                                                      _0x48c7d3 <=
                                                                                                      4450
                                                                                                    ) {
                                                                                                      _0x1d004a =
                                                                                                        'Legends 10'
                                                                                                    } else {
                                                                                                      if (
                                                                                                        _0x48c7d3 <=
                                                                                                        4700
                                                                                                      ) {
                                                                                                        _0x1d004a =
                                                                                                          'Legends 忍'
                                                                                                      } else {
                                                                                                        if (
                                                                                                          _0x48c7d3 <=
                                                                                                          4900
                                                                                                        ) {
                                                                                                          _0x1d004a =
                                                                                                            'Legends 忍\xB9'
                                                                                                        } else {
                                                                                                          if (
                                                                                                            _0x48c7d3 <=
                                                                                                            5100
                                                                                                          ) {
                                                                                                            _0x1d004a =
                                                                                                              'Legends 忍\xB2'
                                                                                                          } else {
                                                                                                            if (
                                                                                                              _0x48c7d3 <=
                                                                                                              5600
                                                                                                            ) {
                                                                                                              _0x1d004a =
                                                                                                                'Legends 忍\xB3'
                                                                                                            } else {
                                                                                                              if (
                                                                                                                _0x48c7d3 <=
                                                                                                                6100
                                                                                                              ) {
                                                                                                                _0x1d004a =
                                                                                                                  'Legends 忍\u2074'
                                                                                                              } else {
                                                                                                                if (
                                                                                                                  _0x48c7d3 <=
                                                                                                                  7000
                                                                                                                ) {
                                                                                                                  _0x1d004a =
                                                                                                                    'GrandLegends'
                                                                                                                } else {
                                                                                                                  if (
                                                                                                                    _0x48c7d3 <=
                                                                                                                    10000
                                                                                                                  ) {
                                                                                                                    _0x1d004a =
                                                                                                                      'GrandLegends 1'
                                                                                                                  } else {
                                                                                                                    if (
                                                                                                                      _0x48c7d3 <=
                                                                                                                      20000
                                                                                                                    ) {
                                                                                                                      _0x1d004a =
                                                                                                                        'GrandLegends 2'
                                                                                                                    } else {
                                                                                                                      if (
                                                                                                                        _0x48c7d3 <=
                                                                                                                        30000
                                                                                                                      ) {
                                                                                                                        _0x1d004a =
                                                                                                                          'GrandLegends 3'
                                                                                                                      } else {
                                                                                                                        if (
                                                                                                                          _0x48c7d3 <=
                                                                                                                          40000
                                                                                                                        ) {
                                                                                                                          _0x1d004a =
                                                                                                                            'GrandLegends 4'
                                                                                                                        } else {
                                                                                                                          if (
                                                                                                                            _0x48c7d3 <=
                                                                                                                            50000
                                                                                                                          ) {
                                                                                                                            _0x1d004a =
                                                                                                                              'GrandLegends 忍\xB9'
                                                                                                                          } else {
                                                                                                                            if (
                                                                                                                              _0x48c7d3 <=
                                                                                                                              60000
                                                                                                                            ) {
                                                                                                                              _0x1d004a =
                                                                                                                                'GrandLegends 忍\xB2'
                                                                                                                            } else {
                                                                                                                              if (
                                                                                                                                _0x48c7d3 <=
                                                                                                                                70000
                                                                                                                              ) {
                                                                                                                                _0x1d004a =
                                                                                                                                  'GrandLegends 忍\xB3'
                                                                                                                              } else {
                                                                                                                                if (
                                                                                                                                  _0x48c7d3 <=
                                                                                                                                  80000
                                                                                                                                ) {
                                                                                                                                  _0x1d004a =
                                                                                                                                    'GrandLegends 忍\u2074'
                                                                                                                                } else {
                                                                                                                                  if (
                                                                                                                                    _0x48c7d3 <=
                                                                                                                                    90000
                                                                                                                                  ) {
                                                                                                                                    _0x1d004a =
                                                                                                                                      'Pro 숒'
                                                                                                                                  } else {
                                                                                                                                    _0x48c7d3 <=
                                                                                                                                      100000 &&
                                                                                                                                      (_0x1d004a =
                                                                                                                                        'Pro \xD7 GrandLegends 숒')
                                                                                                                                  }
                                                                                                                                }
                                                                                                                              }
                                                                                                                            }
                                                                                                                          }
                                                                                                                        }
                                                                                                                      }
                                                                                                                    }
                                                                                                                  }
                                                                                                                }
                                                                                                              }
                                                                                                            }
                                                                                                          }
                                                                                                        }
                                                                                                      }
                                                                                                    }
                                                                                                  }
                                                                                                }
                                                                                              }
                                                                                            }
                                                                                          }
                                                                                        }
                                                                                      }
                                                                                    }
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    if (bufferx.message) {
      console.log(
        '\x1B[1;31m~\x1B[1;37m>',
        '[\x1B[1;32m CMD \x1B[1;37m]',
        _0x5ab0e8,
        chalk.green(qwerta.slice(0, 100) || bufferx.mtype),
        'from',
        chalk.green(_0x4d3cde),
        'in',
        chalk.green(_0x2312c6 ? _0x2312c6 : 'Private Chat'),
        'args :',
        chalk.green(_0x4eeed5.length)
      )
    }
    const _0x2c7c4c = {
      displayText: 'Instagram',
      url: '' + bufferc.instagram,
    }
    const _0x77b60e = { urlButton: _0x2c7c4c }
    const _0x3ded77 = {
      displayText: 'Group WhatsApp',
      url: '' + bufferc.gcwa,
    }
    const _0x25ddf5 = { urlButton: _0x3ded77 }
    const _0x6e861c = {
      displayText: '\uD83D\uDC64 Owner',
      id: '.owner',
    }
    const _0x5cb0fe = { quickReplyButton: _0x6e861c }
    const _0x587423 = {
      displayText: 'Donate \uD83D\uDCB0',
      id: '.donate',
    }
    const _0x48a8ef = { quickReplyButton: _0x587423 }
    const _0x4ebf54 = {
      displayText: '\u26A1 Sewa \u26A1',
      id: '.sewabot',
    }
    const _0x2d72b2 = { quickReplyButton: _0x4ebf54 }
    const _0x4fb588 = [_0x77b60e, _0x25ddf5, _0x5cb0fe, _0x48a8ef, _0x2d72b2]
    _sewa.expiredCheck(buffery, sewa)
    _prem.expiredCheck(buffery, premium)
    setInterval(() => {
      for (let _0x20067b of Object.values(opengc)) {
        if (Date.now() >= _0x20067b.time) {
          const _0x1c76fe = { text: 'Sukses, group telah dibuka' }
          const _0x3ba895 = { text: 'Error' }
          buffery
            .groupSettingUpdate(_0x20067b.id, 'not_announcement')
            .then((_0x477770) => buffery.sendMessage(_0x20067b.id, _0x1c76fe))
            .catch((_0x1b4c27) =>
              buffery.sendMessage(_0x20067b.id, _0x3ba895)
            )
          delete opengc[_0x20067b.id]
          fs.writeFileSync('./database/opengc.json', JSON.stringify(opengc))
        }
      }
    }, 1000)
    if (bufferc.autobio) {
      if (bufferc.autobio === false) {
        return
      }
      let _0x27014f = 0
      if (new Date() * 1 - _0x27014f > 1000) {
        await buffery.setStatus(
          "I'm " +
            buffery.user.name +
            ' \uD83E\uDD16 | ' +
            runtime(process.uptime()) +
            ' \u23F0 | Status : ' +
            (buffery.mode ? 'Public Mode' : 'Self Mode') +
            ' | ' +
            pendaftar.length +
            ' Users'
        )
        _0x27014f = new Date() * 1
      }
    }
    if (!_0x1a31d4 && bufferc.grupOnly && !bufferx.isGroup) {
      return
    }
    if (!_0x1a31d4 && bufferc.japriOnly && bufferx.isGroup) {
      return
    }
    var _0x1671b3 =
      bufferx.mtype == 'listResponseMessage'
        ? bufferx.message.listResponseMessage.singleSelectReply.selectedRowId
        : bufferx.mtype == 'messageContextInfo'
        ? bufferx.message.buttonsResponseMessage?.selectedButtonId ||
          bufferx.message.listResponseMessage?.singleSelectReply
            .selectedRowId ||
          bufferx.text
        : ''
    for (let _0x28d489 of setiker) {
      if (!_0x1671b3 && qwerta === _0x28d489) {
        _0x48eea9 = fs.readFileSync('./database/' + _0x28d489 + '.webp')
        const _0x9ab64 = {
          packname: bufferc.botName,
          author: bufferc.ownerName,
        }
        buffery.sendImageAsSticker(
          bufferx.chat,
          _0x48eea9,
          bufferx,
          _0x9ab64
        )
      }
    }
    for (let _0x4f2d7e of audionye) {
      !_0x1671b3 &&
        qwerta === _0x4f2d7e &&
        ((_0x48eea9 = fs.readFileSync('./database/' + _0x4f2d7e + '.mp3')),
        buffery.sendAudio(bufferx.chat, _0x48eea9, bufferx, true))
    }
    for (let _0x3f9298 of imagenye) {
      if (!_0x1671b3 && qwerta === _0x3f9298) {
        _0x48eea9 = fs.readFileSync('./database/' + _0x3f9298 + '.jpg')
        buffery.sendImage(bufferx.chat, _0x48eea9, '', bufferx)
      }
    }
    for (let _0x26cd9b of videonye) {
      if (!_0x1671b3 && qwerta === _0x26cd9b) {
        _0x48eea9 = fs.readFileSync('./database/' + _0x26cd9b + '.mp4')
        buffery.sendVideo(bufferx.chat, _0x48eea9, false, '', bufferx)
      }
    }
    async function _0x833cb5(_0x634f82, _0x25e1ad, _0xf825e) {
      var _0x2bc41e = null,
        _0x548d0b = null
      Object.keys(_0xf825e).forEach((_0x2d4c30) => {
        if (_0xf825e[_0x2d4c30].jid === _0x25e1ad) {
          _0x2bc41e = _0x2d4c30
        }
      })
      if (_0x2bc41e === null) {
        const _0x475bac = {
          nama: _0x634f82,
          count: 0,
        }
        const _0x3bb518 = {
          jid: bufferx.sender,
          db: [_0x475bac],
        }
        _0xf825e.push(_0x3bb518)
        fs.writeFileSync(
          './database/commandUser.json',
          JSON.stringify(_0xf825e, null, 2)
        )
        Object.keys(_0xf825e).forEach((_0x156531) => {
          _0xf825e[_0x156531].jid === bufferx.sender &&
            (_0x2bc41e = _0x156531)
        })
      }
      if (_0x2bc41e !== null) {
        Object.keys(_0xf825e[_0x2bc41e].db).forEach((_0x24c8de) => {
          if (_0xf825e[_0x2bc41e].db[_0x24c8de].nama === _0x634f82) {
            _0x548d0b = _0x24c8de
          }
        })
        if (_0x548d0b === null) {
          const _0x3c03ca = {
            nama: _0x634f82,
            count: 1,
          }
          _0xf825e[_0x2bc41e].db.push(_0x3c03ca)
          fs.writeFileSync(
            './database/commandUser.json',
            JSON.stringify(_0xf825e, null, 2)
          )
        } else {
          _0xf825e[_0x2bc41e].db[_0x548d0b].count += 1
          fs.writeFileSync(
            './database/commandUser.json',
            JSON.stringify(_0xf825e, null, 2)
          )
        }
      }
    }
    async function _0x504c8c(_0x978a9f, _0x24c564) {
      var _0x29694e = null
      return (
        Object.keys(_0x24c564).forEach((_0x1bc92d) => {
          if (_0x24c564[_0x1bc92d].jid === _0x978a9f) {
            _0x29694e = _0x1bc92d
          }
        }),
        _0x29694e
      )
    }
    async function _0x5ced50(_0x383b07, _0x20b2fa, _0x4c26c7) {
      _0x833cb5(_0x383b07, bufferx.sender, _cmdUser)
      var _0x2c1199 = null
      Object.keys(_0x4c26c7).forEach((_0x41b6e5) => {
        if (_0x4c26c7[_0x41b6e5].nama === _0x383b07) {
          _0x2c1199 = _0x41b6e5
        }
      })
      if (_0x2c1199 === null) {
        const _0x2a95d6 = {
          nama: _0x383b07,
          count: 1,
        }
        _0x4c26c7.push(_0x2a95d6)
        fs.writeFileSync(
          './database/command.json',
          JSON.stringify(_0x4c26c7, null, 2)
        )
      } else {
        ;(_0x4c26c7[_0x2c1199].count += 1),
          fs.writeFileSync(
            './database/command.json',
            JSON.stringify(_0x4c26c7, null, 2)
          )
      }
    }
    if (
      bufferx.isGroup &&
      isAlreadyResponList(
        bufferx.chat,
        vinol.toLowerCase(),
        db_respon_list
      )
    ) {
      var _0x3980f4 = getDataResponList(
        bufferx.chat,
        vinol.toLowerCase(),
        db_respon_list
      )
      if (_0x3980f4.isImage === false) {
        buffery.sendMessage(
          bufferx.chat,
          {
            text: sendResponList(
              bufferx.chat,
              vinol.toLowerCase(),
              db_respon_list
            ),
          },
          { quoted: bufferx }
        )
      } else {
        buffery.sendMessage(
          bufferx.chat,
          {
            image: await getBuffer(_0x3980f4.image_url),
            caption: _0x3980f4.response,
          },
          { quoted: bufferx }
        )
      }
    }
    const _0x1a7d21 = async (
      _0x369e9e,
      _0x5ab070,
      _0xa434f3,
      _0x51b2fd,
      _0x418502
    ) => {
      let _0x1788a9 = '',
        _0x437666 = await axios.head(_0x5ab070)
      _0x1788a9 = _0x437666.headers['content-type']
      if (_0x1788a9.split('/')[1] === 'gif') {
        return buffery.sendMessage(
          bufferx.chat,
          {
            video: await getBuffer(_0x5ab070),
            caption: _0xa434f3,
            gifPlayback: true,
            mentions: _0x418502 ? _0x418502 : [],
            mimetype: 'video/mp4',
          },
          { quoted: bufferx }
        )
      }
      let _0x21f0c9 = _0x1788a9.split('/')[0] + 'Message'
      if (_0x1788a9 === 'application/pdf') {
        return buffery.sendMessage(
          bufferx.chat,
          {
            document: await getBuffer(_0x5ab070),
            mimetype: 'application/pdf',
            caption: _0xa434f3,
            mentions: _0x418502 ? _0x418502 : [],
          },
          { quoted: bufferx }
        )
      }
      if (_0x1788a9.split('/')[0] === 'image') {
        return buffery.sendMessage(
          bufferx.chat,
          {
            image: await getBuffer(_0x5ab070),
            caption: _0xa434f3,
            mentions: _0x418502 ? _0x418502 : [],
          },
          { quoted: bufferx }
        )
      }
      if (_0x1788a9.split('/')[0] === 'video') {
        return buffery.sendMessage(
          bufferx.chat,
          {
            video: await getBuffer(_0x5ab070),
            caption: _0xa434f3,
            mentions: _0x418502 ? _0x418502 : [],
            mimetype: 'video/mp4',
          },
          { quoted: bufferx }
        )
      }
      if (_0x1788a9.split('/')[0] === 'audio') {
        return buffery.sendMessage(
          bufferx.chat,
          {
            audio: await getBuffer(_0x5ab070),
            caption: _0xa434f3,
            mentions: _0x418502 ? _0x418502 : [],
            mimetype: 'audio/mpeg',
          },
          { quoted: bufferx }
        )
      }
    }
    if (!bufferx.key.fromMe && bufferc.autoread) {
      const _0x17ea43 = {
        remoteJid: bufferx.chat,
        id: bufferx.key.id,
        participant: bufferx.isGroup ? bufferx.key.participant : undefined,
      }
      const _0x14f588 = _0x17ea43
      await buffery.readMessages([_0x14f588])
    }
    buffery.sendPresenceUpdate('available', bufferx.chat)
    if (qwertd && !_0x30b06f) {
      pendaftar.push(bufferx.sender)
      fs.writeFileSync(
        './database/user.json',
        JSON.stringify(pendaftar, null, 2)
      )
    }
    if (bufferx.sender.startsWith('212') && bufferc.autoblok212 === true) {
      return buffery.updateBlockStatus(bufferx.sender, 'block')
    }
    !bufferx.isGroup &&
      !bufferx.key.fromMe &&
      bufferc.autorespond &&
      !qwertd &&
      ((simi = await fetchJson(
        'https://api.simsimi.net/v2/?lc=id&cf=false&text=' + _0x50aa9b
      )),
      bufferx.reply('_' + simi.success + '_'))
    if (
      !bufferx.isGroup &&
      !bufferx.key.fromMe &&
      (_0x2d66dd || bufferc.auto_ai_japri) &&
      !qwertd
    ) {
      try {
        const _0x413214 = { apiKey: bufferc.OpenAIKey }
        const _0x47783b = new Configuration(_0x413214),
          _0x5fbe33 = new OpenAIApi(_0x47783b),
          _0xfe42b1 = {
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'user',
                content: bufferx.text,
              },
            ],
          }
        const _0x36f143 = await _0x5fbe33.createChatCompletion(_0xfe42b1)
        bufferx.reply('' + _0x36f143.data.choices[0].message.content)
      } catch (_0x4dd6a5) {
        bufferx.reply(
          'Uppsss... erorr\ncek kembali apikey openai kamu di config.json\n\nBeberapa tempat run juga tidak support openai'
        )
      }
    }
    if (
      bufferx.isGroup &&
      !bufferx.key.fromMe &&
      (_0x169f42 || bufferc.auto_ai_grup) &&
      !qwertd
    ) {
      try {
        const _0x454f10 = { apiKey: bufferc.OpenAIKey }
        const _0x298c71 = new Configuration(_0x454f10),
          _0x49ff12 = new OpenAIApi(_0x298c71),
          _0x5ab7b7 = {
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'user',
                content: bufferx.text,
              },
            ],
          }
        const _0x287f19 = await _0x49ff12.createChatCompletion(_0x5ab7b7)
        bufferx.reply('' + _0x287f19.data.choices[0].message.content)
      } catch (_0x48f700) {
        bufferx.reply(
          'Uppsss... erorr\ncek kembali apikey openai kamu di config.json\n\nBeberapa tempat run juga tidak support openai'
        )
      }
    }
    if (_0x754c5f) {
      if (qwerta.match('chat.whatsapp.com')) {
        bufferx.reply(
          '*\u300C GROUP LINK DETECTOR \u300D*\n\nSepertinya kamu mengirimkan link grup, maaf kamu akan di kick'
        )
        if (!_0x5b5978) {
          return bufferx.reply('Anjir lupa gw bukan admin')
        }
        let _0x5dc75e =
            'https://chat.whatsapp.com/' +
            (await buffery.groupInviteCode(bufferx.chat)),
          _0x29b20b = new RegExp(_0x5dc75e, 'i'),
          _0x45f3d6 = _0x29b20b.test(bufferx.text)
        if (_0x45f3d6) {
          return bufferx.reply('Gak jadi, karena kamu ngirim link group ini')
        }
        if (_0x28c746) {
          return bufferx.reply('Gahadi,  kamu admin')
        }
        if (_0x1a31d4) {
          return bufferx.reply('Gajadi, kamu owner ku')
        }
        await buffery.sendMessage(bufferx.chat, {
          delete: {
            remoteJid: bufferx.chat,
            fromMe: false,
            id: bufferx.key.id,
            participant: bufferx.key.participant,
          },
        })
        buffery.groupParticipantsUpdate(
          bufferx.chat,
          [bufferx.sender],
          'remove'
        )
      }
    }
    if (_0x147608) {
      if (qwerta.match('chat.whatsapp.com')) {
        if (!_0x5b5978) {
          return
        }
        let _0x1389d8 =
            'https://chat.whatsapp.com/' +
            (await buffery.groupInviteCode(bufferx.chat)),
          _0x208506 = new RegExp(_0x1389d8, 'i'),
          _0x58cab7 = _0x208506.test(bufferx.text)
        if (_0x58cab7) {
          return
        }
        if (_0x28c746) {
          return
        }
        if (_0x1a31d4) {
          return
        }
        await buffery.sendMessage(bufferx.chat, {
          delete: {
            remoteJid: bufferx.chat,
            fromMe: false,
            id: bufferx.key.id,
            participant: bufferx.key.participant,
          },
        })
      }
    }
    if (
      bufferx.isGroup &&
      _0x21e4ee &&
      !_0x1a31d4 &&
      !_0x28c746 &&
      _0x5b5978
    ) {
      if (qwerta.match('wa.me')) {
        if (!_0x5b5978) {
          return bufferx.reply('Untung bot bukan admin')
        }
        bufferx.reply(
          '*\u300C NOMOR LINK DETECTOR \u300D*\n\nSepertinya kamu mengirimkan link wa.me, maaf kamu akan di kick'
        )
        await buffery.sendMessage(bufferx.chat, {
          delete: {
            remoteJid: bufferx.chat,
            fromMe: false,
            id: bufferx.key.id,
            participant: bufferx.key.participant,
          },
        })
        buffery.groupParticipantsUpdate(
          bufferx.chat,
          [bufferx.sender],
          'remove'
        )
      }
    }
    if (
      bufferx.isGroup &&
      _0x21dbff &&
      !_0x1a31d4 &&
      !_0x28c746 &&
      _0x5b5978
    ) {
      if (qwerta.match('wa.me')) {
        if (!_0x5b5978) {
          return
        }
        await buffery.sendMessage(bufferx.chat, {
          delete: {
            remoteJid: bufferx.chat,
            fromMe: false,
            id: bufferx.key.id,
            participant: bufferx.key.participant,
          },
        })
      }
    }
    if (
      _0x4ca99f &&
      bufferx.msg.fileSha256 &&
      bufferx.msg.fileSha256.toString('base64') in db.data.sticker
    ) {
      let _0x308180 =
          db.data.sticker[bufferx.msg.fileSha256.toString('base64')],
        { text: _0x10d668, mentionedJid: _0x57c6a5 } = _0x308180
      const _0x5ac7ba = {
        text: _0x10d668,
        mentions: _0x57c6a5,
      }
      let _0x45d414 = await generateWAMessage(bufferx.chat, _0x5ac7ba, {
        userJid: buffery.user.id,
        quoted: bufferx.quoted && bufferx.quoted.fakeObj,
      })
      _0x45d414.key.fromMe = areJidsSameUser(
        bufferx.sender,
        buffery.user.id
      )
      _0x45d414.key.id = bufferx.key.id
      _0x45d414.pushName = bufferx.pushName
      if (bufferx.isGroup) {
        _0x45d414.participant = bufferx.sender
      }
      let _0x3b9271 = {
        ...bufferz,
        messages: [proto.WebMessageInfo.fromObject(_0x45d414)],
        type: 'append',
      }
      buffery.ev.emit('messages.upsert', _0x3b9271)
    }
    this.game = this.game ? this.game : {}
    let _0x1aa827 = Object.values(this.game).find(
      (_0x451b45) =>
        _0x451b45.id &&
        _0x451b45.game &&
        _0x451b45.state &&
        _0x451b45.id.startsWith('tictactoe') &&
        [_0x451b45.game.playerX, _0x451b45.game.playerO].includes(
          bufferx.sender
        ) &&
        _0x451b45.state == 'PLAYING'
    )
    if (_0x1aa827) {
      let _0x21bcd6,
        _0x126b8c = false,
        _0x5966d5 = false,
        _0x13d566 = false
      if (!/^([1-9]|(me)?nyerah|surr?ender|off|skip)$/i.test(bufferx.text)) {
        return
      }
      _0x13d566 = !/^[1-9]$/.test(bufferx.text)
      if (bufferx.sender !== _0x1aa827.game.currentTurn) {
        if (!_0x13d566) {
          return true
        }
      }
      if (
        !_0x13d566 &&
        1 >
          (_0x21bcd6 = _0x1aa827.game.turn(
            bufferx.sender === _0x1aa827.game.playerO,
            parseInt(bufferx.text) - 1
          ))
      ) {
        const _0x66199 = {}
        return (
          (_0x66199['-3'] = 'Game telah berakhir'),
          (_0x66199['-2'] = 'Invalid'),
          (_0x66199['-1'] = 'Posisi Invalid'),
          (_0x66199['0'] = 'Posisi Invalid'),
          bufferx.reply(_0x66199[_0x21bcd6]),
          true
        )
      }
      if (bufferx.sender === _0x1aa827.game.winner) {
        _0x126b8c = true
      } else {
        if (_0x1aa827.game.board === 511) {
          _0x5966d5 = true
        }
      }
      let _0x2bcd27 = _0x1aa827.game.render().map((_0x4af847) => {
        const _0x229c5d = {}
        return (
          (_0x229c5d.X = '\u274C'),
          (_0x229c5d.O = '\u2B55'),
          (_0x229c5d['1'] = '1️\u20E3'),
          (_0x229c5d['2'] = '2️\u20E3'),
          (_0x229c5d['3'] = '3️\u20E3'),
          (_0x229c5d['4'] = '4️\u20E3'),
          (_0x229c5d['5'] = '5️\u20E3'),
          (_0x229c5d['6'] = '6️\u20E3'),
          (_0x229c5d['7'] = '7️\u20E3'),
          (_0x229c5d['8'] = '8️\u20E3'),
          (_0x229c5d['9'] = '9️\u20E3'),
          _0x229c5d[_0x4af847]
        )
      })
      _0x13d566 &&
        ((_0x1aa827.game['_currentTurn'] =
          bufferx.sender === _0x1aa827.game.playerX),
        (_0x126b8c = true))
      let _0x543b2a = _0x13d566
          ? _0x1aa827.game.currentTurn
          : _0x1aa827.game.winner,
        _0x46b6d2 =
          'Room ID: ' +
          _0x1aa827.id +
          '\n\n' +
          _0x2bcd27.slice(0, 3).join('') +
          '\n' +
          _0x2bcd27.slice(3, 6).join('') +
          '\n' +
          _0x2bcd27.slice(6).join('') +
          '\n\n' +
          (_0x126b8c
            ? '@' + _0x543b2a.split('@')[0] + ' Menang!'
            : _0x5966d5
            ? 'Game berakhir'
            : 'Giliran ' +
              ['\u274C', '\u2B55'][1 * _0x1aa827.game['_currentTurn']] +
              ' (@' +
              _0x1aa827.game.currentTurn.split('@')[0] +
              ')') +
          '\n\u274C: @' +
          _0x1aa827.game.playerX.split('@')[0] +
          '\n\u2B55: @' +
          _0x1aa827.game.playerO.split('@')[0] +
          '\n\nKetik *nyerah* untuk menyerah dan mengakui kekalahan'
      if (
        (_0x1aa827.game['_currentTurn'] ^ _0x13d566
          ? _0x1aa827.x
          : _0x1aa827.o) !== bufferx.chat
      ) {
        _0x1aa827[_0x1aa827.game['_currentTurn'] ^ _0x13d566 ? 'x' : 'o'] =
          bufferx.chat
      }
      if (_0x1aa827.x !== _0x1aa827.o) {
        await buffery.sendText(_0x1aa827.x, _0x46b6d2, bufferx, {
          mentions: parseMention(_0x46b6d2),
        })
      }
      await buffery.sendText(_0x1aa827.o, _0x46b6d2, bufferx, {
        mentions: parseMention(_0x46b6d2),
      })
      ;(_0x5966d5 || _0x126b8c) && delete this.game[_0x1aa827.id]
    }
    if (fs.existsSync('./database/casino/' + bufferx.chat + '.json')) {
      var _0x28e733 = setCasino('' + bufferx.chat)
      if (
        bufferx.sender == '' + _0x28e733.Y &&
        qwerta.toLowerCase() == 'n'
      ) {
        buffery.sendMessage(
          bufferx.chat,
          {
            text:
              '\u300C Game Casino Rejected \u300D\n\n\u2022 @' +
              _0x28e733.Y.split('@')[0] +
              ' Membatalkan Game',
            mentions: [_0x28e733.Y],
          },
          { quoted: bufferx }
        )
        deleteCasino(bufferx.chat)
      }
      if (
        bufferx.sender == '' + _0x28e733.Y &&
        qwerta.toLowerCase() == 'y'
      ) {
        var _0x425d73 = await _0x49bbb2(10, 20),
          _0x4144a5 = await _0x49bbb2(10, 20)
        if (_0x425d73 > _0x4144a5) {
          _0x3351b4 =
            '\uD83C\uDFB0 Casino Game \uD83D\uDCB0\n\n\u2022 @' +
            _0x28e733.Z +
            ' --> ' +
            _0x425d73 +
            ' \uD83D\uDC51\n\u2022 @' +
            _0x28e733.Y.split('@')[0] +
            ' --> ' +
            _0x4144a5 +
            ' \uD83E\uDD48\n\nPemenangnya adalah [ @' +
            _0x28e733.Z +
            ' ]\nMendapatkan: $ ' +
            _0x40c1f9(_0x28e733.nominal)
          buffery.sendMessage(
            bufferx.chat,
            {
              text: _0x3351b4,
              mentions: [_0x28e733.Z + '@s.whatsapp.net', _0x28e733.Y],
            },
            { quoted: bufferx }
          )
          await addBalance(
            _0x28e733.Z + '@s.whatsapp.net',
            _0x40c1f9(_0x28e733.nominal),
            balance
          )
          await kurangBalance(
            '' + _0x28e733.Y,
            _0x40c1f9(_0x28e733.nominal),
            balance
          )
          deleteCasino(bufferx.chat)
        } else {
          if (_0x425d73 < _0x4144a5) {
            _0x3351b4 =
              '\uD83C\uDFB0 Casino Game \uD83D\uDCB0\n\n\u2022 @' +
              _0x28e733.Z +
              ' --> ' +
              _0x425d73 +
              ' \uD83E\uDD48\n\u2022 @' +
              _0x28e733.Y.split('@')[0] +
              ' --> ' +
              _0x4144a5 +
              ' \uD83D\uDC51\n\nPemenangnya adalah [ @' +
              _0x28e733.Y.split('@')[0] +
              ' ]\nMendapatkan: $ ' +
              _0x40c1f9(_0x28e733.nominal)
            buffery.sendMessage(
              bufferx.chat,
              {
                text: _0x3351b4,
                mentions: [_0x28e733.Z + '@s.whatsapp.net', _0x28e733.Y],
              },
              { quoted: bufferx }
            )
            await addBalance(
              '' + _0x28e733.Y,
              _0x40c1f9(_0x28e733.nominal),
              balance
            )
            await kurangBalance(
              _0x28e733.Z + '@s.whatsapp.net',
              _0x40c1f9(_0x28e733.nominal),
              balance
            )
            deleteCasino(bufferx.chat)
          } else {
            if ((_0x425d73 = _0x4144a5)) {
              _0x3351b4 =
                '\uD83C\uDFB0 Casino Game \uD83D\uDCB0\n\n\u2022 @' +
                _0x28e733.Z +
                ' --> ' +
                _0x425d73 +
                ' \uD83D\uDCCD\n\u2022 @' +
                _0x28e733.Y.split('@')[0] +
                ' --> ' +
                _0x4144a5 +
                ' \uD83D\uDCCD\n\nGames Draw, Tidak Ada Pemenang'
              buffery.sendMessage(
                bufferx.chat,
                {
                  text: _0x3351b4,
                  mentions: [_0x28e733.Z + '@s.whatsapp.net', _0x28e733.Y],
                },
                { quoted: bufferx }
              )
              deleteCasino(bufferx.chat)
            }
          }
        }
      }
    }
    const _0x13617f = (_0x1693da, _0x22ad3f) => {
        return (
          '\uD83C\uDFAE ' +
          _0x1693da +
          ' \uD83C\uDFAE\n\nJawaban Benar \uD83C\uDF89\n+$' +
          _0x22ad3f +
          ' balance'
        )
      },
      _0x2c39a0 = (_0x24c6d7) => {
        return 'Waktu Habis\nJawaban:  ' + _0x24c6d7
      }
    if (kuismath.hasOwnProperty(bufferx.sender.split('@')[0]) && !qwertd) {
      kuis = true
      jawaban = kuismath[bufferx.sender.split('@')[0]][0]
      hadiah = kuismath[bufferx.sender.split('@')[0]][1]
      if (qwerta.toLowerCase() == jawaban) {
        const _0xd27a34 = {
          buttonId: '.math medium',
          buttonText: {},
          type: 1,
        }
        _0xd27a34.buttonText.displayText = 'Kuis Math'
        buffery.sendButtonText(
          bufferx.chat,
          [_0xd27a34],
          ' \uD83C\uDFAE Kuis Matematika\uD83C\uDFAE\n\nJawaban Benar \uD83C\uDF89\n\n+$' +
            hadiah +
            ' Balance' +
            '\n\nKirim perintah .math untuk bermain lagi \uD83C\uDFAE',
          _0x5b50fe,
          bufferx
        )
        await addBalance(bufferx.sender, hadiah, balance)
        delete kuismath[bufferx.sender.split('@')[0]]
      } else {
        _0x4fd82e('\u274C Jawaban salah')
      }
    }
    if ('family100' + bufferx.chat in _family100 && !qwertd) {
      kuis = true
      let _0x30d259 = _family100['family100' + bufferx.chat],
        _0x4c5fc2 = qwerta.toLowerCase().replace(/[^\w\s\-]+/, ''),
        _0x438261 = /^((me)?nyerah|surr?ender)$/i.test(bufferx.text)
      if (!_0x438261) {
        let _0x362e01 = _0x30d259.jawaban.findIndex(
          (_0x12cb62) =>
            _0x12cb62.toLowerCase().replace(/[^\w\s\-]+/, '') === _0x4c5fc2
        )
        if (_0x30d259.terjawab[_0x362e01]) {
          return true
        }
        _0x30d259.terjawab[_0x362e01] = bufferx.sender
      }
      let _0x5b9a06 =
          _0x30d259.terjawab.length ===
          _0x30d259.terjawab.filter((_0x20e7ec) => _0x20e7ec).length,
        _0x1709ed = (
          '\nJawablah Pertanyaan Berikut :\n' +
          _0x30d259.soal +
          '\n\n\nTerdapat ' +
          _0x30d259.jawaban.length +
          ' Jawaban ' +
          (_0x30d259.jawaban.find((_0x4ae8ca) => _0x4ae8ca.includes(' '))
            ? '(beberapa Jawaban Terdapat Spasi)'
            : '') +
          '\n' +
          (_0x5b9a06
            ? 'Semua Jawaban Terjawab'
            : _0x438261
            ? 'Menyerah!'
            : '') +
          '\n' +
          Array.from(_0x30d259.jawaban, (_0x5a21ad, _0x46d508) => {
            return _0x438261 || _0x30d259.terjawab[_0x46d508]
              ? (
                  '(' +
                  (_0x46d508 + 1) +
                  ') ' +
                  _0x5a21ad +
                  ' ' +
                  (_0x30d259.terjawab[_0x46d508]
                    ? '@' + _0x30d259.terjawab[_0x46d508].split('@')[0]
                    : '')
                ).trim()
              : false
          })
            .filter((_0x166403) => _0x166403)
            .join('\n') +
          '\n' +
          (_0x438261 ? '' : '')
        ).trim()
      buffery
        .sendTextWithMentions(bufferx.chat, _0x1709ed, bufferx)
        .then((_0x5bf047) => {
          return (_family100['family100' + bufferx.chat].pesan = mesg)
        })
        .catch((_0x2c8d74) => _0x2c8d74)
      if (_0x5b9a06 || _0x438261) {
        delete _family100['family100' + bufferx.chat]
      }
    }
    if (tebakgambar[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tebakgambar[bufferx.chat][0].key.id) {
        let _0x26f484 = JSON.parse(
          JSON.stringify(tebakgambar[bufferx.chat][1])
        )
        jawaban = _0x26f484.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tebakgambar[bufferx.chat][2],
            balance
          )
          const _0x472d07 = {
            buttonId: '.tebakgambar',
            buttonText: {},
            type: 1,
          }
          _0x472d07.buttonText.displayText = 'Tebak Gambar'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x472d07],
            _0x13617f('Tebak Gambar', tebakgambar[bufferx.chat][2]) +
              '\n\nKirim perintah .tebakgambar untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tebakgambar[bufferx.chat][3])
          delete tebakgambar[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .tega untuk bantuan dan .ytega untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.tega',
              'Hint',
              '.ytega',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (tebakkata[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tebakkata[bufferx.chat][0].key.id) {
        let _0x3bc1f8 = JSON.parse(JSON.stringify(tebakkata[bufferx.chat][1]))
        jawaban = _0x3bc1f8.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tebakkata[bufferx.chat][2],
            balance
          )
          const _0x3513b2 = {
            buttonId: '.tebakkata',
            buttonText: {},
            type: 1,
          }
          _0x3513b2.buttonText.displayText = 'Tebak Kata'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x3513b2],
            _0x13617f('Tebak Kata', tebakkata[bufferx.chat][2]) +
              '\n\nKirim perintah .tebakkata untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tebakkata[bufferx.chat][3])
          delete tebakkata[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .teka untuk bantuan dan .yteka untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.teka',
              'Hint',
              '.yteka',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (tebakbendera[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tebakbendera[bufferx.chat][0].key.id) {
        let _0x4f720c = JSON.parse(
          JSON.stringify(tebakbendera[bufferx.chat][1])
        )
        jawaban = _0x4f720c.name.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tebakbendera[bufferx.chat][2],
            balance
          )
          const _0x44e636 = {
            buttonId: '.tebakbendera',
            buttonText: {},
            type: 1,
          }
          _0x44e636.buttonText.displayText = 'Tebak Bendera'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x44e636],
            _0x13617f('Tebak Bendera', tebakbendera[bufferx.chat][2]) +
              '\n\nKirim perintah .tebakbendera untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tebakbendera[bufferx.chat][3])
          delete tebakbendera[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .tebe untuk bantuan dan .ytebe untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.tebe',
              'Hint',
              '.ytebe',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (caklontong[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == caklontong[bufferx.chat][0].key.id) {
        let _0xd2527 = JSON.parse(JSON.stringify(caklontong[bufferx.chat][1]))
        jawaban = _0xd2527.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            caklontong[bufferx.chat][2],
            balance
          )
          const _0x1fc9a0 = {
            buttonId: '.caklontong',
            buttonText: {},
            type: 1,
          }
          _0x1fc9a0.buttonText.displayText = 'Cak Lontong'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x1fc9a0],
            _0x13617f('Cak Lontong', caklontong[bufferx.chat][2]) +
              '\n\nKirim perintah .caklontong untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(caklontong[bufferx.chat][3])
          delete caklontong[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .telo untuk bantuan dan .ytelo untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.telo',
              'Hint',
              '.ytelo',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (susunkata[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == susunkata[bufferx.chat][0].key.id) {
        let _0xd40e34 = JSON.parse(JSON.stringify(susunkata[bufferx.chat][1]))
        jawaban = _0xd40e34.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            susunkata[bufferx.chat][2],
            balance
          )
          const _0x283401 = {
            buttonId: '.susunkata',
            buttonText: {},
            type: 1,
          }
          _0x283401.buttonText.displayText = 'Susun Kata'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x283401],
            _0x13617f('Susun Kata', susunkata[bufferx.chat][2]) +
              '\n\nKirim perintah .susunkata untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(susunkata[bufferx.chat][3])
          delete susunkata[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .tesuka untuk bantuan dan .ytesuka untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.tesuka',
              'Hint',
              '.ytesuka',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (tebakkalimat[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tebakkalimat[bufferx.chat][0].key.id) {
        let _0x91b473 = JSON.parse(
          JSON.stringify(tebakkalimat[bufferx.chat][1])
        )
        jawaban = _0x91b473.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tebakkalimat[bufferx.chat][2],
            balance
          )
          const _0x1f6345 = {
            buttonId: '.tebakkalimat',
            buttonText: {},
            type: 1,
          }
          _0x1f6345.buttonText.displayText = 'Tebak Kalimat'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x1f6345],
            _0x13617f('Tebak Kalimat', tebakkalimat[bufferx.chat][2]) +
              '\n\nKirim perintah .tebakkalimat untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tebakkalimat[bufferx.chat][3])
          delete tebakkalimat[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .tekatu untuk bantuan dan .ytekatu untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.tekatu',
              'Hint',
              '.ytekatu',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (siapaaku[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == siapaaku[bufferx.chat][0].key.id) {
        let _0x152c39 = JSON.parse(JSON.stringify(siapaaku[bufferx.chat][1]))
        jawaban = _0x152c39.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            siapaaku[bufferx.chat][2],
            balance
          )
          const _0x4c22c7 = {
            buttonId: '.tebaksiapa',
            buttonText: {},
            type: 1,
          }
          _0x4c22c7.buttonText.displayText = 'Tebak Siapa'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x4c22c7],
            _0x13617f('Tebak Siapa', siapaaku[bufferx.chat][2]) +
              '\n\nKirim perintah .tebaksiapa untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(siapaaku[bufferx.chat][3])
          delete siapaaku[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .tesi untuk bantuan dan .ytesi untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.tesi',
              'Hint',
              '.ytesi',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (tekateki[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tekateki[bufferx.chat][0].key.id) {
        let _0x23f1ca = JSON.parse(JSON.stringify(tekateki[bufferx.chat][1]))
        jawaban = _0x23f1ca.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tekateki[bufferx.chat][2],
            balance
          )
          const _0x1c23bc = {
            buttonId: '.tekateki',
            buttonText: {},
            type: 1,
          }
          _0x1c23bc.buttonText.displayText = 'Teka Teki'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x1c23bc],
            _0x13617f('Teka Teki', tekateki[bufferx.chat][2]) +
              '\n\nKirim perintah .tekateki untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tekateki[bufferx.chat][3])
          delete tekateki[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .tete untuk bantuan dan .ytete untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.tete',
              'Hint',
              '.ytete',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (tebakkimia[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tebakkimia[bufferx.chat][0].key.id) {
        let _0x284722 = JSON.parse(
          JSON.stringify(tebakkimia[bufferx.chat][1])
        )
        jawaban = _0x284722.unsur.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tebakkimia[bufferx.chat][2],
            balance
          )
          const _0x52a3b0 = {
            buttonId: '.tebakkimia',
            buttonText: {},
            type: 1,
          }
          _0x52a3b0.buttonText.displayText = 'Teka Kimia'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x52a3b0],
            _0x13617f('Teka Kimia', tebakkimia[bufferx.chat][2]) +
              '\n\nKirim perintah .tebakkimia untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tebakkimia[bufferx.chat][3])
          delete tebakkimia[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .teki untuk bantuan dan .yteki untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.teki',
              'Hint',
              '.yteki',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (tebaklirik[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tebaklirik[bufferx.chat][0].key.id) {
        let _0x4a8ce2 = JSON.parse(
          JSON.stringify(tebaklirik[bufferx.chat][1])
        )
        jawaban = _0x4a8ce2.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tebaklirik[bufferx.chat][2],
            balance
          )
          const _0x36a69e = {
            buttonId: '.tebaklirik',
            buttonText: {},
            type: 1,
          }
          _0x36a69e.buttonText.displayText = 'Teka Lirik'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x36a69e],
            _0x13617f('Teka Lirik', tebaklirik[bufferx.chat][2]) +
              '\n\nKirim perintah .tebaklirik untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tebaklirik[bufferx.chat][3])
          delete tebaklirik[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .teli untuk bantuan dan .yteli untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.teli',
              'Hint',
              '.yteli',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (tebaktebakan[bufferx.chat] && !qwertd && bufferx.quoted) {
      if (bufferx.quoted.id == tebaktebakan[bufferx.chat][0].key.id) {
        let _0x2a9372 = JSON.parse(
          JSON.stringify(tebaktebakan[bufferx.chat][1])
        )
        jawaban = _0x2a9372.jawaban.toLowerCase().trim()
        if (bufferx.text.toLowerCase() == jawaban) {
          await addBalance(
            bufferx.sender,
            tebaktebakan[bufferx.chat][2],
            balance
          )
          const _0x4fa994 = {
            buttonId: '.tebaktebakan',
            buttonText: {},
            type: 1,
          }
          _0x4fa994.buttonText.displayText = 'Teka Tebakan'
          await buffery.sendButtonText(
            bufferx.chat,
            [_0x4fa994],
            _0x13617f('Teka Tebakan', tebaktebakan[bufferx.chat][2]) +
              '\n\nKirim perintah .tebaktebakan untuk bermain lagi \uD83C\uDFAE',
            _0x5b50fe,
            bufferx
          )
          clearTimeout(tebaktebakan[bufferx.chat][3])
          delete tebaktebakan[bufferx.chat]
        } else {
          if (similarity(bufferx.text.toLowerCase(), jawaban) >= threshold) {
            _0x4fd82e('_Ya, Dikit Lagi!_')
          } else {
            buffery.send2ButMes(
              bufferx.chat,
              '\u274C Jawaban salah\n\nKirim perintah .teteb untuk bantuan dan .yteteb untuk menyerah \uD83C\uDFAE',
              _0x5b50fe,
              '.teteb',
              'Hint',
              '.yteteb',
              'Nyerah',
              bufferx
            )
          }
        }
      }
    }
    if (bufferx.isGroup && !bufferx.key.fromMe) {
      let _0x24e12f = [
        ...new Set([
          ...(bufferx.mentionedJid || []),
          ...(bufferx.quoted ? [bufferx.quoted.sender] : []),
        ]),
      ]
      for (let _0x428730 of _0x24e12f) {
        if (afk.checkAfkUser(_0x428730, _afk)) {
          let _0xf89213 = afk.getAfkId(_0x428730, _afk),
            _0x345fb8 = afk.getAfkReason(_0xf89213, _afk),
            _0x4f4dfd = Date.now() - afk.getAfkTime(_0xf89213, _afk),
            _0xd941d5 = ms(_0x4f4dfd)
          _0x4fd82e(
            'Jangan tag, dia sedang afk\n\n*Reason :* ' +
              _0x345fb8 +
              '\n*Sejak :* ' +
              _0xd941d5.hours +
              ' jam, ' +
              _0xd941d5.minutes +
              ' menit, ' +
              _0xd941d5.seconds +
              ' detik yg lalu\n'
          )
        }
      }
      if (afk.checkAfkUser(bufferx.sender, _afk)) {
        let _0x246c02 = afk.getAfkId(bufferx.sender, _afk),
          _0x1ba3e6 = afk.getAfkReason(_0x246c02, _afk),
          _0x343201 = Date.now() - afk.getAfkTime(_0x246c02, _afk),
          _0x15814c = ms(_0x343201)
        _afk.splice(afk.getAfkPosition(bufferx.sender, _afk), 1)
        fs.writeFileSync('./database/afk.json', JSON.stringify(_afk))
        buffery.sendTextWithMentions(
          bufferx.chat,
          '@' +
            bufferx.sender.split('@')[0] +
            ' telah kembali dari afk\n\n*Reason :* ' +
            _0x1ba3e6 +
            '\n*Selama :* ' +
            _0x15814c.hours +
            ' jam ' +
            _0x15814c.minutes +
            ' menit ' +
            _0x15814c.seconds +
            ' detik\n',
          bufferx
        )
      }
    }
    switch (_0x50aa9b) {
      case 'tebakgambar':
        {
          const _0x11e44a = { text: 'Soal ini belum selesai' }
          if (tebakgambar[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x11e44a, {
              quoted: tebakgambar[bufferx.chat][0],
            })
          }
          let _0x39570d = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakgambar.json'
            ),
            _0x20ebd8 = _0x39570d[Math.floor(Math.random() * _0x39570d.length)]
          console.log('Jawaban: ' + _0x20ebd8.jawaban)
          const _0x27dab8 = { url: _0x20ebd8.img }
          tebakgambar[bufferx.chat] = [
            await buffery.sendMessage(
              bufferx.chat,
              {
                image: _0x27dab8,
                caption:
                  'Silahkan Jawab Soal Di Atas Ini\n\nDeskripsi : ' +
                  _0x20ebd8.deskripsi +
                  '\nWaktu : ' +
                  (120).toFixed(2) +
                  ' detik',
              },
              { quoted: bufferx }
            ),
            _0x20ebd8,
            250,
            setTimeout(() => {
              if (tebakgambar[bufferx.chat]) {
                const _0x1d342b = {
                  buttonId: '.tebakgambar',
                  buttonText: {},
                  type: 1,
                }
                _0x1d342b.buttonText.displayText = 'Tebak Gambar'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x1d342b],
                  _0x2c39a0(_0x20ebd8.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete tebakgambar[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'tega':
        {
          if (!(bufferx.chat in tebakgambar)) {
            return
          }
          let _0x4e05df = tebakgambar[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x4e05df.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.ytega',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'ytega':
        {
          if (!(bufferx.chat in tebakgambar)) {
            return
          }
          return (
            clearTimeout(tebakgambar[bufferx.chat][3]),
            delete tebakgambar[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebakgambar',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tebakkata':
        {
          const _0x22a2ef = { text: 'Soal ini belum selesai' }
          if (tebakkata[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x22a2ef, {
              quoted: tebakkata[bufferx.chat][0],
            })
          }
          let _0x382871 = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakkata.json'
            ),
            _0xcc34b0 = _0x382871[Math.floor(Math.random() * _0x382871.length)]
          console.log('Jawaban: ' + _0xcc34b0.jawaban)
          tebakkata[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              'Silahkan Jawab Pertanyaan Berikut\n\n' +
                _0xcc34b0.soal +
                '\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0xcc34b0,
            250,
            setTimeout(() => {
              if (tebakkata[bufferx.chat]) {
                const _0x36e7c4 = {
                  buttonId: '.tebakkata',
                  buttonText: {},
                  type: 1,
                }
                _0x36e7c4.buttonText.displayText = 'Tebak Kata'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x36e7c4],
                  _0x2c39a0(_0xcc34b0.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete tebakkata[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'teka':
        {
          if (!(bufferx.chat in tebakkata)) {
            return
          }
          let _0x13d36f = tebakkata[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x13d36f.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.yteka',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'yteka':
        {
          if (!(bufferx.chat in tebakkata)) {
            return
          }
          return (
            clearTimeout(tebakkata[bufferx.chat][3]),
            delete tebakkata[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebakkata',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tebakbendera':
        {
          const _0x1ce61d = { text: 'Soal ini belum selesai' }
          if (tebakbendera[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x1ce61d, {
              quoted: tebakbendera[bufferx.chat][0],
            })
          }
          let _0x11d35e = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakbendera2.json'
            ),
            _0x5604c6 = _0x11d35e[Math.floor(Math.random() * _0x11d35e.length)]
          console.log('Jawaban: ' + _0x5604c6.name)
          const _0x1936b2 = { url: _0x5604c6.img }
          tebakbendera[bufferx.chat] = [
            await buffery.sendMessage(
              bufferx.chat,
              {
                image: _0x1936b2,
                caption:
                  'Gamabar diatas adalah bendera negara?\n\nWaktu : ' +
                  (120).toFixed(2) +
                  ' detik',
              },
              { quoted: bufferx }
            ),
            _0x5604c6,
            250,
            setTimeout(() => {
              if (tebakbendera[bufferx.chat]) {
                const _0x1a490c = {
                  buttonId: '.tebakbendera',
                  buttonText: {},
                  type: 1,
                }
                _0x1a490c.buttonText.displayText = 'Tebak Bendera'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x1a490c],
                  _0x2c39a0(_0x5604c6.name),
                  _0x5b50fe,
                  bufferx
                )
                delete tebakbendera[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'tebe':
        {
          if (!(bufferx.chat in tebakbendera)) {
            return
          }
          let _0x50a1f8 = tebakbendera[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x50a1f8.name.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.ytebe',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'ytebe':
        {
          if (!(bufferx.chat in tebakbendera)) {
            return
          }
          return (
            clearTimeout(tebakbendera[bufferx.chat][3]),
            delete tebakbendera[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebakbendera',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tebakkalimat':
        {
          const _0x3ad4da = { text: 'Soal ini belum selesai' }
          if (tebakkalimat[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x3ad4da, {
              quoted: tebakkalimat[bufferx.chat][0],
            })
          }
          let _0x325924 = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakkalimat.json'
            ),
            _0x445e75 = _0x325924[Math.floor(Math.random() * _0x325924.length)]
          console.log('Jawaban: ' + _0x445e75.jawaban)
          tebakkalimat[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              'Silahkan Jawab Pertanyaan Berikut\n\n' +
                _0x445e75.soal +
                '\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0x445e75,
            250,
            setTimeout(() => {
              if (tebakkalimat[bufferx.chat]) {
                const _0x19a1ec = {
                  buttonId: '.tebakkalimat',
                  buttonText: {},
                  type: 1,
                }
                _0x19a1ec.buttonText.displayText = 'Tebak Kalimat'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x19a1ec],
                  _0x2c39a0(_0x445e75.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete tebakkalimat[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'tekatu':
        {
          if (!(bufferx.chat in tebakkalimat)) {
            return
          }
          let _0x23f789 = tebakkalimat[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x23f789.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.ytekatu',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'ytekatu':
        {
          if (!(bufferx.chat in tebakkalimat)) {
            return
          }
          return (
            clearTimeout(tebakkalimat[bufferx.chat][3]),
            delete tebakkalimat[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebakkalimat',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tebaksiapa':
        {
          const _0x185bc9 = { text: 'Soal ini belum selesai' }
          if (siapaaku[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x185bc9, {
              quoted: siapaaku[bufferx.chat][0],
            })
          }
          let _0x3b3c3b = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/siapakahaku.json'
            ),
            _0x3648c7 = _0x3b3c3b[Math.floor(Math.random() * _0x3b3c3b.length)]
          console.log('Jawaban: ' + _0x3648c7.jawaban)
          siapaaku[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              'Silahkan Jawab Pertanyaan Berikut\n\n' +
                _0x3648c7.soal +
                '\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0x3648c7,
            250,
            setTimeout(() => {
              if (siapaaku[bufferx.chat]) {
                const _0x3de92c = {
                  buttonId: '.tebaksiapa',
                  buttonText: {},
                  type: 1,
                }
                _0x3de92c.buttonText.displayText = 'Tebak Siapa'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x3de92c],
                  _0x2c39a0(_0x3648c7.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete siapaaku[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'tesi':
        {
          if (!(bufferx.chat in siapaaku)) {
            return
          }
          let _0x4220c4 = siapaaku[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x4220c4.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.ytesi',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'ytesi':
        {
          if (!(bufferx.chat in siapaaku)) {
            return
          }
          return (
            clearTimeout(siapaaku[bufferx.chat][3]),
            delete siapaaku[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebaksiapa',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tebakkimia':
        {
          const _0x1b16d1 = { text: 'Soal ini belum selesai' }
          if (tebakkimia[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x1b16d1, {
              quoted: tebakkimia[bufferx.chat][0],
            })
          }
          let _0x62301f = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakkimia.json'
            ),
            _0x33759c = _0x62301f[Math.floor(Math.random() * _0x62301f.length)]
          console.log('Jawaban: ' + _0x33759c.unsur)
          tebakkimia[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              'Apa Arti Dari Simbol : *' +
                _0x33759c.lambang +
                '*?\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0x33759c,
            250,
            setTimeout(() => {
              if (tebakkimia[bufferx.chat]) {
                const _0x4383e3 = {
                  buttonId: '.tebakkimia',
                  buttonText: {},
                  type: 1,
                }
                _0x4383e3.buttonText.displayText = 'Tebak Kimia'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x4383e3],
                  _0x2c39a0(_0x33759c.unsur),
                  _0x5b50fe,
                  bufferx
                )
                delete tebakkimia[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'teki':
        {
          if (!(bufferx.chat in tebakkimia)) {
            return
          }
          let _0x4d9250 = tebakkimia[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x4d9250.unsur.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.yteki',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'yteki':
        {
          if (!(bufferx.chat in tebakkimia)) {
            return
          }
          return (
            clearTimeout(tebakkimia[bufferx.chat][3]),
            delete tebakkimia[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebakkimia',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tebaklirik':
        {
          const _0x375e69 = { text: 'Soal ini belum selesai' }
          if (tebaklirik[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x375e69, {
              quoted: tebaklirik[bufferx.chat][0],
            })
          }
          let _0x409b57 = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebaklirik.json'
            ),
            _0x24a7f1 = _0x409b57[Math.floor(Math.random() * _0x409b57.length)]
          console.log('Jawaban: ' + _0x24a7f1.jawaban)
          tebaklirik[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              'Ini Adalah Lirik Dari Lagu? : *' +
                _0x24a7f1.soal +
                '*?\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0x24a7f1,
            250,
            setTimeout(() => {
              if (tebaklirik[bufferx.chat]) {
                const _0x53de4a = {
                  buttonId: '.tebaklirik',
                  buttonText: {},
                  type: 1,
                }
                _0x53de4a.buttonText.displayText = 'Tebak Lirik'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x53de4a],
                  _0x2c39a0(_0x24a7f1.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete tebaklirik[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'teli':
        {
          if (!(bufferx.chat in tebaklirik)) {
            return
          }
          let _0x58861f = tebaklirik[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x58861f.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.yteli',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'yteli':
        {
          if (!(bufferx.chat in tebaklirik)) {
            return
          }
          return (
            clearTimeout(tebaklirik[bufferx.chat][3]),
            delete tebaklirik[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebaklirik',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tebaktebakan':
        {
          const _0x2eebe4 = { text: 'Soal ini belum selesai' }
          if (tebaktebakan[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x2eebe4, {
              quoted: tebaktebakan[bufferx.chat][0],
            })
          }
          let _0x2c93c1 = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebaktebakan.json'
            ),
            _0x4658a7 = _0x2c93c1[Math.floor(Math.random() * _0x2c93c1.length)]
          console.log('Jawaban: ' + _0x4658a7.jawaban)
          tebaktebakan[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              'Silahkan Jawab Pertanyaan Berikut\n\n' +
                _0x4658a7.soal +
                '\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0x4658a7,
            250,
            setTimeout(() => {
              if (tebaktebakan[bufferx.chat]) {
                const _0x23f02c = {
                  buttonId: '.tebaktebakan',
                  buttonText: {},
                  type: 1,
                }
                _0x23f02c.buttonText.displayText = 'Tebak Tebakan'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x23f02c],
                  _0x2c39a0(_0x4658a7.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete tebaktebakan[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'teteb':
        {
          if (!(bufferx.chat in tebaktebakan)) {
            return
          }
          let _0x4caaf5 = tebaktebakan[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x4caaf5.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.yteteb',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'yteteb':
        {
          if (!(bufferx.chat in tebaktebakan)) {
            return
          }
          return (
            clearTimeout(tebaktebakan[bufferx.chat][3]),
            delete tebaktebakan[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tebaktebakan',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'susunkata':
        {
          const _0x2d20c3 = { text: 'Soal ini belum selesai' }
          if (susunkata[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x2d20c3, {
              quoted: susunkata[bufferx.chat][0],
            })
          }
          let _0x34f6e7 = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/susunkata.json'
            ),
            _0x5ea672 = _0x34f6e7[Math.floor(Math.random() * _0x34f6e7.length)]
          console.log('Jawaban: ' + _0x5ea672.jawaban)
          susunkata[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              '*Jawablah Pertanyaan Berikut :*\nSoal : ' +
                _0x5ea672.soal +
                '\nTipe : ' +
                _0x5ea672.tipe +
                '\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0x5ea672,
            250,
            setTimeout(() => {
              if (susunkata[bufferx.chat]) {
                const _0x269716 = {
                  buttonId: '.susunkata',
                  buttonText: {},
                  type: 1,
                }
                _0x269716.buttonText.displayText = 'Susun Kata'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x269716],
                  _0x2c39a0(_0x5ea672.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete susunkata[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'tesuka':
        {
          if (!(bufferx.chat in susunkata)) {
            return
          }
          let _0x343126 = susunkata[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x343126.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.ytesuka',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'ytesuka':
        {
          if (!(bufferx.chat in susunkata)) {
            return
          }
          return (
            clearTimeout(susunkata[bufferx.chat][3]),
            delete susunkata[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.susunkata',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'tekateki':
        {
          const _0x1f4ff1 = { text: 'Soal ini belum selesai' }
          if (tekateki[bufferx.chat]) {
            return buffery.sendMessage(bufferx.chat, _0x1f4ff1, {
              quoted: tekateki[bufferx.chat][0],
            })
          }
          let _0x4b3a24 = await fetchJson(
              'https://raw.githubusercontent.com/BochilTeam/database/master/games/tekateki.json'
            ),
            _0x11bfc0 = _0x4b3a24[Math.floor(Math.random() * _0x4b3a24.length)]
          console.log('Jawaban: ' + _0x11bfc0.jawaban)
          tekateki[bufferx.chat] = [
            await buffery.sendText(
              bufferx.chat,
              'Silahkan Jawab Pertanyaan Berikut\n\n' +
                _0x11bfc0.soal +
                '\nWaktu : ' +
                (120).toFixed(2) +
                ' detik',
              bufferx
            ),
            _0x11bfc0,
            250,
            setTimeout(() => {
              if (tekateki[bufferx.chat]) {
                const _0x2355b7 = {
                  buttonId: '.tekateki',
                  buttonText: {},
                  type: 1,
                }
                _0x2355b7.buttonText.displayText = 'Teka Teki'
                buffery.sendButtonText(
                  bufferx.chat,
                  [_0x2355b7],
                  _0x2c39a0(_0x11bfc0.jawaban),
                  _0x5b50fe,
                  bufferx
                )
                delete tekateki[bufferx.chat]
              }
            }, 120000),
          ]
        }
        break
      case 'tete':
        {
          if (!(bufferx.chat in tekateki)) {
            return
          }
          let _0x42c345 = tekateki[bufferx.chat][1]
          buffery.send1ButMes(
            bufferx.chat,
            '```' +
              _0x42c345.jawaban.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '_') +
              '```',
            _0x5b50fe,
            '.ttete',
            'Dahlah Nyerah Aja\u270C️',
            bufferx
          )
        }
        break
      case 'ttete':
        {
          if (!(bufferx.chat in tekateki)) {
            return
          }
          return (
            clearTimeout(tekateki[bufferx.chat][3]),
            delete tekateki[bufferx.chat],
            buffery.send1ButMes(
              bufferx.chat,
              'Hmm gitu udah nyerah \uD83E\uDD71',
              _0x5b50fe,
              '.tekateki',
              'Soal baru',
              bufferx
            )
          )
        }
        break
      case 'chika':
      case 'rikagusriani':
      case 'bocil':
      case 'geayubi':
      case 'santuy':
      case 'ukhty':
      case 'asupan':
      case 'delvira':
      case 'ayu':
      case 'bunga':
      case 'aura':
      case 'nisa':
      case 'ziva':
      case 'yana':
      case 'viona':
      case 'syania':
      case 'riri':
      case 'syifa':
      case 'mama_gina':
      case 'alcakenya':
      case 'mangayutri':
        {
          _0x4fd82e(mess.wait)
          const _0x1f3b86 = {
            url:
              'https://api.zeeoneofc.my.id/api/asupan/' +
              _0x50aa9b +
              '?apikey=' +
              bufferc.BotKey,
            mimetype: 'video/mp4',
          }
          const _0x9347dd = {
            video: _0x1f3b86,
            caption: 'Nih asupan guys \uD83D\uDE0B',
          }
          buffery
            .sendMessage(bufferx.chat, _0x9347dd, { quoted: bufferx })
            .catch((_0x1aba6c) => {
              bufferx.reply(util.format(_0x1aba6c))
            })
        }
        break
      case 'baka':
      case 'smug':
      case 'neko_sfw':
      case 'hentai_gif':
      case 'spank':
      case 'blowjob':
      case 'cumarts':
      case 'eroyuri':
      case 'eroneko':
      case 'erokemonomimi':
      case 'erokitsune':
      case 'ero':
      case 'feet':
      case 'erofeet':
      case 'feetgif':
      case 'femdom':
      case 'futanari':
      case 'hentai':
      case 'holoero':
      case 'holo':
      case 'keta':
      case 'kitsune':
      case 'kemonomimi':
      case 'pussyart':
      case 'pussywankgif':
      case 'girl_solo':
      case 'girl_solo_gif':
      case 'tits':
      case 'trap':
      case 'yuri':
      case 'avatar2':
      case 'anal':
      case 'bj':
      case 'boobs':
      case 'classic':
      case 'cumsluts':
      case 'kuni':
      case 'lesbian':
      case 'neko':
      case 'neko_gif':
      case 'ahegao':
      case 'bdsm':
      case 'cuckold':
      case 'cum':
      case 'foot':
      case 'gangbang':
      case 'glasses':
      case 'jahy':
      case 'masturbation':
      case 'nsfw_neko':
      case 'orgy':
      case 'panties':
      case 'tentacles':
      case 'thighs':
      case 'zettai':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply(mess.OnlyGrup)
          }
          if (!_0x3f6ba9 && !bufferx.key.fromMe && !_0x1a31d4) {
            return bufferx.reply('Fitur nsfw belum di aktifkan')
          }
          _0x4fd82e(mess.wait)
          let _0x98ed4f = await getBuffer(
            'https://api.zeeoneofc.my.id/api/nsfw/' +
              _0x50aa9b +
              '?apikey=' +
              bufferc.BotKey
          )
          const _0x1c9915 = {
            image: _0x98ed4f,
            caption: 'Nih Hentai Nya \uD83D\uDE0B',
          }
          await buffery.sendMessage(bufferx.chat, _0x1c9915, {
            quoted: bufferx,
          })
        }
        break
      case 'sewabot':
        {
          const { sewanya: _0x184213 } = require('./help')
          bufferx.reply('' + _0x184213)
        }
        break
      case 'menu':
      case 'help':
        {
          _0x5ced50('#menu', bufferx.sender, _cmd)
          let _0x10cfda = _0x24cc2f(4, 22)
          var { download: _0x1b9752, upload: _0x313ecb } =
            await checkBandwidth()
          let _0xa3516e = await buffery.reSize(
            '' + bufferc.pathimg,
            300,
            300
          )
          await buffery.sendMessage(
            bufferx.chat,
            {
              image: fs.readFileSync(bufferc.pathimg),
              caption: _0x1bd9e8(
                _0x1d004a,
                _0x35b973,
                _0x4d3cde,
                _0x10cfda,
                _0x313ecb,
                _0x1b9752,
                _0x438dc7,
                _0x4b7d6e,
                _0x4b9087,
                tanggal,
                runtime,
                _0x1a31d4,
                _0x220fef,
                bufferx.sender,
                _0x1ebfe6,
                limit,
                _0x32c3ae,
                glimit,
                balance,
                _0x488eb4
              ),
            },
            { quoted: bufferx }
          )
        }
        break
      case 'infobot':
      case 'info':
      case 'botinfo':
        {
          _0x5ced50('#infobot', bufferx.sender, _cmd)
          let _0x5b367a = await buffery.reSize(
            '' + bufferc.pathimg,
            300,
            300
          )
          var _0x2aa46d =
            '_*' +
            _0x4b7d6e +
            ' Information*_\n\n*\u2022 Name :* ' +
            buffery.user.name +
            '\n*\u2022 Number :* ' +
            _0x4261cd.split('@')[0] +
            '\n*\u2022 Owner :* ' +
            _0x488eb4 +
            'owner\n*\u2022 Total Pengguna :* ' +
            pendaftar.length +
            '\n*\u2022 Prefix :* ' +
            _0x488eb4 +
            '\n'
          bufferx.reply(_0x2aa46d)
        }
        break
      case 'donate':
      case 'donasi':
        _0x5ced50('#donate', bufferx.sender, _cmd),
          buffery.sendMessage(
            bufferx.chat,
            {
              image: fs.readFileSync(bufferc.fotoDonasi),
              caption: _0x43827c(_0x4d3cde, _0x3d6c4d).split('@')[0],
            },
            { quoted: bufferx }
          )
        break
      case 'dashboard':
        _0x5ced50('#dashboard', bufferx.sender, _cmd)
        var _0x4ffc99 = await _0x504c8c(bufferx.sender, _cmdUser)
        _cmdUser[_0x4ffc99].db.sort((_0x8a5a95, _0x5ab181) =>
          _0x8a5a95.count < _0x5ab181.count ? 1 : -1
        ),
          _cmd.sort((_0xc8ea09, _0x3f1613) =>
            _0xc8ea09.count < _0x3f1613.count ? 1 : -1
          )
        var _0x4ffc99 = await _0x504c8c(bufferx.sender, _cmdUser),
          _0x36a97f = _cmd.length
        if (_0x36a97f > 10) {
          _0x36a97f = 10
        }
        var _0x1be6de = _cmdUser[_0x4ffc99].db.length
        if (_0x1be6de > 5) {
          _0x1be6de = 5
        }
        var _0x572ef3 = 0
        for (let _0x294b0e of _cmdUser[_0x4ffc99].db) {
          _0x572ef3 = _0x572ef3 + _0x294b0e.count
        }
        var _0xff73b8 = 0
        for (let _0x4d6231 of _cmd) {
          _0xff73b8 = _0xff73b8 + _0x4d6231.count
        }
        var _0x1ff3bf =
          '*\u221A DASHBOARD*\n\n*HIT*\n\u2022 GLOBAL : ' +
          _0xff73b8 +
          '\n\u2022 USER : ' +
          _0x572ef3 +
          '\n\n'
        _0x1ff3bf += '*Most Command Global*\n'
        for (let _0x41d451 = 0; _0x41d451 < _0x36a97f; _0x41d451++) {
          _0x1ff3bf +=
            '\u2022 ' +
            _cmd[_0x41d451].nama +
            ' : ' +
            _cmd[_0x41d451].count +
            '\n'
        }
        _0x1ff3bf += '\n*Most Command User*\n'
        for (let _0x46ad4d = 0; _0x46ad4d < _0x1be6de; _0x46ad4d++) {
          _0x1ff3bf +=
            '\u2022 ' +
            _cmdUser[_0x4ffc99].db[_0x46ad4d].nama +
            ' : ' +
            _cmdUser[_0x4ffc99].db[_0x46ad4d].count +
            '\n'
        }
        _0x4fd82e(_0x1ff3bf)
        break
      case 'owner':
      case 'creator':
        {
          buffery.sendContact(
            bufferx.chat,
            _0x3d6c4d.map((_0x4a837b) => _0x4a837b.split('@')[0]),
            bufferx
          )
        }
        break
      case 'cekdrive':
      case 'drive':
        var _0x48eea9 = await nou.drive.info()
        _0x5ced50('#cekdrive', bufferx.sender, _cmd),
          _0x4fd82e(
            '*Drive Server Info*\n\n *\u2022 Total :* ' +
              _0x48eea9.totalGb +
              ' GB\n *\u2022 Used :* ' +
              _0x48eea9.usedGb +
              ' GB (' +
              _0x48eea9.usedPercentage +
              '%)\n *\u2022 Free :* ' +
              _0x48eea9.freeGb +
              ' GB (' +
              _0x48eea9.freePercentage +
              '%)'
          )
        break
      case 'cekbandwidth':
      case 'bandwidth':
        _0x4fd82e(mess.wait), _0x5ced50('#cekbandwidth', bufferx.sender, _cmd)
        var { download: _0x1b9752, upload: _0x313ecb } = await checkBandwidth()
        _0x4fd82e(
          '*Bandwidth Server*\n\n*>* Upload : ' +
            _0x313ecb +
            '\n*>* Download : ' +
            _0x1b9752
        )
        break
      case 'cekprem':
      case 'cekpremium':
        if (!_0x220fef) {
          return bufferx.reply(
            'Kamu bukan user premium, kirim perintah *' +
              _0x488eb4 +
              'daftarprem* untuk membeli premium'
          )
        }
        _0x5ced50('#cekpremium', bufferx.sender, _cmd)
        if (_0x1a31d4) {
          return bufferx.reply('Khusus user aja bkn untuk owner')
        }
        if (_prem.getPremiumExpired(bufferx.sender, premium) == 'PERMANENT') {
          return bufferx.reply('PERMANENT')
        }
        let _0x12be58 = ms(
            _prem.getPremiumExpired(bufferx.sender, premium) - Date.now()
          ),
          _0x3a9377 =
            '*Expire :* ' +
            _0x12be58.days +
            ' day(s) ' +
            _0x12be58.hours +
            ' hour(s) ' +
            _0x12be58.minutes +
            ' minute(s)'
        _0x4fd82e(_0x3a9377)
        break
      case 'listpremium':
      case 'listprem':
        _0x5ced50('#listpremium', bufferx.sender, _cmd)
        let _0x4716c2 =
            '*List Premium User*\nJumlah : ' + premium.length + '\n\n',
          _0x15a22a = []
        for (let _0x26cdbe of premium) {
          _0x15a22a.push(_0x26cdbe.id)
          _0x4716c2 += '*ID :* @' + _0x26cdbe.id.split('@')[0] + '\n'
          if (_0x26cdbe.expired === 'PERMANENT') {
            let _0x16bb0b = 'PERMANENT'
            _0x4716c2 += '*Expire :* PERMANENT\n\n'
          } else {
            let _0x1bb73c = ms(_0x26cdbe.expired - Date.now())
            _0x4716c2 +=
              '*Expire :* ' +
              _0x1bb73c.days +
              ' day(s) ' +
              _0x1bb73c.hours +
              ' hour(s) ' +
              _0x1bb73c.minutes +
              ' minute(s) ' +
              _0x1bb73c.seconds +
              ' second(s)\n\n'
          }
        }
        buffery.sendTextWithMentions(bufferx.chat, _0x4716c2, bufferx)
        break
      case 'listsewa':
        let _0x23eb2f = '*LIST-SEWA-GROUP*\n\n*Total:* ' + sewa.length + '\n\n',
          _0x510f5d = []
        for (let _0x536a21 of sewa) {
          _0x5ced50('#listsewa', bufferx.sender, _cmd)
          _0x23eb2f +=
            '*Name:* ' +
            (await _0x5bbf62(_0x536a21.id)) +
            '\n*ID :* ' +
            _0x536a21.id +
            '\n'
          if (_0x536a21.expired === 'PERMANENT') {
            let _0xd5450a = 'PERMANENT'
            _0x23eb2f += '*Expire :* PERMANENT\n\n'
          } else {
            let _0x18031d = ms(_0x536a21.expired - Date.now())
            _0x23eb2f +=
              '*Expire :* ' +
              _0x18031d.days +
              ' day(s) ' +
              _0x18031d.hours +
              ' hour(s) ' +
              _0x18031d.minutes +
              ' minute(s) ' +
              _0x18031d.seconds +
              ' second(s)\n\n'
          }
        }
        const _0x334b63 = {}
        ;(_0x334b63.text = _0x23eb2f),
          buffery.sendMessage(bufferx.chat, _0x334b63, {
            quoted: bufferx,
          })
        break
      case 'speed':
      case 'ping':
        _0x5ced50('#speed', bufferx.sender, _cmd),
          _0x4fd82e(_0x1efa6d.toFixed(4) + ' Second')
        break
      case 'runtime':
        _0x5ced50('#runtime', bufferx.sender, _cmd),
          _0x4fd82e('' + runtime(process.uptime()))
        break
      case 'listbahasa':
        _0x5ced50('#listbahasa', bufferx.sender, _cmd)
        var _0x1dd739 = ['auto', 'isSupported', 'getCode'],
          _0x1ff3bf = 'List Bahasa Yang Tersedia\n\n'
        for (let _0x1cb2a4 in translate.languages) {
          !_0x1dd739.includes(_0x1cb2a4) &&
            (_0x1ff3bf +=
              '*' +
              _0x1cb2a4 +
              '* untuk ' +
              translate.languages[_0x1cb2a4] +
              '\n')
        }
        _0x4fd82e(_0x1ff3bf)
        break
      case 'stiker':
      case 'sticker':
      case 's':
      case 'stickergif':
      case 'sgif':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x5ced50('#sticker', bufferx.sender, _cmd)
          if (!_0x4f0491) {
            return bufferx.reply(
              'Balas Video/Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (/image/.test(_0x11ccef)) {
            let _0x36477d = await _0x4f0491.download()
            const _0x3e7e04 = {
              packname: bufferc.botName,
              author: bufferc.ownerName,
            }
            let _0x4b31ae = await buffery.sendImageAsSticker(
              bufferx.chat,
              _0x36477d,
              bufferx,
              _0x3e7e04
            )
            await fs.unlinkSync(_0x4b31ae)
          } else {
            if (/video/.test(_0x11ccef)) {
              if ((_0x4f0491.msg || _0x4f0491).seconds > 11) {
                return bufferx.reply('Maksimal 10 detik!')
              }
              let _0x17ef6e = await _0x4f0491.download()
              const _0x245836 = {
                packname: bufferc.botName,
                author: bufferc.ownerName,
              }
              let _0x2e2bd7 = await buffery.sendVideoAsSticker(
                bufferx.chat,
                _0x17ef6e,
                bufferx,
                _0x245836
              )
              await fs.unlinkSync(_0x2e2bd7)
            } else {
              return bufferx.reply(
                'Balas Video/Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
              )
            }
          }
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'stickerwm':
      case 'swm':
      case 'stickergifwm':
      case 'sgifwm':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4f0491) {
            return bufferx.reply(
              'Balas Video/Image Dengan Caption ' +
                (_0x488eb4 + _0x50aa9b) +
                ' teks1|teks2'
            )
          }
          _0x5ced50('#stickerwm', bufferx.sender, _cmd)
          let [_0x1eacc4, _0x3b8ef9] = _0x4eeed5.split`|`
          if (!_0x1eacc4) {
            return bufferx.reply(
              'Balas Video/Image Dengan Caption ' +
                (_0x488eb4 + _0x50aa9b) +
                ' teks1|teks2'
            )
          }
          if (!_0x3b8ef9) {
            return bufferx.reply(
              'Balas Video/Image Dengan Caption ' +
                (_0x488eb4 + _0x50aa9b) +
                ' teks1|teks2'
            )
          }
          bufferx.reply(mess.wait)
          if (/image/.test(_0x11ccef)) {
            let _0x1e13d9 = await _0x4f0491.download()
            const _0x30a0ae = {
              packname: _0x1eacc4,
              author: _0x3b8ef9,
            }
            let _0x2d7e4b = await buffery.sendImageAsSticker(
              bufferx.chat,
              _0x1e13d9,
              bufferx,
              _0x30a0ae
            )
            await fs.unlinkSync(_0x2d7e4b)
          } else {
            if (/video/.test(_0x11ccef)) {
              if ((_0x4f0491.msg || _0x4f0491).seconds > 11) {
                return bufferx.reply('Maksimal 10 detik!')
              }
              let _0x5d69bc = await _0x4f0491.download()
              const _0x50e122 = {
                packname: _0x1eacc4,
                author: _0x3b8ef9,
              }
              let _0x33cbd2 = await buffery.sendVideoAsSticker(
                bufferx.chat,
                _0x5d69bc,
                bufferx,
                _0x50e122
              )
              await fs.unlinkSync(_0x33cbd2)
            } else {
              _0x4fd82e(
                'Balas Video/Image Dengan Caption ' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' teks1|teks2'
              )
            }
          }
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'smeme':
      case 'stickmeme':
      case 'stikmeme':
      case 'stickermeme':
      case 'stikermeme':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x5ced50('#smeme', bufferx.sender, _cmd)
          if (!/webp/.test(_0x11ccef) && /image/.test(_0x11ccef)) {
            bufferx.reply(mess.wait)
            atas = _0x4eeed5.split('|')[0] ? _0x4eeed5.split('|')[0] : '-'
            bawah = _0x4eeed5.split('|')[1] ? _0x4eeed5.split('|')[1] : '-'
            mee = await buffery.downloadAndSaveMediaMessage(_0x4f0491)
            mem = await TelegraPh(mee)
            let _0x47c8b0 =
              'https://api.memegen.link/images/custom/' +
              encodeURIComponent(atas) +
              '/' +
              encodeURIComponent(bawah) +
              '.png?background=' +
              mem
            const _0x564681 = {
              packname: bufferc.botName,
              author: bufferc.ownerName,
            }
            let _0x55356f = await buffery.sendImageAsSticker(
              bufferx.chat,
              _0x47c8b0,
              bufferx,
              _0x564681
            )
            await fs.unlinkSync(_0x55356f)
          } else {
            _0x4fd82e(
              'Kirim/reply image dengan caption ' +
                (_0x488eb4 + _0x50aa9b) +
                ' text1|text2'
            )
          }
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'toimage':
      case 'toimg':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x5ced50('#toimage', bufferx.sender, _cmd)
          if (!_0x4f0491) {
            return bufferx.reply('Reply Image')
          }
          if (!/webp/.test(_0x11ccef)) {
            return bufferx.reply(
              'Balas sticker dengan caption *' + (_0x488eb4 + _0x50aa9b) + '*'
            )
          }
          bufferx.reply(mess.wait)
          let _0x5b8784 = await buffery.downloadAndSaveMediaMessage(
              _0x4f0491
            ),
            _0x322884 = await getRandom('.png')
          exec('ffmpeg -i ' + _0x5b8784 + ' ' + _0x322884, (_0x5e3855) => {
            fs.unlinkSync(_0x5b8784)
            if (_0x5e3855) {
              throw _0x5e3855
            }
            let _0x5cea81 = fs.readFileSync(_0x322884)
            const _0x1345a7 = { image: _0x5cea81 }
            buffery.sendMessage(bufferx.chat, _0x1345a7, {
              quoted: bufferx,
            })
            fs.unlinkSync(_0x322884)
          })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'tomp3':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x5ced50('#tomp3', bufferx.sender, _cmd)
          if (!/video/.test(_0x11ccef) && !/audio/.test(_0x11ccef)) {
            return bufferx.reply(
              'Reply Video/Vn Yang Ingin Dijadikan MP3 Dengan Caption ' +
                (_0x488eb4 + _0x50aa9b)
            )
          }
          if (!_0x4f0491) {
            return bufferx.reply(
              'Reply Video/Vn Yang Ingin Dijadikan MP3 Dengan Caption ' +
                (_0x488eb4 + _0x50aa9b)
            )
          }
          bufferx.reply(mess.wait)
          let _0x1e196d = await _0x4f0491.download(),
            { toAudio: _0x32fcc3 } = require('../lib/converter'),
            _0x1e880b = await _0x32fcc3(_0x1e196d, 'mp4')
          buffery.sendMessage(
            bufferx.chat,
            {
              document: _0x1e880b,
              mimetype: 'audio/mpeg',
              fileName: 'Convert By ' + buffery.user.name + '.mp3',
            },
            { quoted: bufferx }
          )
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'quotechat':
      case 'xquote':
      case 'quotly':
      case 'qc':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x5ced50('#qc', bufferx.sender, _cmd)
          await bufferx.reply(mess.wait)
          if (_0x4eeed5 > 25) {
            return bufferx.reply(
              'Contoh :\n\n1. Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *teks*\n\t\u2022 Contoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' halo\n2. Reply chat dengan caption ' +
                (_0x488eb4 + _0x50aa9b) +
                '\n\t\u2022 Contoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                '\n\t\nMaksimal 25 karakter'
            )
          }
          let _0x34149e = bufferx.quoted ? _0x4f0491.text : _0x4eeed5
          try {
            try {
              pic = await buffery.profilePictureUrl(bufferx.sender, 'image')
            } catch {
              pic = 'https://telegra.ph/file/c3f3d2c2548cbefef1604.jpg'
            }
            const _0x45379c = { url: pic }
            const _0x822147 = {
              id: 1,
              name: _0x4d3cde,
              photo: _0x45379c,
            }
            const _0x7515c3 = {
              entities: [],
              avatar: true,
              from: _0x822147,
              text: _0x34149e,
              replyMessage: {},
            }
            const _0x26c854 = {
              type: 'quote',
              format: 'png',
              backgroundColor: '#FFFFFF',
              width: 512,
              height: 768,
              scale: 2,
              messages: [_0x7515c3],
            }
            const _0x308087 = _0x26c854,
              _0x178bb2 = await axios.post(
                'https://bot.lyo.su/quote/generate',
                _0x308087,
                { headers: { 'Content-Type': 'application/json' } }
              ),
              _0x4b69c9 = Buffer.from(_0x178bb2.data.result.image, 'base64'),
              _0xffc2e1 = {
                packname: bufferc.botName,
                author: bufferc.ownerName,
              }
            buffery.sendImageAsSticker(
              bufferx.chat,
              _0x4b69c9,
              bufferx,
              _0xffc2e1
            )
          } catch (_0x2919fa) {
            console.log(_0x2919fa),
              _0x4fd82e('Server sedang eror, coba lagi tahun depan')
          }
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'ttp':
      case 'attp':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x5ced50('#attp', bufferx.sender, _cmd)
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Example : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          if (_0x4eeed5.length > 20) {
            return bufferx.reply('Maksimal 20 karakter')
          }
          bufferx.reply(mess.wait)
          let _0x4b4178 = await buffery.sendMediaAsSticker(
            bufferx.chat,
            'https://api.zeeoneofc.my.id/api/canvas/' +
              _0x50aa9b +
              '?text=' +
              q +
              '&apikey=' +
              bufferc.BotKey,
            bufferx,
            {
              packname: bufferc.botName,
              author: bufferc.ownerName,
            }
          )
          await fs.unlinkSync(_0x4b4178)
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'emojimix':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x5ced50('#emojimix', bufferx.sender, _cmd)
          let [_0x45c3cf, _0x49e0b3] = _0x4eeed5.split`+`
          if (!_0x45c3cf) {
            return bufferx.reply(
              'Example : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' \uD83D\uDE05+\uD83D\uDCA9'
            )
          }
          if (!_0x49e0b3) {
            return bufferx.reply(
              'Example : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' \uD83D\uDE05+\uD83D\uDCA9'
            )
          }
          let _0xbaad30 = await fetchJson(
            'https://tenor.googleapis.com/v2/featured?key=AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ&contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=' +
              encodeURIComponent(_0x45c3cf) +
              '_' +
              encodeURIComponent(_0x49e0b3)
          )
          for (let _0x254794 of _0xbaad30.results) {
            let _0x18f9ba = await buffery.sendImageAsSticker(
              bufferx.chat,
              _0x254794.url,
              bufferx,
              {
                packname: bufferc.botName,
                author: bufferc.ownerName,
                categories: _0x254794.tags,
              }
            )
            await fs.unlinkSync(_0x18f9ba)
          }
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'nulis':
        _0x5ced50('#nulis', bufferx.sender, _cmd),
          _0x4fd82e(
            '*Pilihan Fitur Nulis*\n1. ' +
              _0x488eb4 +
              'nuliskiri\n2. ' +
              _0x488eb4 +
              'nuliskanan\n3. ' +
              _0x488eb4 +
              'foliokiri\n4. ' +
              _0x488eb4 +
              'foliokanan\n\nContoh:\n' +
              _0x488eb4 +
              'nuliskiri Subscribe Ya https://youtube.com/c/zeeoneofc'
          )
        break
      case 'nuliskiri':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' text\n\nContoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' haruka'
            )
          }
          _0x4fd82e(mess.wait)
          const _0x4859cc = vinol.slice(11)
          _0x5ced50('#nuliskiri', bufferx.sender, _cmd)
          const _0x1fbdfc = {
            url:
              'https://api.zeeoneofc.my.id/api/canvas/' +
              _0x50aa9b +
              '?text=' +
              q +
              '&apikey=' +
              bufferc.BotKey,
          }
          const _0x2b6ea2 = {
            image: _0x1fbdfc,
            caption: 'Nih kak',
          }
          buffery
            .sendMessage(bufferx.chat, _0x2b6ea2, { quoted: bufferx })
            .catch(
              async (_0x3aa729) => await bufferx.reply('apikey sedang eror')
            )
          limitAdd(bufferx.sender, limit)
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'nuliskanan':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' text\n\nContoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' haruka'
            )
          }
          _0x4fd82e(mess.wait)
          const _0x2d18ef = vinol.slice(12)
          _0x5ced50('#nuliskanan', bufferx.sender, _cmd)
          const _0x47509d = {
            url:
              'https://api.zeeoneofc.my.id/api/canvas/' +
              _0x50aa9b +
              '?text=' +
              q +
              '&apikey=' +
              bufferc.BotKey,
          }
          const _0xa0cde = {
            image: _0x47509d,
            caption: 'Nih kak',
          }
          buffery
            .sendMessage(bufferx.chat, _0xa0cde, { quoted: bufferx })
            .catch(
              async (_0x3bf76d) => await bufferx.reply('apikey sedang eror')
            )
          limitAdd(bufferx.sender, limit)
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'foliokiri':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' text\n\nContoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' haruka'
            )
          }
          _0x4fd82e(mess.wait)
          const _0x2dcd00 = vinol.slice(11)
          _0x5ced50('#foliokiri', bufferx.sender, _cmd)
          const _0x163547 = {
            url:
              'https://api.zeeoneofc.my.id/api/canvas/' +
              _0x50aa9b +
              '?text=' +
              q +
              '&apikey=' +
              bufferc.BotKey,
          }
          const _0x14bc27 = {
            image: _0x163547,
            caption: 'Nih kak',
          }
          buffery
            .sendMessage(bufferx.chat, _0x14bc27, { quoted: bufferx })
            .catch(
              async (_0x200007) => await bufferx.reply('apikey sedang eror')
            )
          limitAdd(bufferx.sender, limit)
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'foliokanan':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' text\n\nContoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' haruka'
            )
          }
          _0x4fd82e(mess.wait)
          const _0x1571dc = vinol.slice(12)
          _0x5ced50('#foliokanan', bufferx.sender, _cmd)
          const _0x4fbbe7 = {
            url:
              'https://api.zeeoneofc.my.id/api/canvas/' +
              _0x50aa9b +
              '?text=' +
              q +
              '&apikey=' +
              bufferc.BotKey,
          }
          const _0x29731e = {
            image: _0x4fbbe7,
            caption: 'Nih kak',
          }
          buffery
            .sendMessage(bufferx.chat, _0x29731e, { quoted: bufferx })
            .catch(
              async (_0x485a9d) => await bufferx.reply('apikey sedang eror')
            )
          limitAdd(bufferx.sender, limit)
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'say':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' text\n\nContoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' haruka'
            )
          }
          _0x5ced50('#say', bufferx.sender, _cmd)
          var _0x113dd5 = _0x4eeed5.split('--')[1]
          if (!_0x113dd5) {
            _0x113dd5 = 'id'
          }
          long = 'id'
          function _0x5446f8(_0x545c0b, _0x5ae84d = 'id') {
            return new Promise((_0x48776e, _0xa3e442) => {
              try {
                let _0x268478 = gtts(_0x5ae84d),
                  _0x17bfe9 = path.join(
                    __dirname,
                    '../lib',
                    1 * new Date() + '.wav'
                  )
                _0x268478.save(_0x17bfe9, _0x545c0b, () => {
                  _0x48776e(fs.readFileSync(_0x17bfe9)),
                    fs.unlinkSync(_0x17bfe9)
                })
              } catch (_0x1c3ec1) {
                _0xa3e442(_0x1c3ec1)
              }
            })
          }
          let _0xe7e583
          try {
            _0xe7e583 = await _0x5446f8(_0x4eeed5, long)
          } catch (_0x15aa6e) {
            bufferx.reply(_0x15aa6e + '')
            _0xe7e583 = await _0x5446f8(_0x4eeed5)
          } finally {
            const _0x3bc3e1 = {
              audio: _0xe7e583,
              mimetype: 'audio/mpeg',
              ptt: true,
            }
            buffery.sendMessage(bufferx.chat, _0x3bc3e1, {})
          }
          limitAdd(bufferx.sender, limit)
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'translate':
      case 'tr':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Contoh :\n\n1. Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *kode bahasa* *teks*\n\t\u2022 Contoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' id halo\n2. Reply chat dengan caption ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *kode bahasa*\n\t\u2022 Contoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' id halo\nDaftar bahasa yang di dukung : https://cloud.google.com/translate/docs/languages'
            )
          }
          let _0x3b3e26 = bufferx.quoted
            ? _0x4f0491.text
            : _0x4f0491.text.split(_0x1368c9[0])[1]
          const _0x4353a9 = { to: _0x1368c9[0] }
          translate(_0x3b3e26, _0x4353a9).then((_0x5e5d53) => {
            buffery.sendText(bufferx.chat, '' + _0x5e5d53.text, bufferx)
          })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'anonymous':
        {
          if (bufferx.isGroup) {
            return bufferx.reply('Fitur Tidak Dapat Digunakan Untuk Group!')
          }
          const _0xcdf703 = {
            buttonId: '.start',
            buttonText: {},
            type: 1,
          }
          _0xcdf703.buttonText.displayText = 'CARI TEMAN'
          let _0x2de711 = [_0xcdf703]
          bufferx.reply(
            'Hi ' +
              _0x4d3cde +
              ' Welcome To Anonymous Chat\n\n' +
              _0x488eb4 +
              'start -- _mencari partner_'
          )
        }
        break
      case 'keluar':
      case 'leave':
        {
          if (bufferx.isGroup) {
            return bufferx.reply('Fitur Tidak Dapat Digunakan Untuk Group!')
          }
          this.anonymous = this.anonymous ? this.anonymous : {}
          let _0x1dcd73 = Object.values(this.anonymous).find((_0x1510be) =>
            _0x1510be.check(bufferx.sender)
          )
          if (!_0x1dcd73) {
            const _0x4dfc2b = {
              buttonId: '.start',
              buttonText: {},
              type: 1,
            }
            _0x4dfc2b.buttonText.displayText = 'Start'
            let _0x5094f8 = [_0x4dfc2b]
            bufferx.reply(
              'Kamu Sedang Tidak Berada Di Sesi Anonymous\n\n' +
                _0x488eb4 +
                'start -- _mencari partner_'
            )
            throw false
          }
          bufferx.reply('Berhasil keluar dari anonymous chat')
          let _0x21fc48 = _0x1dcd73.other(bufferx.sender)
          if (_0x21fc48) {
            await buffery.sendText(
              _0x21fc48,
              'Partner Telah Meninggalkan Sesi Anonymous',
              bufferx
            )
          }
          delete this.anonymous[_0x1dcd73.id]
          if (_0x50aa9b === 'leave') {
            break
          }
        }
        break
      case 'mulai':
      case 'start': {
        if (bufferx.isGroup) {
          return bufferx.reply('Fitur Tidak Dapat Digunakan Untuk Group!')
        }
        this.anonymous = this.anonymous ? this.anonymous : {}
        if (
          Object.values(this.anonymous).find((_0x411e8a) =>
            _0x411e8a.check(bufferx.sender)
          )
        ) {
          const _0x291935 = {
            buttonId: '.keluar',
            buttonText: {},
            type: 1,
          }
          _0x291935.buttonText.displayText = 'Stop'
          let _0xf81a8 = [_0x291935]
          bufferx.reply(
            'Kamu Masih Berada Di dalam Sesi Anonymous\n\n' +
              _0x488eb4 +
              'keluar -- _keluar dari sesi chat_'
          )
          throw false
        }
        let _0x574754 = Object.values(this.anonymous).find(
          (_0x2dc8eb) =>
            _0x2dc8eb.state === 'WAITING' && !_0x2dc8eb.check(bufferx.sender)
        )
        if (_0x574754) {
          const _0x594ea0 = {
            buttonId: '.next',
            buttonText: {},
            type: 1,
          }
          _0x594ea0.buttonText.displayText = 'Skip'
          const _0x453a31 = {
            buttonId: '.keluar',
            buttonText: {},
            type: 1,
          }
          _0x453a31.buttonText.displayText = 'Stop'
          let _0x4f83c0 = [_0x594ea0, _0x453a31]
          const _0x5d229d = {
            text:
              'Berhasil Menemukan Partner, sekarang kamu dapat mengirim pesan\n\n' +
              _0x488eb4 +
              'skip -- _mencari partner lain_\n' +
              _0x488eb4 +
              'stop -- _menghentikan sesi chat_',
          }
          buffery.sendMessage(_0x574754.a, _0x5d229d)
          _0x574754.b = bufferx.sender
          _0x574754.state = 'CHATTING'
          bufferx.reply(
            'Berhasil Menemukan Partner, sekarang kamu dapat mengirim pesan\n\n' +
              _0x488eb4 +
              'skip -- _mencari partner lain_\n' +
              _0x488eb4 +
              'stop -- _menghentikan sesi chat_'
          )
        } else {
          let _0x5d0312 = +new Date()
          this.anonymous[_0x5d0312] = {
            id: _0x5d0312,
            a: bufferx.sender,
            b: '',
            state: 'WAITING',
            check: function (_0x5dd903 = '') {
              return [this.a, this.b].includes(_0x5dd903)
            },
            other: function (_0x3d7c24 = '') {
              return _0x3d7c24 === this.a
                ? this.b
                : _0x3d7c24 === this.b
                ? this.a
                : ''
            },
          }
          const _0x1093db = {
            buttonId: '.keluar',
            buttonText: {},
            type: 1,
          }
          _0x1093db.buttonText.displayText = 'Stop'
          let _0x21c0c2 = [_0x1093db]
          bufferx.reply('Mohon Tunggu Sedang Mencari Partner')
        }
        break
      }
      case 'next':
      case 'lanjut': {
        if (bufferx.isGroup) {
          return bufferx.reply('Fitur Tidak Dapat Digunakan Untuk Group!')
        }
        this.anonymous = this.anonymous ? this.anonymous : {}
        let _0x14c043 = Object.values(this.anonymous).find((_0x2d778a) =>
          _0x2d778a.check(bufferx.sender)
        )
        if (!_0x14c043) {
          const _0x52f0b5 = {
            buttonId: '.start',
            buttonText: {},
            type: 1,
          }
          _0x52f0b5.buttonText.displayText = 'Start'
          let _0x1e0580 = [_0x52f0b5]
          bufferx.reply(
            'Kamu Sedang Tidak Berada Di Sesi Anonymous\n\n' +
              _0x488eb4 +
              'start -- _mencari partner_'
          )
          throw false
        }
        let _0x3121b2 = _0x14c043.other(bufferx.sender)
        if (_0x3121b2) {
          await buffery.sendText(
            _0x3121b2,
            'Partner Telah Meninggalkan Sesi Anonymous',
            bufferx
          )
        }
        delete this.anonymous[_0x14c043.id]
        let _0xa1fee5 = Object.values(this.anonymous).find(
          (_0x22c1b7) =>
            _0x22c1b7.state === 'WAITING' && !_0x22c1b7.check(bufferx.sender)
        )
        if (_0xa1fee5) {
          const _0x155d57 = {
            buttonId: '.next',
            buttonText: {},
            type: 1,
          }
          _0x155d57.buttonText.displayText = 'Skip'
          const _0x217412 = {
            buttonId: '.keluar',
            buttonText: {},
            type: 1,
          }
          _0x217412.buttonText.displayText = 'Stop'
          let _0x4b7eb4 = [_0x155d57, _0x217412]
          const _0x2812fb = {
            text:
              'Berhasil Menemukan Partner, sekarang kamu dapat mengirim pesan\n\n' +
              _0x488eb4 +
              'skip -- _mencari partner lain_\n' +
              _0x488eb4 +
              'stop -- _menghentikan sesi chat_',
          }
          buffery.sendMessage(_0xa1fee5.a, _0x2812fb)
          _0xa1fee5.b = bufferx.sender
          _0xa1fee5.state = 'CHATTING'
          bufferx.reply(
            'Berhasil Menemukan Partner, sekarang kamu dapat mengirim pesan\n\n' +
              _0x488eb4 +
              'skip -- _mencari partner lain_\n' +
              _0x488eb4 +
              'stop -- _menghentikan sesi chat_'
          )
        } else {
          let _0x43d0ee = +new Date()
          this.anonymous[_0x43d0ee] = {
            id: _0x43d0ee,
            a: bufferx.sender,
            b: '',
            state: 'WAITING',
            check: function (_0x4aeb4b = '') {
              return [this.a, this.b].includes(_0x4aeb4b)
            },
            other: function (_0x1feea9 = '') {
              return _0x1feea9 === this.a
                ? this.b
                : _0x1feea9 === this.b
                ? this.a
                : ''
            },
          }
          const _0xf29063 = {
            buttonId: 'keluar',
            buttonText: {},
            type: 1,
          }
          _0xf29063.buttonText.displayText = 'Stop'
          let _0x34b2b6 = [_0xf29063]
          bufferx.reply('Mohon Tunggu Sedang Mencari Partner')
        }
        break
      }
      case 'sendprofile':
      case 'sendprofil':
        if (bufferx.isGroup) {
          return bufferx.reply('Fitur Tidak Dapat Digunakan Untuk Group!')
        }
        this.anonymous = this.anonymous ? this.anonymous : {}
        let _0x5eb198 = Object.values(this.anonymous).find((_0x472a85) =>
          _0x472a85.check(bufferx.sender)
        )
        if (!_0x5eb198) {
          const _0xd714fa = {
            buttonId: '.start',
            buttonText: {},
            type: 1,
          }
          _0xd714fa.buttonText.displayText = 'SEARCH'
          let _0x129b4e = [_0xd714fa]
          bufferx.reply(
            '\u26A0️ Kamu belum pernah memulai chat!\n\n' +
              _0x488eb4 +
              'start -- _Mencari partner_'
          )
          throw false
        } else {
          let _0x352e72 = Object.values(this.anonymous).find(
            (_0x1351dd) =>
              [_0x1351dd.a, _0x1351dd.b].includes(bufferx.sender) &&
              _0x1351dd.state == 'CHATTING'
          )
          var _0x111cc8 = _0x352e72.other(bufferx.sender),
            _0x5324cc = await buffery.sendContact(_0x111cc8, [
              bufferx.sender.split('@')[0],
            ])
          const _0x1333ae = {
            text: '\u2705 Berhasil mengirim profil ke teman chat anda!',
          }
          buffery.sendMessage(bufferx.chat, _0x1333ae, {
            quoted: bufferx,
          })
          const _0x257eb4 = {
            text: '\uD83D\uDC68\uD83D\uDC69 Teman chat kamu memberikan kontak profil nya!',
          }
          const _0x478ca4 = { quoted: _0x5324cc }
          buffery.sendMessage(_0x111cc8, _0x257eb4, _0x478ca4)
        }
        break
      case 'list':
      case 'store':
        {
          if (db_respon_list.length === 0) {
            return bufferx.reply('Belum ada list message di database')
          }
          if (!isAlreadyResponListGroup(bufferx.chat, db_respon_list)) {
            return bufferx.reply(
              'Belum ada list message yang terdaftar di group ini'
            )
          }
          let _0x1c77ff =
            'Halo @' +
            bufferx.sender.split('@')[0] +
            ' berikut beberapa list yang tersedia saat ini.\n\n'
          for (let _0x111ba0 of db_respon_list) {
            if (_0x111ba0.id === bufferx.chat) {
              _0x1c77ff += '- ' + _0x111ba0.key.toUpperCase() + '\n'
            }
          }
          _0x1c77ff +=
            '\n\nUntuk melihat detail produk, silahkan kirim nama produk yang ada pada list di atas. Misalnya kamu ingin melihat detail produk dari ' +
            db_respon_list[0].key.toUpperCase() +
            ', maka kirim pesan ' +
            db_respon_list[0].key.toUpperCase() +
            ' kepada bot'
          buffery.sendMessage(
            bufferx.chat,
            {
              text: _0x1c77ff,
              mentions: [bufferx.sender],
            },
            { quoted: bufferx }
          )
        }
        break
      case 'dellist':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (db_respon_list.length === 0) {
          return bufferx.reply('Belum ada list message di database')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *key*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' hello'
          )
        }
        if (
          !isAlreadyResponList(bufferx.chat, q.toLowerCase(), db_respon_list)
        ) {
          return bufferx.reply(
            'List respon dengan key *' + q + '* tidak ada di database!'
          )
        }
        delResponList(bufferx.chat, q.toLowerCase(), db_respon_list),
          _0x4fd82e('Sukses delete list message dengan key *' + q + '*')
        break
      case 'addlist':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        var _0x28f85a = q.split('|')[0].toLowerCase(),
          _0x256090 = q.split('|')[1]
        if (!q.includes('|')) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *key|response*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' tes|apa'
          )
        }
        if (isAlreadyResponList(bufferx.chat, _0x28f85a, db_respon_list)) {
          return bufferx.reply(
            'List respon dengan key : *' +
              _0x28f85a +
              '* sudah ada di group ini.'
          )
        }
        if (/image/.test(_0x11ccef)) {
          let _0x5b8fd6 = await buffery.downloadAndSaveMediaMessage(_0x4f0491)
          const _0x29a125 = new FormData()
          _0x29a125.append('file', fs.readFileSync(_0x5b8fd6), '.tmp', '.jpg')
          fetch('https://telegra.ph/upload', {
            method: 'POST',
            body: _0x29a125,
          })
            .then((_0x29add) => _0x29add.json())
            .then((_0x22c891) => {
              addResponList(
                bufferx.chat,
                _0x28f85a,
                _0x256090,
                true,
                'https://telegra.ph' + _0x22c891[0].src,
                db_respon_list
              )
              _0x4fd82e(
                'Sukses set list message dengan key : *' + _0x28f85a + '*'
              )
              if (fs.existsSync(_0x5b8fd6)) {
                fs.unlinkSync(_0x5b8fd6)
              }
            })
        } else {
          addResponList(
            bufferx.chat,
            _0x28f85a,
            _0x256090,
            false,
            '-',
            db_respon_list
          )
          _0x4fd82e('Sukses set list message dengan key : *' + _0x28f85a + '*')
        }
        break
      case 'updatelist':
      case 'update':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        var _0x28f85a = q.split('|')[0].toLowerCase(),
          _0x256090 = q.split('|')[1]
        if (!q.includes('|')) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *key|response*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' tes|apa'
          )
        }
        if (!isAlreadyResponListGroup(bufferx.chat, db_respon_list)) {
          return bufferx.reply(
            'Maaf, untuk key *' + _0x28f85a + '* belum terdaftar di group ini'
          )
        }
        if (/image/.test(_0x11ccef)) {
          let _0x23c5ad = await buffery.downloadAndSaveMediaMessage(_0x4f0491)
          const _0x1c6c40 = new FormData()
          _0x1c6c40.append('file', fs.readFileSync(_0x23c5ad), '.tmp', '.jpg')
          fetch('https://telegra.ph/upload', {
            method: 'POST',
            body: _0x1c6c40,
          })
            .then((_0x28c164) => _0x28c164.json())
            .then((_0x436498) => {
              updateResponList(
                bufferx.chat,
                _0x28f85a,
                _0x256090,
                true,
                'https://telegra.ph' + _0x436498[0].src,
                db_respon_list
              )
              _0x4fd82e(
                'Sukses update respon list dengan key *' + _0x28f85a + '*'
              )
              if (fs.existsSync(_0x23c5ad)) {
                fs.unlinkSync(_0x23c5ad)
              }
            })
        } else {
          updateResponList(
            bufferx.chat,
            _0x28f85a,
            _0x256090,
            false,
            '-',
            db_respon_list
          )
          _0x4fd82e('Sukses update respon list dengan key *' + _0x28f85a + '*')
        }
        break
      case 'jeda':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'kirim ' +
                (_0x488eb4 + _0x50aa9b) +
                ' waktu\nContoh: ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 30m\n\nlist waktu:\ns = detik\nm = menit\nh = jam\nd = hari'
            )
          }
          opengc[bufferx.chat] = {
            id: bufferx.chat,
            time: Date.now() + toMS(_0x4eeed5),
          }
          fs.writeFileSync('./database/opengc.json', JSON.stringify(opengc))
          buffery
            .groupSettingUpdate(bufferx.chat, 'announcement')
            .then((_0x14fdf0) =>
              _0x4fd82e('Sukses, group akan dibuka ' + _0x4eeed5 + ' lagi')
            )
            .catch((_0x2f041f) => _0x4fd82e('Error'))
        }
        break
      case 'tambah':
        {
          if (!_0x4eeed5.includes('+')) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *angka* + *angka*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' 1+2'
            )
          }
          arg = _0x1368c9.join(' ')
          atas = arg.split('+')[0]
          bawah = arg.split('+')[1]
          var _0x564a57 = Number(atas)
          var _0x40da3e = Number(bawah)
          _0x4fd82e('' + (_0x564a57 + _0x40da3e))
        }
        break
      case 'kurang':
        {
          if (!_0x4eeed5.includes('-')) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *angka* - *angka*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' 1-2'
            )
          }
          arg = _0x1368c9.join(' ')
          atas = arg.split('-')[0]
          bawah = arg.split('-')[1]
          var _0x564a57 = Number(atas)
          var _0x40da3e = Number(bawah)
          _0x4fd82e('' + (_0x564a57 - _0x40da3e))
        }
        break
      case 'kali':
        {
          if (!_0x4eeed5.includes('*')) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *angka* * *angka*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' 1*2'
            )
          }
          arg = _0x1368c9.join(' ')
          atas = arg.split('*')[0]
          bawah = arg.split('*')[1]
          var _0x564a57 = Number(atas)
          var _0x40da3e = Number(bawah)
          _0x4fd82e('' + _0x564a57 * _0x40da3e)
        }
        break
      case 'bagi':
        {
          if (!_0x4eeed5.includes('/')) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *angka* / *angka*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' 1/2'
            )
          }
          arg = _0x1368c9.join(' ')
          atas = arg.split('/')[0]
          bawah = arg.split('/')[1]
          var _0x564a57 = Number(atas)
          var _0x40da3e = Number(bawah)
          _0x4fd82e('' + _0x564a57 / _0x40da3e)
        }
        break
      case 'setproses':
      case 'setp':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Pesanan sedang di proses ya @user\n\n- @user (tag org yg pesan)\n- @pesanan (pesanan)\n- @jam (waktu pemesanan)\n- @tanggal (tanggal pemesanan) '
          )
        }
        if (isSetProses(bufferx.chat, set_proses)) {
          return bufferx.reply('Set proses already active')
        }
        addSetProses(_0x4eeed5, bufferx.chat, set_proses),
          _0x4fd82e('\u2705 Done set proses!')
        break
      case 'changeproses':
      case 'changep':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Pesanan sedang di proses ya @user\n\n- @user (tag org yg pesan)\n- @pesanan (pesanan)\n- @jam (waktu pemesanan)\n- @tanggal (tanggal pemesanan) '
          )
        }
        isSetProses(bufferx.chat, set_proses)
          ? (changeSetProses(_0x4eeed5, bufferx.chat, set_proses),
            bufferx.reply('Sukses ubah set proses!'))
          : (addSetProses(_0x4eeed5, bufferx.chat, set_proses),
            bufferx.reply('Sukses ubah set proses!'))
        break
      case 'delsetproses':
      case 'delsetp':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!isSetProses(bufferx.chat, set_proses)) {
          return bufferx.reply('Belum ada set proses di gc ini')
        }
        removeSetProses(bufferx.chat, set_proses),
          _0x4fd82e('Sukses delete set proses')
        break
      case 'setdone': {
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Done @user\n\n- @user (tag org yg pesan)\n- @pesanan (pesanan)\n- @jam (waktu pemesanan)\n- @tanggal (tanggal pemesanan) '
          )
        }
        if (isSetDone(bufferx.chat, set_done)) {
          return bufferx.reply('Udh set done sebelumnya')
        }
        addSetDone(_0x4eeed5, bufferx.chat, set_done)
        _0x4fd82e('Sukses set done!')
        break
      }
      case 'changedone':
      case 'changed':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Done @user\n\n- @user (tag org yg pesan)\n- @pesanan (pesanan)\n- @jam (waktu pemesanan)\n- @tanggal (tanggal pemesanan) '
          )
        }
        if (isSetDone(bufferx.chat, set_done)) {
          changeSetDone(_0x4eeed5, bufferx.chat, set_done)
          bufferx.reply('Sukses ubah set done!')
        } else {
          addSetDone(_0x4eeed5, bufferx.chat, set_done)
          bufferx.reply('Sukses ubah set done!')
        }
        break
      case 'delsetdone':
      case 'delsetd':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!isSetDone(bufferx.chat, set_done)) {
          return bufferx.reply('Belum ada set done di gc ini')
        }
        removeSetDone(bufferx.chat, set_done),
          bufferx.reply('Sukses delete set done')
        break
      case 'play':
      case 'ytplay':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Example : ' + (_0x488eb4 + _0x50aa9b) + ' Cara membuat bot wa'
            )
          }
          await bufferx.reply(mess.wait)
          let _0x53e52f = await yts('' + _0x4eeed5),
            _0x4f02a3 = _0x53e52f,
            _0x44c7f3 =
              '*YOUTUBE PLAY*\n\nあ ID : ' +
              _0x4f02a3.all[0].videoId +
              '\nあ Title : ' +
              _0x4f02a3.all[0].title +
              '\nあ Views : ' +
              _0x4f02a3.all[0].views +
              '\nあ Duration : ' +
              _0x4f02a3.all[0].timestamp +
              '\nあ Channel : ' +
              _0x4f02a3.all[0].author.name +
              '\nあ Upload : ' +
              _0x4f02a3.all[0].ago +
              '\nあ URL Video : ' +
              _0x4f02a3.videos[0].url +
              '\nあ Description : ' +
              _0x4f02a3.videos[0].description +
              '\n\nKirim ini perintah untuk mendownload media:\n' +
              _0x488eb4 +
              'ytmp4 ' +
              _0x4f02a3.videos[0].url +
              '\n' +
              _0x488eb4 +
              'ytmp3 ' +
              _0x4f02a3.videos[0].url,
            _0x28d3e0 = await getBuffer(_0x4f02a3.all[0].image)
          const _0x159a13 = {
            image: _0x28d3e0,
            caption: _0x44c7f3,
          }
          buffery.sendMessage(bufferx.chat, _0x159a13, {
            quoted: bufferx,
          })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'ytmp3':
      case 'ytaudio':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://youtu.be/Bjf4lNfGl-w'
            )
          }
          if (
            !_0x4eeed5.includes('youtu.be') &&
            !_0x4eeed5.includes('youtube.com')
          ) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://youtu.be/Bjf4lNfGl-w'
            )
          }
          await bufferx.reply(mess.wait)
          const {
            youtubedl: _0x362616,
            youtubedlv2: _0x12a86f,
            youtubedlv3: _0x5365f1,
          } = require('@bochilteam/scraper')
          limited = 100
          jk = _0x1368c9[0]
          let _0x123e41 = db.data.chats[bufferx.chat]
          const _0x27a57a = /y(es)/gi.test(jk),
            {
              thumbnail: _0x323f23,
              audio: _0x25c7b0,
              title: _0x51acd1,
            } = await _0x362616(jk)
              .catch(async (_0x36fa88) => await _0x12a86f(jk))
              .catch(async (_0x35f4c1) => await _0x5365f1(jk)),
            _0x21f15c = (_0x1a31d4 ? 2000 : limited) * 1024
          let _0x4ed6f4, _0x33a6e9, _0x5a0b33, _0x2837f8, _0xc35151, _0xd508ae
          for (let _0xcb891 in _0x25c7b0) {
            try {
              _0x4ed6f4 = _0x25c7b0[_0xcb891]
              if (isNaN(_0x4ed6f4.fileSize)) {
                continue
              }
              _0xd508ae = _0x21f15c < _0x4ed6f4.fileSize
              if (_0xd508ae) {
                continue
              }
              _0x2837f8 = await _0x4ed6f4.download()
              let _0x118ad9 = await getBuffer(_0x323f23)
              if (_0x4ed6f4.fileSize > 50000) {
                return buffery.sendMessage(
                  bufferx.chat,
                  {
                    image: _0x118ad9,
                    caption:
                      '-----\u300C *YOUTUBE MP3* \u300D-----\n\n*\uD83D\uDCAC Title:* ' +
                      _0x51acd1 +
                      '\n*\u25B6️ Size:* ' +
                      _0x4ed6f4.fileSizeH +
                      '\n*\u270D️ Link:* ' +
                      _0x2837f8 +
                      '\n\nUntuk durasi lebih dari batas disajikan dalam bentuk link',
                  },
                  { quoted: bufferx }
                )
              }
              if (_0x2837f8) {
                _0x5a0b33 = await fetch(_0x2837f8)
              }
              _0xd508ae =
                _0x5a0b33?.headers.get('content-length') &&
                parseInt(_0x5a0b33.headers.get('content-length')) < _0x21f15c
              if (_0xd508ae) {
                continue
              }
              if (_0x5a0b33) {
                _0x33a6e9 = await _0x5a0b33.arrayBuffer()
              }
              if (_0x33a6e9 instanceof ArrayBuffer) {
                break
              }
            } catch (_0xff02d7) {
              ;(_0x4ed6f4 = _0x2837f8 = _0x33a6e9 = null),
                (_0xc35151 = _0xff02d7)
            }
          }
          if (
            (!(_0x33a6e9 instanceof ArrayBuffer) ||
              !_0x2837f8 ||
              !_0x5a0b33.ok) &&
            !_0xd508ae
          ) {
            throw 'Error: ' + (_0xc35151 || "Can't download audio")
          }
          let _0xedf3a = await getBuffer(_0x323f23)
          if (!_0x27a57a && !_0xd508ae) {
            await buffery.sendMessage(
              bufferx.chat,
              {
                image: _0xedf3a,
                caption:
                  '-----\u300C *YOUTUBE MP3* \u300D-----\n\n*\uD83D\uDCAC Title:* ' +
                  _0x51acd1 +
                  '\n*\u25B6️ Size:* ' +
                  _0x4ed6f4.fileSizeH +
                  '\n*' +
                  (_0xd508ae
                    ? 'Untuk durasi lebih dari batas disajikan dalam bentuk link '
                    : '') +
                  'Link:* ' +
                  _0x2837f8,
              },
              { quoted: bufferx }
            )
          }
          const _0x5e1a85 = { url: _0x2837f8 }
          const _0x5ca3c4 = {
            audio: _0x5e1a85,
            mimetype: 'audio/mpeg',
          }
          buffery
            .sendMessage(bufferx.chat, _0x5ca3c4, { quoted: bufferx })
            .catch((_0xecca18) => {
              _0x4fd82e('Server eror')
            })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'ytmp4':
      case 'ytvideo':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://youtu.be/Bjf4lNfGl-w'
            )
          }
          if (
            !_0x4eeed5.includes('youtu.be') &&
            !_0x4eeed5.includes('youtube.com')
          ) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://youtu.be/Bjf4lNfGl-w'
            )
          }
          bufferx.reply(mess.wait)
          const {
            youtubedl: _0x19ab17,
            youtubedlv2: _0x37c5a,
            youtubedlv3: _0x3b97e9,
          } = require('@bochilteam/scraper')
          limited = 100
          jk = _0x1368c9[0]
          let _0x4ff6d7 = db.data.chats[bufferx.chat]
          const _0xc3950e = /y(es)/gi.test(jk),
            {
              thumbnail: _0x1dc74b,
              video: _0x549a1b,
              title: _0x442362,
            } = await _0x19ab17(jk)
              .catch(async (_0x5d5e9a) => await _0x37c5a(jk))
              .catch(async (_0xee7369) => await _0x3b97e9(jk)),
            _0x2e5471 = (_0x1a31d4 ? 2000 : limited) * 1024
          let _0x51616c, _0x47b9f3, _0x292378, _0x50235c, _0x3552b7, _0x26c366
          for (let _0x8dd441 in _0x549a1b) {
            try {
              _0x51616c = _0x549a1b[_0x8dd441]
              if (isNaN(_0x51616c.fileSize)) {
                continue
              }
              _0x26c366 = _0x2e5471 < _0x51616c.fileSize
              if (_0x26c366) {
                continue
              }
              _0x50235c = await _0x51616c.download()
              let _0x3cba70 = await getBuffer(_0x1dc74b)
              if (_0x51616c.fileSize > 50000) {
                return buffery.sendMessage(
                  bufferx.chat,
                  {
                    image: _0x3cba70,
                    caption:
                      '-----\u300C *YOUTUBE MP4* \u300D-----\n\n*\uD83D\uDCAC Title:* ' +
                      _0x442362 +
                      '\n*\u25B6️ Size:* ' +
                      _0x51616c.fileSizeH +
                      '\n*\u270D️ Link:* ' +
                      _0x50235c +
                      '\n\nUntuk durasi lebih dari batas disajikan dalam bentuk link',
                  },
                  { quoted: bufferx }
                )
              }
              if (_0x50235c) {
                _0x292378 = await fetch(_0x50235c)
              }
              _0x26c366 =
                _0x292378?.headers.get('content-length') &&
                parseInt(_0x292378.headers.get('content-length')) < _0x2e5471
              if (_0x26c366) {
                continue
              }
              if (_0x292378) {
                _0x47b9f3 = await _0x292378.arrayBuffer()
              }
              if (_0x47b9f3 instanceof ArrayBuffer) {
                break
              }
            } catch (_0x2c810b) {
              ;(_0x51616c = _0x50235c = _0x47b9f3 = null),
                (_0x3552b7 = _0x2c810b)
            }
          }
          if (
            (!(_0x47b9f3 instanceof ArrayBuffer) ||
              !_0x50235c ||
              !_0x292378.ok) &&
            !_0x26c366
          ) {
            throw 'Error: ' + (_0x3552b7 || "Can't download video")
          }
          let _0x77739a = await getBuffer(_0x1dc74b)
          if (!_0xc3950e && !_0x26c366) {
            await buffery.sendMessage(
              bufferx.chat,
              {
                image: _0x77739a,
                caption:
                  '-----\u300C *YOUTUBE MP4* \u300D-----\n\n*\uD83D\uDCAC Title:* ' +
                  _0x442362 +
                  '\n*\u25B6️ Size:* ' +
                  _0x51616c.fileSizeH +
                  '\n*' +
                  (_0x26c366
                    ? 'Untuk durasi lebih dari batas disajikan dalam bentuk link'
                    : '') +
                  'Link:* ' +
                  _0x50235c,
              },
              { quoted: bufferx }
            )
          }
          const _0x513e75 = { url: _0x50235c }
          const _0x3dfdb9 = {
            video: _0x513e75,
            mimetype: 'video/mp4',
          }
          buffery
            .sendMessage(bufferx.chat, _0x3dfdb9, { quoted: bufferx })
            .catch((_0x2aa9eb) => {
              _0x4fd82e('Eror!!!')
            })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'instagram':
      case 'ig':
      case 'igdl':
      case 'igphoto':
      case 'instaphoto':
      case 'instafoto':
      case 'igfoto':
      case 'igvideo':
      case 'instavideo':
      case 'instavid':
      case 'igreels':
      case 'instareels':
      case 'instareel':
      case 'igtv':
      case 'instatv':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://www.instagram.com/reel/Cf6Ec_xPGcP/?igshid=YmMyMTA2M2Y='
            )
          }
          if (!isUrl(_0x1368c9[0])) {
            return bufferx.reply(mess.error.Iv)
          }
          if (!_0x1368c9[0].includes('instagram.com')) {
            return bufferx.reply(mess.error.Iv)
          }
          await bufferx.reply(mess.wait)
          bufferx.reply('Server maintenance, tunggu update selanjutnya')
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'tiktokmp4':
      case 'tiktokwm':
      case 'tiktoknowm':
      case 'tiktok':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://vt.tiktok.com/ZS8b3r72f/'
            )
          }
          if (!isUrl(_0x1368c9[0])) {
            return bufferx.reply(mess.error.Iv)
          }
          if (!_0x1368c9[0].includes('tiktok')) {
            return bufferx.reply(mess.error.Iv)
          }
          _0x4fd82e(mess.wait)
          _0x5ced50('#tiktok', bufferx.sender, _cmd)
          let _0x29234a = await fetchJson(
            'https://web-tt-zeeoneofficial.cloud.okteto.net/api/tiktok?url=' +
              _0x1368c9[0]
          )
          if (!_0x29234a.result) {
            return bufferx.reply(mess.error.api)
          }
          const _0x42275d = { url: _0x29234a.result.video.no_watermark }
          const _0x3e0679 = {
            video: _0x42275d,
            mimetype: 'video/mp4',
          }
          buffery.sendMessage(bufferx.chat, _0x3e0679, {
            quoted: bufferx,
          })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'tiktokmp3':
      case 'tiktokaudio':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://vt.tiktok.com/ZS8b3r72f/'
            )
          }
          if (!isUrl(_0x1368c9[0])) {
            return bufferx.reply(mess.error.Iv)
          }
          if (!_0x4eeed5.includes('tiktok')) {
            return bufferx.reply(mess.error.Iv)
          }
          _0x4fd82e(mess.wait)
          _0x5ced50('#tiktokaudio', bufferx.sender, _cmd)
          let _0x47b8e4 = await fetchJson(
            'https://web-tt-zeeoneofficial.cloud.okteto.net/api/tiktok?url=' +
              _0x1368c9[0]
          )
          if (!_0x47b8e4.result) {
            return bufferx.reply(mess.error.api)
          }
          const _0x7eb580 = { url: _0x47b8e4.result.video.no_watermark }
          const _0x23b2b3 = {
            audio: _0x7eb580,
            mimetype: 'audio/mpeg',
          }
          buffery.sendMessage(bufferx.chat, _0x23b2b3, {
            quoted: bufferx,
          })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'mediafire':
      case 'mfire':
      case 'mfdl':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                ' limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://www.mediafire.com/file/6tknikx5f3jfsh8/harukabotV16.zip/file'
            )
          }
          if (!isUrl(_0x4eeed5)) {
            return bufferx.reply(mess.error.Iv)
          }
          if (!_0x4eeed5.includes('mediafire.com')) {
            return bufferx.reply(mess.error.Iv)
          }
          _0x4fd82e(mess.wait)
          _0x5ced50('#mediafire', bufferx.sender, _cmd)
          kotz
            .mediafire(_0x4eeed5)
            .then(async (_0x5bb17d) => {
              _0x5bb17d = _0x5bb17d[0]
              _0x5bb17d.nama = decodeURIComponent(_0x5bb17d.nama)
              var _0x30600b = await getBuffer(_0x5bb17d.link)
              if (_0x5bb17d.mime.includes('mp4')) {
                const _0x3a330d = {
                  document: _0x30600b,
                  fileName: _0x5bb17d.nama,
                  mimetype: 'video/mp4',
                }
                buffery.sendMessage(bufferx.chat, _0x3a330d, {
                  quoted: bufferx,
                })
              } else {
                if (_0x5bb17d.mime.includes('mp3')) {
                  const _0x68dbf6 = {
                    document: _0x30600b,
                    fileName: _0x5bb17d.nama,
                    mimetype: 'audio/mp3',
                  }
                  buffery.sendMessage(bufferx.chat, _0x68dbf6, {
                    quoted: bufferx,
                  })
                } else {
                  buffery.sendMessage(
                    bufferx.chat,
                    {
                      document: _0x30600b,
                      fileName: _0x5bb17d.nama,
                      mimetype: 'application/' + _0x5bb17d.mime,
                    },
                    { quoted: bufferx }
                  )
                }
              }
            })
            .catch((_0x2c0a4a) => {
              console.log(color('[ ERROR ]', 'red'), _0x2c0a4a),
                _0x4fd82e(mess.error.api)
            })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'gitclone':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *url*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' https://github.com/zeeone-ofc/Haruka-Md'
            )
          }
          if (
            !/(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i.test(
              _0x4eeed5
            )
          ) {
            return bufferx.reply('Linknya salah')
          }
          _0x4fd82e(mess.wait)
          let [, _0x4e3f35, _0xc211f9] =
              _0x4eeed5.match(
                /(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i
              ) || [],
            _0x1400c0 = _0xc211f9.replace(/.git$/, ''),
            _0x410500 =
              'https://api.github.com/repos/' +
              _0x4e3f35 +
              '/' +
              _0x1400c0 +
              '/zipball',
            _0x4d219d = (await fetch(_0x410500, { method: 'HEAD' })).headers
              .get('content-disposition')
              .match(/attachment; filename=(.*)/)[1]
          const _0xb0eecc = { url: _0x410500 }
          const _0x5c0285 = {
            document: _0xb0eecc,
            mimetype: 'application/zip',
            fileName: _0x4d219d,
          }
          buffery.sendMessage(bufferx.chat, _0x5c0285, {
            quoted: bufferx,
          })
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'afk':
        if (!bufferx.isGroup) {
          return bufferx.reply(mess.OnlyGrup)
        }
        if (_0x3796db) {
          return bufferx.reply('Afk sudah diaktifkan sebelumnya')
        }
        _0x5ced50('#afk', bufferx.sender, _cmd)
        let _0xb89694 = _0x4eeed5 ? _0x4eeed5 : 'Nothing.'
        afk.addAfkUser(bufferx.sender, Date.now(), _0xb89694, _afk),
          buffery.sendTextWithMentions(
            bufferx.chat,
            '@' +
              bufferx.sender.split('@')[0] +
              ' sedang afk\nAlasan : ' +
              _0xb89694,
            bufferx
          )
        break
      case 'welcome':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (_0x1368c9[0] === 'on') {
          _0x5ced50('#welcome', bufferx.sender, _cmd)
          if (_0x52b9bf) {
            return bufferx.reply('Udah on')
          }
          bufferj.push(bufferx.chat)
          fs.writeFileSync(
            './database/welcome.json',
            JSON.stringify(bufferj, null, 2)
          )
          _0x4fd82e('Sukses mengaktifkan welcome di grup ini')
        } else {
          if (_0x1368c9[0] === 'off') {
            _0x5ced50('#welcome', bufferx.sender, _cmd)
            if (!_0x52b9bf) {
              return bufferx.reply('Udah off')
            }
            let _0x81db32 = bufferj.indexOf(bufferx.chat)
            bufferj.splice(_0x81db32, 1)
            fs.writeFileSync(
              './database/welcome.json',
              JSON.stringify(bufferj, null, 2)
            )
            _0x4fd82e('Sukses menonaktifkan welcome di grup ini')
          } else {
            bufferx.reply(
              _0x488eb4 +
                _0x50aa9b +
                ' on -- _mengaktifkan_\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' off -- _Menonaktifkan_'
            )
          }
        }
        break
      case 'left':
      case 'goodbye':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (_0x1368c9[0] === 'on') {
          _0x5ced50('#left', bufferx.sender, _cmd)
          if (_0x27334b) {
            return bufferx.reply('Udah on')
          }
          bufferk.push(bufferx.chat)
          fs.writeFileSync(
            './database/left.json',
            JSON.stringify(bufferk, null, 2)
          )
          _0x4fd82e('Sukses mengaktifkan goodbye di grup ini')
        } else {
          if (_0x1368c9[0] === 'off') {
            _0x5ced50('#left', bufferx.sender, _cmd)
            if (!_0x27334b) {
              return bufferx.reply('Udah off')
            }
            let _0x26f680 = bufferk.indexOf(bufferx.chat)
            bufferk.splice(_0x26f680, 1)
            fs.writeFileSync(
              './database/welcome.json',
              JSON.stringify(bufferk, null, 2)
            )
            _0x4fd82e('Sukses menonaktifkan goodbye di grup ini')
          } else {
            bufferx.reply(
              _0x488eb4 +
                _0x50aa9b +
                ' on -- _mengaktifkan_\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' off -- _Menonaktifkan_'
            )
          }
        }
        break
      case 'setwelcome':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4 && !_0x28c746) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks_welcome*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Halo @user, Selamat datang di @group'
          )
        }
        if (bufferd(bufferx.chat, buffere)) {
          return bufferx.reply('Set welcome already active')
        }
        addSetWelcome(_0x4eeed5, bufferx.chat, buffere),
          _0x5ced50('#setwelcome', bufferx.sender, _cmd),
          _0x4fd82e('Successfully set welcome!')
        break
      case 'changewelcome':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4 && !_0x28c746) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks_welcome*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Halo @user, Selamat datang di @group'
          )
        }
        if (bufferd(bufferx.chat, buffere)) {
          _0x5ced50('#changewelcome', bufferx.sender, _cmd),
            changeSetWelcome(q, bufferx.chat, buffere),
            _0x4fd82e('Sukses change set welcome teks!')
        } else {
          _0x5ced50('#changewelcome', bufferx.sender, _cmd)
          addSetWelcome(q, bufferx.chat, buffere)
          _0x4fd82e('Sukses change set welcome teks!')
        }
        break
      case 'delsetwelcome':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4 && !_0x28c746) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!bufferd(bufferx.chat, buffere)) {
          return bufferx.reply('Belum ada set welcome di sini..')
        }
        removeSetWelcome(bufferx.chat, buffere),
          _0x5ced50('#delsetwelcome', bufferx.sender, _cmd),
          _0x4fd82e('Sukses delete set welcome')
        break
      case 'setleft':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4 && !_0x28c746) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks_left*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Halo @user, Selamat tinggal dari @group'
          )
        }
        if (bufferh(bufferx.chat, bufferg)) {
          return bufferx.reply('Set left already active')
        }
        _0x5ced50('#setleft', bufferx.sender, _cmd),
          addSetLeft(q, bufferx.chat, bufferg),
          _0x4fd82e('Successfully set left!')
        break
      case 'changeleft':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4 && !_0x28c746) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks_left*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Halo @user, Selamat tinggal dari @group'
          )
        }
        if (bufferh(bufferx.chat, bufferg)) {
          _0x5ced50('#changeleft', bufferx.sender, _cmd),
            changeSetLeft(q, bufferx.chat, bufferg),
            _0x4fd82e('Sukses change set left teks!')
        } else {
          _0x5ced50('#changeleft', bufferx.sender, _cmd)
          addSetLeft(q, bufferx.chat, bufferg)
          _0x4fd82e('Sukses change set left teks!')
        }
        break
      case 'delsetleft':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4 && !_0x28c746) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!bufferh(bufferx.chat, bufferg)) {
          return bufferx.reply('Belum ada set left di sini..')
        }
        _0x5ced50('#delsetleft', bufferx.sender, _cmd),
          removeSetLeft(bufferx.chat, bufferg),
          _0x4fd82e('Sukses delete set left')
        break
      case 'linkgrup':
      case 'linkgroup':
      case 'linkgc':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          let _0x5b9914 = await buffery.groupInviteCode(bufferx.chat)
          const _0x55cabc = { detectLink: true }
          buffery.sendText(
            bufferx.chat,
            'https://chat.whatsapp.com/' +
              _0x5b9914 +
              '\n\nLink Group : ' +
              _0xaf1a36.subject,
            bufferx,
            _0x55cabc
          )
        }
        break
      case 'pppanjang':
      case 'setppbot2':
        {
          if (!_0x1a31d4) {
            return bufferx.reply('Fitur Khusus owner!')
          }
          if (!_0x4f0491) {
            return _0x4fd82e(
              'Reply foto dgn caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (!/image/.test(_0x11ccef)) {
            return _0x4fd82e(
              'Reply foto dgn caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (/webp/.test(_0x11ccef)) {
            return _0x4fd82e(
              'Reply foto dgn caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          let _0x594398 = await buffery.downloadAndSaveMediaMessage(_0x4f0491)
          var { img: _0x2fd0e2 } = await generateProfilePicture(_0x594398)
          const _0x3904fb = {
            to: _0x4261cd,
            type: 'set',
            xmlns: 'w:profile:picture',
          }
          const _0x21e5a0 = {
            tag: 'picture',
            attrs: {},
            content: _0x2fd0e2,
          }
          _0x21e5a0.attrs.type = 'image'
          const _0x4b08ea = {
            tag: 'iq',
            attrs: _0x3904fb,
            content: [_0x21e5a0],
          }
          await buffery.query(_0x4b08ea)
          bufferx.reply('Done!!!')
        }
        break
      case 'pppanjanggc':
      case 'setppgc2':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (!_0x4f0491) {
            return _0x4fd82e(
              'Reply foto dgn caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (!/image/.test(_0x11ccef)) {
            return _0x4fd82e(
              'Reply foto dgn caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (/webp/.test(_0x11ccef)) {
            return _0x4fd82e(
              'Reply foto dgn caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          let _0x3012ff = await buffery.downloadAndSaveMediaMessage(_0x4f0491)
          var { img: _0x2fd0e2 } = await generateProfilePicture(_0x3012ff)
          const _0x88d543 = {
            to: bufferx.chat,
            type: 'set',
            xmlns: 'w:profile:picture',
          }
          const _0x187de4 = {
            tag: 'picture',
            attrs: {},
            content: _0x2fd0e2,
          }
          _0x187de4.attrs.type = 'image'
          const _0x395f3d = {
            tag: 'iq',
            attrs: _0x88d543,
            content: [_0x187de4],
          }
          await buffery.query(_0x395f3d)
          bufferx.reply('Done!!!')
        }
        break
      case 'setppgroup':
      case 'setppgrup':
      case 'setppgc':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (!_0x4f0491) {
            return bufferx.reply(
              'Kirim/Reply Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (!/image/.test(_0x11ccef)) {
            return bufferx.reply(
              'Kirim/Reply Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (/webp/.test(_0x11ccef)) {
            return bufferx.reply(
              'Kirim/Reply Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          let _0x1852ed = await buffery.downloadAndSaveMediaMessage(_0x4f0491)
          const _0x50dee5 = { url: _0x1852ed }
          await buffery
            .updateProfilePicture(bufferx.chat, _0x50dee5)
            .catch((_0x3fd7bc) => fs.unlinkSync(_0x1852ed))
          bufferx.reply('Berhasil mengganti pp group')
        }
        break
      case 'setname':
      case 'setsubject':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Example ' + (_0x488eb4 + _0x50aa9b) + ' WhatsApp Bot'
            )
          }
          await buffery
            .groupUpdateSubject(bufferx.chat, _0x4eeed5)
            .then((_0x5c2ba2) => bufferx.reply('Done'))
            .catch((_0x2e85d6) => bufferx.reply(jsonformat(_0x2e85d6)))
        }
        break
      case 'sc':
      case 'source':
        {
          bufferx.reply(
            'https://youtube.com/playlist?list=PLFCglBzFPHG6ma6nwuT1PORBs9SQl7rlu'
          )
        }
        break
      case 'setdesc':
      case 'setdesk':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Example ' + (_0x488eb4 + _0x50aa9b) + ' WhatsApp Bot'
            )
          }
          await buffery
            .groupUpdateDescription(bufferx.chat, _0x4eeed5)
            .then((_0x4fe37b) => bufferx.reply('Done'))
            .catch((_0x56a1b4) => bufferx.reply(jsonformat(_0x56a1b4)))
        }
        break
      case 'autoaigrup':
      case 'aigrup':
      case 'autoaigc':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746 && !_0x1a31d4) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#autoaigrup', bufferx.sender, _cmd)
            if (_0x169f42) {
              return bufferx.reply('Udah aktif')
            }
            openaigc.push(bufferx.chat)
            fs.writeFileSync(
              './database/openaigc.json',
              JSON.stringify(openaigc, null, 2)
            )
            _0x4fd82e('Successfully Activate Auto AI')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#autoaigrup', bufferx.sender, _cmd)
              if (!_0x169f42) {
                return bufferx.reply('Udah nonaktif')
              }
              let _0x2e77e1 = openaigc.indexOf(bufferx.chat)
              openaigc.splice(_0x2e77e1, 1)
              fs.writeFileSync(
                './database/openaigc.json',
                JSON.stringify(openaigc, null, 2)
              )
              _0x4fd82e('Successfully Disabling Auto AI')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'autoaijapri':
      case 'aipc':
      case 'autoaipc':
        {
          if (bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Japri!')
          }
          if (!_0x1a31d4) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#autoaijapri', bufferx.sender, _cmd)
            if (_0x2d66dd) {
              return bufferx.reply('Udah aktif')
            }
            openaipc.push(_0x4261cd)
            fs.writeFileSync(
              './database/openaipc.json',
              JSON.stringify(openaipc, null, 2)
            )
            _0x4fd82e('Successfully Activate Auto AI')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#autoaijapri', bufferx.sender, _cmd)
              if (!_0x2d66dd) {
                return bufferx.reply('Udah nonaktif')
              }
              let _0x2eaa06 = openaipc.indexOf(_0x4261cd)
              openaipc.splice(_0x2eaa06, 1)
              fs.writeFileSync(
                './database/openaipc.json',
                JSON.stringify(openaipc, null, 2)
              )
              _0x4fd82e('Successfully Disabling Auto AI')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'antilink':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#antilink', bufferx.sender, _cmd)
            if (_0x754c5f) {
              return bufferx.reply('Udah aktif')
            }
            antilink.push(bufferx.chat)
            fs.writeFileSync(
              './database/antilink.json',
              JSON.stringify(antilink, null, 2)
            )
            _0x4fd82e('Successfully Activate Antilink In This Group')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#antilink', bufferx.sender, _cmd)
              if (!_0x754c5f) {
                return bufferx.reply('Udah nonaktif')
              }
              let _0x12bbfb = antilink.indexOf(bufferx.chat)
              antilink.splice(_0x12bbfb, 1)
              fs.writeFileSync(
                './database/antilink.json',
                JSON.stringify(antilink, null, 2)
              )
              _0x4fd82e('Successfully Disabling Antilink In This Group')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'antilink2':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#antilink2', bufferx.sender, _cmd)
            if (_0x147608) {
              return bufferx.reply('Udah aktif')
            }
            antilink2.push(bufferx.chat)
            fs.writeFileSync(
              './database/antilink2.json',
              JSON.stringify(antilink2, null, 2)
            )
            _0x4fd82e('Successfully Activate antilink2 In This Group')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#antilink2', bufferx.sender, _cmd)
              if (!_0x147608) {
                return bufferx.reply('Udah nonaktif')
              }
              let _0x4cd917 = antilink2.indexOf(bufferx.chat)
              antilink2.splice(_0x4cd917, 1)
              fs.writeFileSync(
                './database/antilink2.json',
                JSON.stringify(antilink2, null, 2)
              )
              _0x4fd82e('Successfully Disabling antilink2 In This Group')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'antidelete':
        {
          if (!_0x1a31d4) {
            return bufferx.reply('Fitur Khusus owner!')
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#antidelete', bufferx.sender, _cmd)
            if (bufferc.antiDelete) {
              return bufferx.reply('Udah aktif')
            }
            bufferc.antiDelete = true
            _0x4fd82e('Successfully Activate antidelete In This bot')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#antidelete', bufferx.sender, _cmd)
              if (!bufferc.antiViewOnce) {
                return bufferx.reply('Udah nonaktif')
              }
              bufferc.antiDelete = false
              _0x4fd82e('Successfully Disabling antidelete In This bot')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'antionce':
      case 'antiviewonce':
        {
          if (!_0x1a31d4) {
            return bufferx.reply('Fitur Khusus owner!')
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#antionce', bufferx.sender, _cmd)
            if (bufferc.antiViewOnce) {
              return bufferx.reply('Udah aktif')
            }
            bufferc.antiViewOnce = true
            _0x4fd82e('Successfully Activate Anti view once In This bot')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#antionce', bufferx.sender, _cmd)
              if (!bufferc.antiViewOnce) {
                return bufferx.reply('Udah nonaktif')
              }
              bufferc.antiViewOnce = false
              _0x4fd82e('Successfully Disabling Anti view once In This bot')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'antiwame':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#antiwame', bufferx.sender, _cmd)
            if (_0x21e4ee) {
              return bufferx.reply('Udah aktif')
            }
            antiwame.push(bufferx.chat)
            fs.writeFileSync(
              './database/antiwame.json',
              JSON.stringify(antiwame, null, 2)
            )
            _0x4fd82e('Successfully Activate Antiwame In This Group')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#antiwame', bufferx.sender, _cmd)
              if (!_0x21e4ee) {
                return bufferx.reply('Udah nonaktif')
              }
              let _0x3fa4ad = antiwame.indexOf(bufferx.chat)
              antiwame.splice(_0x3fa4ad, 1)
              fs.writeFileSync(
                './database/antiwame.json',
                JSON.stringify(antiwame, null, 2)
              )
              _0x4fd82e('Successfully Disabling Antiwame In This Group')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'antiwame2':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          if (_0x1368c9[0] === 'on') {
            _0x5ced50('#antiwame2', bufferx.sender, _cmd)
            if (_0x21dbff) {
              return bufferx.reply('Udah aktif')
            }
            antiwame2.push(bufferx.chat)
            fs.writeFileSync(
              './database/antiwame2.json',
              JSON.stringify(antiwame2, null, 2)
            )
            _0x4fd82e('Successfully Activate antiwame2 In This Group')
          } else {
            if (_0x1368c9[0] === 'off') {
              _0x5ced50('#antiwame2', bufferx.sender, _cmd)
              if (!_0x21dbff) {
                return bufferx.reply('Udah nonaktif')
              }
              let _0x12b521 = antiwame2.indexOf(bufferx.chat)
              antiwame2.splice(_0x12b521, 1)
              fs.writeFileSync(
                './database/antiwame2.json',
                JSON.stringify(antiwame2, null, 2)
              )
              _0x4fd82e('Successfully Disabling antiwame2 In This Group')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'open':
      case 'buka': {
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return
        }
        if (!_0x5b5978) {
          return bufferx.reply(mess.BotAdmin)
        }
        _0x5ced50('#group', bufferx.sender, _cmd)
        buffery.groupSettingUpdate(bufferx.chat, 'not_announcement')
        const _0xac5efc = await getTextSetOpen(bufferx.chat, set_open)
        _0x4fd82e(
          _0xac5efc ||
            'Sukses mengizinkan semua peserta dapat mengirim pesan ke grup ini'
        )
        break
      }
      case 'setopen':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x1a31d4) {
            return bufferx.reply('Fitur Khusus owner!')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *teks open*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' Halo Semuanya, group sudah buka'
            )
          }
          if (isSetOpen(bufferx.chat, set_open)) {
            return bufferx.reply('Set open sudah ada sebelumnya')
          }
          addSetOpen(_0x4eeed5, bufferx.chat, set_open)
          _0x5ced50('#setopen', bufferx.sender, _cmd)
          _0x4fd82e('\u2705 Done set open!')
        }
        break
      case 'changeopen':
      case 'changesetopen':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks open*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Halo Semuanya, group sudah buka'
          )
        }
        if (isSetOpen(bufferx.chat, set_open)) {
          _0x5ced50('#changeopen', bufferx.sender, _cmd),
            changeSetOpen(_0x4eeed5, bufferx.chat, set_open),
            _0x4fd82e('Sukses ubah set open teks!')
        } else {
          _0x5ced50('#changeopen', bufferx.sender, _cmd)
          addSetOpen(_0x4eeed5, bufferx.chat, set_open)
          _0x4fd82e('Sukses ubah set open teks!')
        }
        break
      case 'delsetopen':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!isSetOpen(bufferx.chat, set_open)) {
          return bufferx.reply('Belum ada set open di sini..')
        }
        removeSetOpen(bufferx.chat, set_open),
          _0x5ced50('#delsetopen', bufferx.sender, _cmd),
          _0x4fd82e('Sukses delete set open')
        break
      case 'close':
      case 'tutup':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!_0x5b5978) {
          return bufferx.reply(mess.BotAdmin)
        }
        _0x5ced50('#close', bufferx.sender, _cmd),
          buffery.groupSettingUpdate(bufferx.chat, 'announcement')
        const _0x4fd09a = await getTextSetClose(bufferx.chat, set_close)
        _0x4fd82e(
          _0x4fd09a ||
            'Sukses mengizinkan hanya admin yang dapat mengirim pesan ke grup ini'
        )
        break
      case 'setclose':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x1a31d4) {
            return bufferx.reply('Fitur Khusus owner!')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *teks close*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' Halo Semuanya, group close dulu ya'
            )
          }
          if (isSetClose(bufferx.chat, set_close)) {
            return bufferx.reply('Set close sudah ada sebelumnya')
          }
          addSetClose(_0x4eeed5, bufferx.chat, set_close)
          _0x5ced50('#setclose', bufferx.sender, _cmd)
          _0x4fd82e('\u2705 Done set close!')
        }
        break
      case 'changeclose':
      case 'changesetclose':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *teks close*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' Halo Semuanya, group close dulu ya'
          )
        }
        isSetClose(bufferx.chat, set_close)
          ? (_0x5ced50('#changeclose', bufferx.sender, _cmd),
            changeSetClose(_0x4eeed5, bufferx.chat, set_close),
            _0x4fd82e('Sukses ubah set close teks!'))
          : (_0x5ced50('#changeclose', bufferx.sender, _cmd),
            addSetClose(_0x4eeed5, bufferx.chat, set_close),
            _0x4fd82e('Sukses ubah set close teks!'))
        break
      case 'delsetclose':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x1a31d4) {
          return bufferx.reply('Fitur Khusus owner!')
        }
        if (!isSetClose(bufferx.chat, set_close)) {
          return bufferx.reply('Belum ada set close di sini..')
        }
        removeSetClose(bufferx.chat, set_close),
          _0x5ced50('#delsetclose', bufferx.sender, _cmd),
          _0x4fd82e('Sukses delete set close')
        break
      case 'kick':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          let _0x57aeee = bufferx.mentionedJid[0]
            ? bufferx.mentionedJid[0]
            : bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          await buffery
            .groupParticipantsUpdate(bufferx.chat, [_0x57aeee], 'remove')
            .then((_0x5d8020) => bufferx.reply('Sukses kick target\u2705'))
            .catch((_0x2d4e3c) => bufferx.reply('\u274C Terjadi kesalahan'))
        }
        break
      case 'add':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          let _0x179da1 = bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          await buffery
            .groupParticipantsUpdate(bufferx.chat, [_0x179da1], 'add')
            .then((_0x486892) => bufferx.reply('Sukses add member\u2705'))
            .catch((_0xbbe6d) =>
              bufferx.reply(
                '\u274C Terjadi kesalahan, mungkin nmr nya privat'
              )
            )
        }
        break
      case 'promote':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          let _0x2e329b = bufferx.mentionedJid[0]
            ? bufferx.mentionedJid[0]
            : bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          await buffery
            .groupParticipantsUpdate(bufferx.chat, [_0x2e329b], 'promote')
            .then((_0x4b2993) => bufferx.reply('Sukses promote member\u2705'))
            .catch((_0x4477fa) => bufferx.reply('\u274C Terjadi kesalahan'))
        }
        break
      case 'demote':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!_0x5b5978) {
            return bufferx.reply(mess.BotAdmin)
          }
          let _0x143cf0 = bufferx.mentionedJid[0]
            ? bufferx.mentionedJid[0]
            : bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          await buffery
            .groupParticipantsUpdate(bufferx.chat, [_0x143cf0], 'demote')
            .then((_0x579ff6) => bufferx.reply('Sukses demote admin\u2705'))
            .catch((_0x39df77) => bufferx.reply('\u274C Terjadi kesalahan'))
        }
        break
      case 'revoke':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x28c746) {
          return bufferx.reply('Fitur Khusus admin!')
        }
        if (!_0x5b5978) {
          return bufferx.reply(mess.BotAdmin)
        }
        _0x5ced50('#revoke', bufferx.sender, _cmd),
          await buffery
            .groupRevokeInvite(bufferx.chat)
            .then((_0x375f45) => {
              _0x4fd82e('Sukses menyetel tautan undangan grup ini')
            })
            .catch(() => _0x4fd82e(mess.error.api))
        break
      case 'hidetag':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746 && !_0x1a31d4) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          buffery.sendMessage(
            bufferx.chat,
            {
              text: q ? q : '',
              mentions: _0x3698c0.map((_0x1833ce) => _0x1833ce.id),
            },
            { quoted: bufferx }
          )
        }
        break
      case 'delete':
      case 'del':
        {
          if (!bufferx.quoted) {
            throw false
          }
          let {
            chat: _0x2310f3,
            fromMe: _0x300f0e,
            id: _0x5cfb3f,
            isBaileys: _0x400033,
          } = bufferx.quoted
          if (!_0x400033) {
            return bufferx.reply('Pesan tersebut bukan dikirim oleh bot!')
          }
          buffery.sendMessage(bufferx.chat, {
            delete: {
              remoteJid: bufferx.chat,
              fromMe: true,
              id: bufferx.quoted.id,
              participant: bufferx.quoted.sender,
            },
          })
        }
        break
      case 'checksewa':
      case 'ceksewa':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x130d4d) {
          return bufferx.reply('Bot tidak di sewa group ini!')
        }
        _0x5ced50('#checksewa', bufferx.sender, _cmd)
        let _0x44b0bb = ms(
            _sewa.getSewaExpired(bufferx.chat, sewa) - Date.now()
          ),
          _0x522773 =
            '*Expire :* ' +
            _0x44b0bb.days +
            ' day(s) ' +
            _0x44b0bb.hours +
            ' hour(s) ' +
            _0x44b0bb.minutes +
            ' minute(s)'
        _0x4fd82e(_0x522773)
        break
      case 'ttc':
      case 'ttt':
      case 'tictactoe':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          let _0x5946d7 = require('../lib/tictactoe')
          this.game = this.game ? this.game : {}
          if (
            Object.values(this.game).find(
              (_0x4908bf) =>
                _0x4908bf.id.startsWith('tictactoe') &&
                [_0x4908bf.game.playerX, _0x4908bf.game.playerO].includes(
                  bufferx.sender
                )
            )
          ) {
            return bufferx.reply('Kamu masih didalam game')
          }
          let _0x7a155a = Object.values(this.game).find(
            (_0x32406f) =>
              _0x32406f.state === 'WAITING' &&
              (_0x4eeed5 ? _0x32406f.name === _0x4eeed5 : true)
          )
          if (_0x7a155a) {
            bufferx.reply('Partner ditemukan!')
            _0x7a155a.o = bufferx.chat
            _0x7a155a.game.playerO = bufferx.sender
            _0x7a155a.state = 'PLAYING'
            let _0x4a307b = _0x7a155a.game.render().map((_0x53cc43) => {
                const _0x4b1b1a = {}
                return (
                  (_0x4b1b1a.X = '\u274C'),
                  (_0x4b1b1a.O = '\u2B55'),
                  (_0x4b1b1a['1'] = '1️\u20E3'),
                  (_0x4b1b1a['2'] = '2️\u20E3'),
                  (_0x4b1b1a['3'] = '3️\u20E3'),
                  (_0x4b1b1a['4'] = '4️\u20E3'),
                  (_0x4b1b1a['5'] = '5️\u20E3'),
                  (_0x4b1b1a['6'] = '6️\u20E3'),
                  (_0x4b1b1a['7'] = '7️\u20E3'),
                  (_0x4b1b1a['8'] = '8️\u20E3'),
                  (_0x4b1b1a['9'] = '9️\u20E3'),
                  _0x4b1b1a[_0x53cc43]
                )
              }),
              _0x5a252f =
                'Room ID: ' +
                _0x7a155a.id +
                '\n\n' +
                _0x4a307b.slice(0, 3).join('') +
                '\n' +
                _0x4a307b.slice(3, 6).join('') +
                '\n' +
                _0x4a307b.slice(6).join('') +
                '\n\nMenunggu @' +
                _0x7a155a.game.currentTurn.split('@')[0] +
                '\n\nKetik *nyerah* untuk menyerah dan mengakui kekalahan'
            if (_0x7a155a.x !== _0x7a155a.o) {
              await buffery.sendText(_0x7a155a.x, _0x5a252f, bufferx, {
                mentions: parseMention(_0x5a252f),
              })
            }
            await buffery.sendText(_0x7a155a.o, _0x5a252f, bufferx, {
              mentions: parseMention(_0x5a252f),
            })
          } else {
            _0x7a155a = {
              id: 'tictactoe-' + +new Date(),
              x: bufferx.chat,
              o: '',
              game: new _0x5946d7(bufferx.sender, 'o'),
              state: 'WAITING',
            }
            if (_0x4eeed5) {
              _0x7a155a.name = _0x4eeed5
            }
            bufferx.reply(
              'Menunggu partner' +
                (_0x4eeed5
                  ? ' mengetik command dibawah ini ' +
                    _0x488eb4 +
                    (_0x488eb4 + _0x50aa9b) +
                    ' ' +
                    _0x4eeed5
                  : '')
            )
            this.game[_0x7a155a.id] = _0x7a155a
          }
        }
        break
      case 'delttc':
      case 'delttt':
        {
          let _0x32b5f6 = Object.values(this.game).find(
            (_0x24063b) =>
              _0x24063b.id.startsWith('tictactoe') &&
              [_0x24063b.game.playerX, _0x24063b.game.playerO].includes(
                bufferx.sender
              )
          )
          if (!_0x32b5f6) {
            return bufferx.reply(
              'Kamu sedang tidak berada di room tictactoe !'
            )
          }
          delete this.game[_0x32b5f6.id]
          bufferx.reply('Berhasil delete session room tictactoe !')
        }
        break
      case 'casino':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (isGame(bufferx.sender, _0x1a31d4, _0x32c3ae, glimit)) {
            return bufferx.reply('Limit game kamu sudah habis')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah *' + (_0x488eb4 + _0x50aa9b) + '* @tag nominal'
            )
          }
          let _0x29d396 = bufferx.mentionedJid[0]
            ? bufferx.mentionedJid[0]
            : bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          if (fs.existsSync('./database/' + bufferx.chat + '.json')) {
            return bufferx.reply(
              'Sedang Ada Sesi, tidak dapat dijalankan secara bersamaan\nKetik *' +
                _0x488eb4 +
                'delcasino*, untuk menghapus sesi'
            )
          }
          if (!_0x1368c9[1]) {
            return bufferx.reply('Masukan Nominal Nya')
          }
          if (_0x1368c9[1].includes('-')) {
            return bufferx.reply('Jangan menggunakan -')
          }
          if (isNaN(parseInt(_0x1368c9[1]))) {
            return bufferx.reply('Nominal Harus Berupa Angka!')
          }
          var _0x456a2d = getBalance(bufferx.sender, balance),
            _0x33a42a = getBalance(bufferx.mentionedJid[0], balance)
          if (_0x456a2d < _0x1368c9[1] || _0x456a2d == 'undefined') {
            return bufferx.reply(
              'Balance Tidak Mencukupi, Kumpulkan Terlebih Dahulu\nKetik ' +
                _0x488eb4 +
                'balance, untuk mengecek Balance mu!'
            )
          }
          if (_0x33a42a < _0x1368c9[1] || _0x33a42a == 'undefined') {
            return bufferx.reply(
              'Balance Lawan Tidak Mencukupi Untuk Bermain Denganmu\nKetik ' +
                _0x488eb4 +
                'balance @tag untuk mengecek Balance lawanmu'
            )
          }
          var _0x28e733 = setCasino('' + bufferx.chat)
          _0x28e733.Z = bufferx.sender.replace('@s.whatsapp.net', '')
          _0x28e733.Y = _0x29d396
          _0x28e733.nominal = parseInt(_0x1368c9[1])
          _0x5ced50('#casino', bufferx.sender, _cmd)
          fs.writeFileSync(
            './database/casino/' + bufferx.chat + '.json',
            JSON.stringify(_0x28e733, null, 2)
          )
          gameAdd(bufferx.sender, glimit)
          var _0x3351b4 =
            '\uD83C\uDFB0 Memulai Game Casino \uD83D\uDCB0\n\n\u2022 @' +
            bufferx.sender.replace('@s.whatsapp.net', '') +
            ' Menantang ' +
            _0x4eeed5 +
            ', dengan Nominal: *$ ' +
            parseInt(_0x1368c9[1]) +
            '*\n\u2022 Ketik Y/N untuk menerima atau menolak Permainan!'
          buffery.sendMessage(
            bufferx.chat,
            {
              text: _0x3351b4,
              mentions: [bufferx.sender, _0x29d396],
            },
            { quoted: bufferx }
          )
        }
        break
      case 'delcasino':
        if (fs.existsSync('./database/casino/' + bufferx.chat + '.json')) {
          var _0x411f9a = JSON.parse(
            fs.readFileSync('./database/casino/' + bufferx.chat + '.json')
          )
          if (_0x411f9a.Z.includes(bufferx.sender)) {
            _0x5ced50('#delcasino', bufferx.sender, _cmd)
            deleteCasino(bufferx.chat)
            _0x4fd82e('Berhasil Menghapus Sesi Casino')
          } else {
            if (_0x411f9a.Y.includes(bufferx.sender)) {
              _0x5ced50('#delcasino', bufferx.sender, _cmd)
              deleteCasino(bufferx.chat)
              _0x4fd82e('Berhasil Menghapus Sesi Casino')
            } else {
              if (_0x28c746) {
                _0x5ced50('#delcasino', bufferx.sender, _cmd)
                deleteCasino(bufferx.chat)
                _0x4fd82e('Berhasil Menghapus Sesi Casino')
              } else {
                _0x1a31d4
                  ? (_0x5ced50('#delcasino', bufferx.sender, _cmd),
                    deleteCasino(bufferx.chat),
                    _0x4fd82e('Berhasil Menghapus Sesi Casino'))
                  : _0x4fd82e(
                      'Anda tidak bisa menghapus sesi casino, karena bukan pemain!'
                    )
              }
            }
          }
        } else {
          _0x4fd82e('Tidak ada sesi yang berlangsung')
        }
        break
      case 'x' :
        {
        exec('ls', (err, stdout, stderr) => {
        if (err) {
          console.error(err);
          return;
          }
          console.log(stdout);
        });
        }
         break
      case 'lirik':
      case 'liriklagu':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *judul*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' Bila Nanti'
            )
          }
          _0x4fd82e(mess.wait)
          _0x5ced50('#lirik', bufferx.sender, _cmd)
          let _0x1d3e9a = await fetchJson(
            'http://song-lyrics-api-o0m8tth8t-azharimm.vercel.app/search?q=' +
              _0x4eeed5
          )
          if (!_0x1d3e9a.data) {
            return bufferx.reply('server eror')
          }
          limitAdd(bufferx.sender, limit)
          let _0x575f63 = await fetchJson(_0x1d3e9a.data[0].songLyrics),
            {
              artist: _0x28f4a9,
              songTitle: _0x12ee34,
              songLyrics: _0x56da52,
            } = _0x575f63.data
          bufferx
            .reply(
              '*Artis:* ' +
                _0x28f4a9 +
                '\n*Title*: ' +
                _0x12ee34 +
                '\n*Lirik*: ' +
                _0x56da52
            )
            .catch((_0x3e56ce) => {
              console.log(_0x3e56ce), _0x4fd82e('Judul lagu tidak ditemukan')
            })
        }
        break
      case 'grupwa':
      case 'searchgrup':
        if (isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)) {
          return bufferx.reply(
            'Limit kamu sudah habis silahkan kirim ' +
              _0x488eb4 +
              'limit untuk mengecek limit'
          )
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *nama group*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' store'
          )
        }
        _0x4fd82e(mess.wait),
          _0x5ced50('#grupwa', bufferx.sender, _cmd),
          hxz
            .linkwa(q)
            .then(async (_0x43f548) => {
              if (_0x43f548.length == 0) {
                return bufferx.reply('Grup ' + q + ' tidak ditemukan')
              }
              var _0x42e3df = '*Hasil Pencarian Dari ' + q + '*\n\n'
              for (let _0x3ae813 of _0x43f548) {
                _0x42e3df +=
                  '*Nama :* ' +
                  _0x3ae813.nama +
                  '\n*Link :* ' +
                  _0x3ae813.link +
                  '\n\n'
              }
              _0x4fd82e(_0x42e3df)
              limitAdd(bufferx.sender, limit)
            })
            .catch((_0x18ca90) => {
              console.log(color('[ ERROR ]', 'red'), _0x18ca90)
              _0x4fd82e('Hasil pencarian dari ' + q + ' tidak ditemukan')
            })
        break
      case 'pinterest':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *text*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' Anime'
            )
          }
          bufferx.reply(mess.wait)
          let _0x4d7ddf = await pinterest(_0x4eeed5),
            _0x300dd2 = _0x4d7ddf[Math.floor(Math.random() * _0x4d7ddf.length)]
          const _0x5ea142 = { url: _0x300dd2 }
          buffery.sendMessage(
            bufferx.chat,
            {
              image: _0x5ea142,
              caption: 'Url : ' + _0x300dd2,
            },
            { quoted: bufferx }
          )
        }
        break
      case 'yts':
      case 'ytsearch':
        {
          if (!_0x4eeed5) {
            _0x4fd82e(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *text*\n\n_Contoh_\n\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' Cara membuat bot WhatsApp'
            )
          }
          let _0x3b8735 = await yts('' + _0x4eeed5),
            _0x3e0463 = _0x3b8735.all
          var _0x3d44c4 = await getBuffer(_0x3e0463[0].image)
          let _0xafd515 = _0x3e0463
            .map((_0x2c69de) => {
              switch (_0x2c69de.type) {
                case 'video':
                  return (
                    '\n\uD83D\uDCDB Title : *' +
                    _0x2c69de.title +
                    '* \n\u23F0 Durasi: ' +
                    _0x2c69de.timestamp +
                    '\n\uD83D\uDE80 Diupload ' +
                    _0x2c69de.ago +
                    '\n\uD83D\uDE0E Views : ' +
                    _0x2c69de.views +
                    '\n\uD83C\uDF00 Url : ' +
                    _0x2c69de.url +
                    '\n      '
                  ).trim()
                case 'channel':
                  return (
                    '\n\uD83D\uDCDB Channel : *' +
                    _0x2c69de.name +
                    '*\n\uD83C\uDF00 Url : ' +
                    _0x2c69de.url +
                    '\n\uD83D\uDC7B Subscriber : ' +
                    _0x2c69de.subCountLabel +
                    ' (' +
                    _0x2c69de.subCount +
                    ')\n\uD83C\uDFA6 Total Video : ' +
                    _0x2c69de.videoCount +
                    '\n'
                  ).trim()
              }
            })
            .filter((_0x2a30c0) => _0x2a30c0)
            .join('\n----------------------------------------\n')
          const _0x58a52b = {
            image: _0x3d44c4,
            caption: _0xafd515,
          }
          buffery
            .sendMessage(bufferx.chat, _0x58a52b, { quoted: bufferx })
            .catch((_0x169f67) => {
              _0x4fd82e('Not found')
            })
        }
        break
      case 'cecan':
      case 'cewek':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x4fd82e(mess.wait)
          _0x5ced50('#cecan', bufferx.sender, _cmd)
          var _0x4c43d8 = ['cewe korea', 'cewe china', 'cewe Thailand']
          let _0x523a15 = await pinterest(
              _0x4c43d8[Math.floor(Math.random() * _0x4c43d8.length)]
            ),
            _0x4f8659 = _0x523a15[Math.floor(Math.random() * _0x523a15.length)]
          const _0x251eaa = { url: _0x4f8659 }
          const _0x56ad41 = {
            caption: 'Random Cewe Cantik',
            image: _0x251eaa,
          }
          buffery
            .sendMessage(bufferx.chat, _0x56ad41, { quoted: bufferx })
            .catch((_0x3ecaa4) => {
              _0x4fd82e(mess.error.api)
            })
          limitAdd(bufferx.sender, limit)
        }
        break
      case 'cogan':
      case 'cowok':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x4fd82e(mess.wait)
          _0x5ced50('#cogan', bufferx.sender, _cmd)
          var _0x4c43d8 = ['cowo korea', 'cowo china', 'cowo Thailand']
          let _0x4026c4 = await pinterest(
              _0x4c43d8[Math.floor(Math.random() * _0x4c43d8.length)]
            ),
            _0x10f90d = _0x4026c4[Math.floor(Math.random() * _0x4026c4.length)]
          const _0x14537a = { url: _0x10f90d }
          const _0x8baf2c = {
            caption: 'Random Cogan',
            image: _0x14537a,
          }
          buffery
            .sendMessage(bufferx.chat, _0x8baf2c, { quoted: bufferx })
            .catch((_0x4766b2) => {
              _0x4fd82e(mess.error.api)
            })
          limitAdd(bufferx.sender, limit)
        }
        break
      case 'waifu':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          _0x4fd82e(mess.wait)
          _0x5ced50('#waifu', bufferx.sender, _cmd)
          var _0x24d884 = (await axios.get('https://waifu.pics/api/sfw/waifu'))
            .data.url
          const _0x53fe4e = { url: _0x24d884 }
          const _0x4aae04 = {
            caption: 'Random Waifu',
            image: _0x53fe4e,
          }
          buffery
            .sendMessage(bufferx.chat, _0x4aae04, { quoted: bufferx })
            .catch((_0x1b8eeb) => {
              console.log(color('[ ERROR ]', 'red'), _0x1b8eeb)
              _0x4fd82e(mess.error.api)
            })
          limitAdd(bufferx.sender, limit)
        }
        break
      case 'topglobal':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply(mess.OnlyGrup)
          }
          balance.sort((_0x1c8d46, _0x4b1aa7) =>
            _0x1c8d46.balance < _0x4b1aa7.balance ? 1 : -1
          )
          let _0xa9f3a9 =
              '*\u2500\u2500 \u300C TOPGLOBAL BALANCE \u300D \u2500\u2500*\n\n',
            _0x4875bb = []
          var _0xff73b8 = 10
          if (balance.length < 10) {
            _0xff73b8 = balance.length
          }
          for (let _0xd1728b = 0; _0xd1728b < _0xff73b8; _0xd1728b++) {
            _0xa9f3a9 +=
              _0xd1728b +
              1 +
              '. @' +
              balance[_0xd1728b].id.split('@')[0] +
              '\n=> Balance : $' +
              balance[_0xd1728b].balance +
              '\n\n'
            _0x4875bb.push(balance[_0xd1728b].id)
          }
          buffery.sendTextWithMentions(bufferx.chat, _0xa9f3a9, bufferx)
        }
        break
      case 'toplocal':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply(mess.OnlyGrup)
          }
          balance.sort((_0x332809, _0x47cde9) =>
            _0x332809.balance < _0x47cde9.balance ? 1 : -1
          )
          let _0x482b08 =
              '*\u2500\u2500 \u300C TOPLOCAL BALANCE \u300D \u2500\u2500*\n\n',
            _0x27984d = []
          var _0xff73b8 = 10
          if (balance.length < 10) {
            _0xff73b8 = balance.length
          }
          let _0x4b78d6 = _0x13f6f4.map((_0x14c75b) => _0x14c75b.id)
          for (let _0x137a37 = 0; _0x137a37 < _0xff73b8; _0x137a37++) {
            _0x4b78d6.includes(balance[_0x137a37].id) &&
              ((_0x482b08 +=
                _0x137a37 +
                1 +
                '. @' +
                balance[_0x137a37].id.split('@')[0] +
                '\n=> Balance : $' +
                balance[_0x137a37].balance +
                '\n\n'),
              _0x27984d.push(balance[_0x137a37].id))
          }
          buffery.sendTextWithMentions(bufferx.chat, _0x482b08, bufferx)
        }
        break
      case 'buylimit':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *jumlah limit yang ingin dibeli*\n\nHarga 1 limit = $50 balance'
            )
          }
          if (_0x4eeed5.includes('-')) {
            return bufferx.reply('Jangan menggunakan -')
          }
          if (isNaN(_0x4eeed5)) {
            return bufferx.reply('Harus berupa angka')
          }
          if (_0x1368c9[0] === 'infinity') {
            return bufferx.reply('Yahaha saya ndak bisa di tipu')
          }
          let _0xb63644 = Number(parseInt(_0x4eeed5) * 50)
          if (getBalance(bufferx.sender, balance) < _0xb63644) {
            return bufferx.reply(
              'Balance kamu tidak mencukupi untuk pembelian ini'
            )
          }
          _0x5ced50('#buylimit', bufferx.sender, _cmd)
          kurangBalance(bufferx.sender, _0xb63644, balance)
          giveLimit(bufferx.sender, parseInt(_0x4eeed5), limit)
          _0x4fd82e(
            'Pembeliaan limit sebanyak ' +
              _0x4eeed5 +
              ' berhasil\n\nSisa Balance : $' +
              getBalance(bufferx.sender, balance) +
              '\nSisa Limit : ' +
              getLimit(bufferx.sender, _0x1ebfe6, limit) +
              '/' +
              _0x1ebfe6
          )
        }
        break
      case 'buygamelimit':
      case 'buyglimit':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *jumlah game limit yang ingin dibeli*\n\nHarga 1 game limit = $50 balance\nPajak $1 / $10'
            )
          }
          if (_0x4eeed5.includes('-')) {
            return bufferx.reply('Jangan menggunakan -')
          }
          if (isNaN(_0x4eeed5)) {
            return bufferx.reply('Harus berupa angka')
          }
          if (_0x4eeed5 === 'infinity') {
            return bufferx.reply('Yahaha saya ndak bisa di tipu')
          }
          let _0x1c645f = Number(parseInt(_0x4eeed5) * 50)
          if (getBalance(bufferx.sender, balance) < _0x1c645f) {
            return bufferx.reply(
              'Balance kamu tidak mencukupi untuk pembelian ini'
            )
          }
          _0x5ced50('#buygamelimit', bufferx.sender, _cmd)
          kurangBalance(bufferx.sender, _0x1c645f, balance)
          givegame(bufferx.sender, parseInt(_0x4eeed5), glimit)
          _0x4fd82e(
            'Pembeliaan game limit sebanyak ' +
              _0x4eeed5 +
              ' berhasil\n\nSisa Balance : $' +
              getBalance(bufferx.sender, balance) +
              '\nSisa Game Limit : ' +
              cekGLimit(bufferx.sender, _0x32c3ae, glimit) +
              '/' +
              _0x32c3ae
          )
        }
        break
      case 'transfer':
      case 'tf':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' +
                (_0x488eb4 + _0x50aa9b) +
                ' *@tag nominal*\n\nContoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' @62918838818 2000'
            )
          }
          let _0x1747c3 = bufferx.mentionedJid[0]
            ? bufferx.mentionedJid[0]
            : bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          if (!_0x1747c3) {
            return bufferx.reply('Tag orang yang ingin di transfer balance')
          }
          if (!_0x1368c9[1]) {
            return bufferx.reply('Masukkan nominal nya!')
          }
          if (isNaN(_0x1368c9[1])) {
            return bufferx.reply('Nominal harus berupa angka!')
          }
          if (_0x1368c9[1] === 'infinity') {
            return bufferx.reply('Yahaha saya ndak bisa di tipu')
          }
          if (_0x1368c9[1].includes('-')) {
            return bufferx.reply('Jangan menggunakan -')
          }
          var _0x456a2d = getBalance(bufferx.sender, balance)
          if (_0x456a2d < _0x1368c9[1] || _0x456a2d == 'undefined') {
            return bufferx.reply(
              'Balance Kamu Tidak Mencukupi Untuk Transfer Sebesar $' +
                _0x1368c9[1] +
                ', Kumpulkan Terlebih Dahulu\nKetik ' +
                _0x488eb4 +
                'balance, untuk mengecek Balance mu!'
            )
          }
          _0x5ced50('#transfer', bufferx.sender, _cmd)
          kurangBalance(bufferx.sender, parseInt(_0x4eeed5), balance)
          addBalance(_0x1747c3, parseInt(_0x1368c9[1]), balance)
          buffery.sendTextWithMentions(
            bufferx.chat,
            'Sukses transfer balance sebesar ' +
              _0x1368c9[1] +
              ' kepada @' +
              _0x1747c3.split('@')[0],
            bufferx
          )
        }
        break
      case 'limit':
      case 'balance':
      case 'ceklimit':
      case 'cekbalance': {
        var _0x122cc6 = await getBalance(bufferx.sender, balance),
          _0x4f2c84 =
            getLimit(bufferx.sender, _0x1ebfe6, limit) + '/' + _0x1ebfe6
        _0x4fd82e(
          '\uD83D\uDCB3 Limit : ' +
            (_0x220fef ? 'Unlimited' : _0x4f2c84) +
            '\n\uD83D\uDD79️ Limit Game : ' +
            cekGLimit(bufferx.sender, _0x32c3ae, glimit) +
            '/' +
            _0x32c3ae +
            '\n\uD83C\uDFE6 Balance : $' +
            _0x122cc6 +
            '\n\nKamu dapat membeli limit dengan ' +
            _0x488eb4 +
            'buylimit *jumlah* dan ' +
            _0x488eb4 +
            'buyglimit *jumlah* untuk membeli game limit\n\n*Example :*\n' +
            _0x488eb4 +
            'buylimit 1\n' +
            _0x488eb4 +
            'buyglimit 1\n\n*Note :*\n\u2022 Harga 1 limit = $50 balance'
        )
        break
      }
      case 'fitnah':
        if (!bufferx.isGroup) {
          return bufferx.reply('Fitur Khusus Group!')
        }
        if (!_0x4eeed5) {
          return buffery.sendTextWithMentions(
            bufferx.chat,
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *@tag|pesantarget|pesanbot*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' @' +
              bufferx.sender.split('@')[0] +
              '|enak ga semalem|enak banget',
            bufferx
          )
        }
        var _0x3c2cc = _0x4eeed5.split('|')[0],
          _0x221cb6 = _0x4eeed5.split('|')[1],
          _0x949cfe = _0x4eeed5.split('|')[2]
        if (!_0x3c2cc.startsWith('@')) {
          return bufferx.reply('Tag orangnya')
        }
        if (!_0x221cb6) {
          return bufferx.reply('Masukkan pesan target!')
        }
        if (!_0x949cfe) {
          return bufferx.reply('Masukkan pesan bot!')
        }
        var _0x4e9be9 = parseMention(_0x221cb6)
        _0x5ced50('#fitnah', bufferx.sender, _cmd)
        const _0x197dc3 = { mentionedJid: _0x4e9be9 }
        const _0x513d49 = {}
        ;(_0x513d49.text = '' + _0x221cb6), (_0x513d49.contextInfo = _0x197dc3)
        const _0x2fbfca = { extemdedTextMessage: _0x513d49 }
        var _0x2202d2 = {
          key: {
            fromMe: false,
            participant: '' + parseMention(_0x3c2cc),
            remoteJid: bufferx.chat ? bufferx.chat : '',
          },
          message: _0x2fbfca,
        }
        const _0x1b0bdb = { conversation: '' + _0x221cb6 }
        var _0x5929ba = {
          key: {
            fromMe: false,
            participant: '' + parseMention(_0x3c2cc),
            remoteJid: bufferx.chat ? bufferx.chat : '',
          },
          message: _0x1b0bdb,
        }
        const _0x3f28d2 = {}
        ;(_0x3f28d2.text = _0x949cfe),
          (_0x3f28d2.mentions = _0x4e9be9),
          buffery.sendMessage(bufferx.chat, _0x3f28d2, {
            quoted: _0x4e9be9.length > 2 ? _0x2202d2 : _0x5929ba,
          })
        break
      case 'nowa':
        if (!_0x220fef) {
          return bufferx.reply(mess.OnlyPrem)
        }
        if (!_0x4eeed5) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *nomor*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' 628XXXXXXXXXX'
          )
        }
        if (!_0x4eeed5.includes('x')) {
          return bufferx.reply('Misal 6285xxx')
        }
        _0x4fd82e(mess.wait), _0x5ced50('#nowa', bufferx.sender, _cmd)
        function _0x970c8f(_0x30274d, _0x3e9cd1) {
          return _0x30274d.split(_0x3e9cd1).length - 1
        }
        var _0x534ab7 = _0x1ff3bf.split('x')[0],
          _0x534eb2 = _0x1ff3bf.split('x')[_0x970c8f(_0x1ff3bf, 'x')]
            ? _0x1ff3bf.split('x')[_0x970c8f(_0x1ff3bf, 'x')]
            : '',
          _0x3b2d17 = _0x970c8f(_0x1ff3bf, 'x'),
          _0x473fd3
        if (_0x3b2d17 == 1) {
          _0x473fd3 = 10
        } else {
          if (_0x3b2d17 == 2) {
            _0x473fd3 = 100
          } else {
            if (_0x3b2d17 == 3) {
              _0x473fd3 = 1000
            }
          }
        }
        var _0x45b55a = 'List Nomer\n\nPunya Bio/status/info\n',
          _0x31ed24 =
            '\nTanpa Bio/status/info || \nHey there! I am using WhatsApp.\n',
          _0x1f565a = '\nTidak Terdaftar\n'
        for (let _0x3c8404 = 0; _0x3c8404 < _0x473fd3; _0x3c8404++) {
          var _0x2dcdea = ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
            _0x206418 = _0x2dcdea[Math.floor(Math.random() * _0x2dcdea.length)],
            _0x45d46b = _0x2dcdea[Math.floor(Math.random() * _0x2dcdea.length)],
            _0x72a3c8 = _0x2dcdea[Math.floor(Math.random() * _0x2dcdea.length)],
            _0x444d48 = _0x2dcdea[Math.floor(Math.random() * _0x2dcdea.length)],
            _0x2dd9ad
          if (_0x3b2d17 == 1) {
            _0x2dd9ad = '' + _0x206418
          } else {
            if (_0x3b2d17 == 2) {
              _0x2dd9ad = '' + _0x206418 + _0x45d46b
            } else {
              if (_0x3b2d17 == 3) {
                _0x2dd9ad = '' + _0x206418 + _0x45d46b + _0x72a3c8
              } else {
                _0x3b2d17 == 4 &&
                  (_0x2dd9ad =
                    '' + _0x206418 + _0x45d46b + _0x72a3c8 + _0x444d48)
              }
            }
          }
          var _0x456a2d = await buffery.onWhatsApp(
              '' + _0x534ab7 + _0x3c8404 + _0x534eb2 + '@s.whatsapp.net'
            ),
            _0x3ff2cc = _0x456a2d.length !== 0 ? _0x456a2d : false
          try {
            try {
              var _0x392810 = await buffery.fetchStatus(_0x456a2d[0].jid)
            } catch {
              var _0x392810 = '401'
            }
            if (_0x392810 == '401' || _0x392810.status.length == 0) {
              _0x31ed24 += 'wa.me/' + _0x456a2d[0].jid.split('@')[0] + '\n'
              console.log(
                '-' + _0x3c8404 + ') ' + _0x534ab7 + _0x3c8404 + _0x534eb2,
                color(' [REGISTERED]', 'green')
              )
            } else {
              if (_0x3b2d17 == 6) {
                var _0x38f857 =
                  '' +
                  moment(_0x392810.setAt)
                    .tz('Asia/Jakarta')
                    .format('ddd DD MMM YYYY')
                _0x38f857.endsWith('2009') &&
                  ((_0x45b55a +=
                    'wa.me/' +
                    _0x456a2d[0].jid.split('@')[0] +
                    '\nBio Name : ' +
                    _0x392810.status +
                    '\nTahun : ' +
                    moment(_0x392810.setAt)
                      .tz('Asia/Jakarta')
                      .format('ddd DD MMM YYYY') +
                    '\n\n'),
                  console.log(
                    '-' + _0x3c8404 + ') ' + _0x534ab7 + _0x3c8404 + _0x534eb2,
                    color(' [REGISTERED]', 'green')
                  ))
              } else {
                _0x45b55a +=
                  'wa.me/' +
                  _0x456a2d[0].jid.split('@')[0] +
                  '\nBio Name : ' +
                  _0x392810.status +
                  '\nTahun : ' +
                  moment(_0x392810.setAt)
                    .tz('Asia/Jakarta')
                    .format('ddd DD MMM YYYY') +
                  '\n\n'
                console.log(
                  '-' + _0x3c8404 + ') ' + _0x534ab7 + _0x3c8404 + _0x534eb2,
                  color(' [REGISTERED]', 'green')
                )
              }
            }
          } catch {
            _0x1f565a += '' + _0x534ab7 + _0x3c8404 + _0x534eb2 + '\n'
            console.log(
              '-' + _0x3c8404 + ') ' + _0x534ab7 + _0x3c8404 + _0x534eb2,
              color(' [NOT REGISTERED]', 'red')
            )
          }
        }
        _0x4fd82e('' + _0x45b55a + _0x31ed24 + _0x1f565a)
        break
      case 'q':
      case 'quoted':
        {
          if (!bufferx.quoted) {
            return bufferx.reply('Reply Pesannya!!')
          }
          let _0x196125 = await buffery.serializeM(
            await bufferx.getQuotedObj()
          )
          if (!_0x196125.quoted) {
            return bufferx.reply(
              'Pesan Yang anda reply tidak mengandung reply'
            )
          }
          await _0x196125.quoted.copyNForward(bufferx.chat, true)
        }
        break
      case 'fakehidetag':
        if (!_0x220fef) {
          return rely(mess.OnlyPrem)
        }
        if (!bufferx.isGroup) {
          return bufferx.reply(mess.OnlyGrup)
        }
        if (!_0x4eeed5) {
          return buffery.sendTextWithMentions(
            bufferx.chat,
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *@tag|text*\n\n_Contoh_\n\n' +
              (_0x488eb4 + _0x50aa9b) +
              ' @' +
              bufferx.sender.split('@')[0] +
              '|Halo',
            bufferx
          )
        }
        var _0x3c2cc = _0x4eeed5.split('|')[0],
          _0x1ff3bf = _0x4eeed5.split('|')[1]
        if (!_0x3c2cc.startsWith('@')) {
          return bufferx.reply('Tag orangnya')
        }
        var _0x2cf609 = []
        _0x13f6f4.map((_0x13abe) => _0x2cf609.push(_0x13abe.id))
        var _0x4e9be9 = parseMention(_0x221cb6)
        _0x5ced50('#fakehidetag', bufferx.sender, _cmd)
        const _0x1c5054 = { mentionedJid: _0x4e9be9 }
        const _0x31802d = {}
        ;(_0x31802d.text = _0x488eb4 + 'hidetag ' + _0x1ff3bf),
          (_0x31802d.contextInfo = _0x1c5054)
        const _0x307885 = { extemdedTextMessage: _0x31802d }
        var _0x2202d2 = {
          key: {
            fromMe: false,
            participant: '' + parseMention(_0x3c2cc),
            remoteJid: bufferx.chat ? bufferx.chat : '',
          },
          message: _0x307885,
        }
        const _0x23e7b0 = { conversation: _0x488eb4 + 'hidetag ' + _0x1ff3bf }
        var _0x5929ba = {
          key: {
            fromMe: false,
            participant: '' + parseMention(_0x3c2cc),
            remoteJid: bufferx.chat ? bufferx.chat : '',
          },
          message: _0x23e7b0,
        }
        const _0x38d8b5 = {}
        ;(_0x38d8b5.text = _0x1ff3bf ? _0x1ff3bf : ''),
          (_0x38d8b5.mentions = _0x2cf609),
          buffery.sendMessage(bufferx.chat, _0x38d8b5, {
            quoted: _0x4e9be9.length > 2 ? _0x2202d2 : _0x5929ba,
          })
        break
      case 'react':
        if (!_0x220fef) {
          return rely(mess.OnlyPrem)
        }
        if (!bufferx.quoted) {
          return bufferx.reply('Balas pesannya')
        }
        if (!_0x4eeed5) {
          return bufferx.reply('Masukkan 1 emoji')
        }
        if (!_0x566458(_0x4eeed5)) {
          return bufferx.reply('Itu bukan emoji!')
        }
        if (_0x566458(_0x4eeed5).length > 1) {
          return bufferx.reply('Satu aja emojinya')
        }
        _0x5ced50('#react', bufferx.sender, _cmd)
        const _0x53c096 = {}
        ;(_0x53c096.remoteJid = bufferx.chat),
          (_0x53c096.fromMe = bufferx.key.fromMe),
          (_0x53c096.id = _0x4f0491.id)
        const _0x2ef8c6 = {}
        ;(_0x2ef8c6.key = _0x53c096), (_0x2ef8c6.text = _0x4eeed5)
        const _0x4aed80 = { reactionMessage: _0x2ef8c6 }
        var _0xc56287 = _0x4aed80
        buffery.sendMessageFromContent(bufferx.chat, _0xc56287)
        break
      case 'setcmd':
        {
          if (!bufferx.quoted) {
            return bufferx.reply('Reply Pesan!')
          }
          if (!bufferx.quoted.fileSha256) {
            return bufferx.reply('SHA256 Hash Missing')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Contoh ' + (_0x488eb4 + _0x50aa9b) + ' .menu'
            )
          }
          let _0xc6184f = bufferx.quoted.fileSha256.toString('base64')
          if (db.data.sticker[_0xc6184f] && db.data.sticker[_0xc6184f].locked) {
            return bufferx.reply(
              'You have no permission to change this sticker command'
            )
          }
          db.data.sticker[_0xc6184f] = {
            text: _0x4eeed5,
            mentionedJid: bufferx.mentionedJid,
            creator: bufferx.sender,
            at: +new Date(),
            locked: false,
          }
          bufferx.reply('Done!')
        }
        break
      case 'delcmd':
        {
          let _0x3388a2 = bufferx.quoted.fileSha256.toString('base64')
          if (!_0x3388a2) {
            return bufferx.reply('SHA256 Hash Missing')
          }
          if (db.data.sticker[_0x3388a2] && db.data.sticker[_0x3388a2].locked) {
            return bufferx.reply(
              'You have no permission to change this sticker command'
            )
          }
          delete db.data.sticker[_0x3388a2]
          bufferx.reply('Done!')
        }
        break
      case 'join':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' + (_0x488eb4 + _0x50aa9b) + ' _linkgrup_'
            )
          }
          if (!isUrl(_0x1368c9[0]) && !_0x1368c9[0].includes('whatsapp.com')) {
            return bufferx.reply(mess.error.Iv)
          }
          bufferx.reply(mess.wait)
          let _0x311b94 = _0x1368c9[0].split('https://chat.whatsapp.com/')[1]
          await buffery
            .groupAcceptInvite(_0x311b94)
            .then((_0x2d3656) => bufferx.reply(jsonformat(_0x2d3656)))
            .catch((_0x130de7) => bufferx.reply(jsonformat(_0x130de7)))
        }
        break
      case 'leave':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          await buffery
            .groupLeave(bufferx.chat)
            .then((_0x53a92a) => bufferx.reply(jsonformat(_0x53a92a)))
            .catch((_0x4b465e) => bufferx.reply(jsonformat(_0x4b465e)))
        }
        break
      case 'public':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          buffery.public = true
          bufferx.reply('Sukse Change To Public Mode')
        }
        break
      case 'self':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          buffery.public = false
          bufferx.reply('Sukses Change To Self Mode')
        }
        break
      case 'setppbot':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4f0491) {
            return bufferx.reply(
              'Kirim/Reply Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (!/image/.test(_0x11ccef)) {
            return bufferx.reply(
              'Kirim/Reply Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          if (/webp/.test(_0x11ccef)) {
            return bufferx.reply(
              'Kirim/Reply Image Dengan Caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          let _0x187cd9 = await buffery.downloadAndSaveMediaMessage(_0x4f0491)
          const _0x1b8314 = { url: _0x187cd9 }
          await buffery
            .updateProfilePicture(_0x4261cd, _0x1b8314)
            .catch((_0x26cb73) => fs.unlinkSync(_0x187cd9))
          bufferx.reply('Done')
        }
        break
      case 'nsfw':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746 && !_0x1a31d4) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (_0x1368c9[0] === 'on') {
            if (_0x3f6ba9) {
              return bufferx.reply('Udh on di group ini')
            }
            _nsfw.push(bufferx.chat)
            fs.writeFileSync('./database/nsfw.json', JSON.stringify(_nsfw))
            _0x4fd82e('Nsfw berhasil di aktifkan di group ini')
          } else {
            if (_0x1368c9[0] === 'off') {
              if (!_0x3f6ba9) {
                return bufferx.reply('Udh off di group ini')
              }
              _nsfw.splice(bufferx.chat, 1)
              fs.writeFileSync('./database/nsfw.json', JSON.stringify(_nsfw))
              _0x4fd82e('Nsfw berhasil di nonaktifkan di group ini')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'autobio':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (_0x1368c9[0] === 'on') {
            if (bufferc.autobio === true) {
              return bufferx.reply('Udh on')
            }
            bufferc.autobio = true
            _0x4fd82e('Autobio berhasil diaktifkan')
          } else {
            if (_0x1368c9[0] === 'off') {
              if (bufferc.autobio === false) {
                return bufferx.reply('Udh off')
              }
              bufferc.autobio = false
              _0x4fd82e('Autobio berhasil dinonaktifkan')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'anticall':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (_0x1368c9[0] === 'on') {
            if (bufferc.anticall === true) {
              return bufferx.reply('Udh on')
            }
            bufferc.anticall = true
            _0x4fd82e('Anticall berhasil diaktifkan')
          } else {
            if (_0x1368c9[0] === 'off') {
              if (bufferc.anticall === false) {
                return bufferx.reply('Udh off')
              }
              bufferc.anticall = false
              _0x4fd82e('Anticall berhasil dinonaktifkan')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'autorespond':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (_0x1368c9[0] === 'on') {
            if (bufferc.autorespond === true) {
              return bufferx.reply('Udh on')
            }
            bufferc.autorespond = true
            _0x4fd82e('Autorespond berhasil diaktifkan')
          } else {
            if (_0x1368c9[0] === 'off') {
              if (bufferc.autorespond === false) {
                return bufferx.reply('Udh off')
              }
              bufferc.autorespond = false
              _0x4fd82e('Autorespond berhasil dinonaktifkan')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'autoblok':
      case 'autoblok212':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (_0x1368c9[0] === 'on') {
            if (bufferc.autoblok212 === true) {
              return bufferx.reply('Udh on')
            }
            bufferc.autoblok212 = true
            _0x4fd82e('Autoblok berhasil diaktifkan')
          } else {
            if (_0x1368c9[0] === 'off') {
              if (bufferc.autoblok212 === false) {
                return bufferx.reply('Udh off')
              }
              bufferc.autoblok212 = false
              _0x4fd82e('Autoblok berhasil dinonaktifkan')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'autoread':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (_0x1368c9[0] === 'on') {
            if (bufferc.autoread === true) {
              return bufferx.reply('Udh on')
            }
            bufferc.autoread = true
            _0x4fd82e('Autoread berhasil diaktifkan')
          } else {
            if (_0x1368c9[0] === 'off') {
              if (bufferc.autoread === false) {
                return bufferx.reply('Udh off')
              }
              bufferc.autoread = false
              _0x4fd82e('Autoread berhasil dinonaktifkan')
            } else {
              bufferx.reply(
                _0x488eb4 +
                  _0x50aa9b +
                  ' on -- _mengaktifkan_\n' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' off -- _Menonaktifkan_'
              )
            }
          }
        }
        break
      case 'addstiker':
      case 'addsticker':
      case 'addstik':
        {
          if (!bufferx.key.fromMe && !_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!/webp/.test(_0x11ccef)) {
            return _0x4fd82e('Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          if (_0x4eeed5.includes('|')) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          let _0xf051a6 = await buffery.downloadMediaMessage(_0x4f0491)
          setiker.push('' + _0x4eeed5)
          fs.writeFileSync('./database/' + _0x4eeed5 + '.webp', _0xf051a6)
          fs.writeFileSync('./database/stik.json', JSON.stringify(setiker))
          _0x4fd82e(
            'Sukses Menambahkan Sticker\nCek dengan cara ' +
              _0x488eb4 +
              'liststik'
          )
        }
        break
      case 'liststik':
      case 'liststiker':
      case 'liststc': {
        _0x1ff3bf = '*STICKER LIST :*\n\n'
        for (let _0x51c8a4 of setiker) {
          _0x1ff3bf += '- ' + _0x51c8a4 + '\n'
        }
        _0x1ff3bf +=
          '\n*Total : ' +
          setiker.length +
          '*\n\n_Untuk mengambil sticker silahkan kirim pesan sesuai list stiker di atas_'
        _0x4fd82e(_0x1ff3bf)
        break
      }
      case 'addfoto':
      case 'addimage':
      case 'addphoto':
      case 'addimg':
        {
          if (!bufferx.key.fromMe && !_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!/image/.test(_0x11ccef)) {
            return _0x4fd82e('Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          if (_0x4eeed5.includes('|')) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          let _0x13754c = await buffery.downloadMediaMessage(_0x4f0491)
          imagenye.push('' + _0x4eeed5)
          fs.writeFileSync('./database/' + _0x4eeed5 + '.jpg', _0x13754c)
          fs.writeFileSync('./database/image.json', JSON.stringify(imagenye))
          _0x4fd82e(
            'Sukses Menambahkan Image\nCek dengan cara ' + _0x488eb4 + 'listimg'
          )
        }
        break
      case 'listimage':
      case 'imagelist':
      case 'listimg': {
        _0x1ff3bf = '*IMAGE LIST :*\n\n'
        for (let _0x22ed18 of imagenye) {
          _0x1ff3bf += '- ' + _0x22ed18 + '\n'
        }
        _0x1ff3bf +=
          '\n*Total : ' +
          imagenye.length +
          '*\n\n_Untuk mengambil image silahkan kirim pesan sesuai list image di atas_'
        _0x4fd82e(_0x1ff3bf)
        break
      }
      case 'addvideo':
      case 'addvidio':
      case 'addvid':
        {
          if (!bufferx.key.fromMe && !_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!/video/.test(_0x11ccef)) {
            return _0x4fd82e('Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo')
          }
          if ((_0x4f0491.msg || _0x4f0491).seconds > 31) {
            return bufferx.reply('Maksimal 30 detik')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          if (_0x4eeed5.includes('|')) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          let _0x243efd = await buffery.downloadMediaMessage(_0x4f0491)
          videonye.push('' + _0x4eeed5)
          fs.writeFileSync('./database/' + _0x4eeed5 + '.mp4', _0x243efd)
          fs.writeFileSync('./database/video.json', JSON.stringify(videonye))
          _0x4fd82e(
            'Sukses Menambahkan Video\nCek dengan cara ' + _0x488eb4 + 'listvid'
          )
        }
        break
      case 'videolist':
      case 'listvidio':
      case 'listvid':
      case 'listvideo': {
        _0x1ff3bf = '*VIDEO LIST :*\n\n'
        for (let _0x5b7f93 of videonye) {
          _0x1ff3bf += '- ' + _0x5b7f93 + '\n'
        }
        _0x1ff3bf +=
          '\n*Total : ' +
          videonye.length +
          '*\n\n_Untuk mengambil video silahkan kirim pesan sesuai list video di atas_'
        _0x4fd82e(_0x1ff3bf)
        break
      }
      case 'addaud':
      case 'addaudio':
      case 'addvn':
        {
          if (!bufferx.key.fromMe && !_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!/audio/.test(_0x11ccef)) {
            return _0x4fd82e('Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo')
          }
          if ((_0x4f0491.msg || _0x4f0491).seconds > 31) {
            return bufferx.reply('Maksimal 30 detik')
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          if (_0x4eeed5.includes('|')) {
            return bufferx.reply(
              'Contoh : ' + (_0x488eb4 + _0x50aa9b) + ' halo'
            )
          }
          let _0x4f4d26 = await buffery.downloadMediaMessage(_0x4f0491)
          audionye.push('' + _0x4eeed5)
          fs.writeFileSync('./database/' + _0x4eeed5 + '.mp3', _0x4f4d26)
          fs.writeFileSync('./database/vn.json', JSON.stringify(audionye))
          _0x4fd82e(
            'Sukses Menambahkan Vn / audio \nCek dengan cara ' +
              _0x488eb4 +
              'listvn'
          )
        }
        break
      case 'listvn':
      case 'listaudio': {
        _0x1ff3bf = '*AUDIO LIST :*\n\n'
        for (let _0x442caa of audionye) {
          _0x1ff3bf += '- ' + _0x442caa + '\n'
        }
        _0x1ff3bf +=
          '\n*Total : ' +
          audionye.length +
          '*\n\n_Untuk mengambil audio silahkan kirim pesan sesuai list audio di atas_'
        _0x4fd82e(_0x1ff3bf)
        break
      }
      case 'bcimage':
      case 'bcimg':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Reply foto dengan caption ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          if (!/image/.test(_0x11ccef)) {
            return bufferx.reply(
              'Reply foto dengan caption ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          let _0x23e3f4 = await bufferb.chats
              .all()
              .map((_0x4099ba) => _0x4099ba.id),
            _0x232cc2 = await buffery.downloadAndSaveMediaMessage(_0x4f0491),
            _0xa15d90 = fs.readFileSync(_0x232cc2)
          for (let _0x4b0b56 of _0x23e3f4) {
            let _0x2bb54b = '\u300C BROADCAST \u300D\n\n' + _0x4eeed5
            const _0x4b2383 = {
              image: _0xa15d90,
              caption: _0x2bb54b,
            }
            const _0x5f0ccb = { quoted: bufferx }
            buffery.sendMessage(_0x4b0b56, _0x4b2383, _0x5f0ccb)
          }
          bufferx.reply('Sukses Broadcast')
        }
        break
      case 'bcvideo':
      case 'bcvid':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Reply video dengan caption ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          if (!/video/.test(_0x11ccef)) {
            return bufferx.reply(
              'Reply video dengan caption ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          let _0x2d9265 = await bufferb.chats
              .all()
              .map((_0x418473) => _0x418473.id),
            _0x337958 = await buffery.downloadAndSaveMediaMessage(_0x4f0491),
            _0x6a2c00 = fs.readFileSync(_0x337958)
          for (let _0x52507f of _0x2d9265) {
            let _0x2ba201 = '\u300C BROADCAST \u300D\n\n' + _0x4eeed5
            const _0x4ffae7 = {
              video: _0x6a2c00,
              caption: _0x2ba201,
              mimetype: 'video/mp4',
              duration: 909090909,
            }
            const _0x5aad1d = { quoted: bufferx }
            buffery.sendMessage(_0x52507f, _0x4ffae7, _0x5aad1d)
          }
          bufferx.reply('Sukses Broadcast')
        }
        break
      case 'bcaudio':
      case 'bcaud':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!/audio/.test(_0x11ccef)) {
            return bufferx.reply(
              'Reply audio dengan caption ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          let _0x41d45a = await bufferb.chats
              .all()
              .map((_0x340fb3) => _0x340fb3.id),
            _0x3915aa = await buffery.downloadAndSaveMediaMessage(_0x4f0491),
            _0x3df25f = fs.readFileSync(_0x3915aa)
          for (let _0x50d8c6 of _0x41d45a) {
            let _0x5de20f = '\u300C BROADCAST \u300D\n\n' + _0x4eeed5
            const _0x5cfb11 = {
              audio: _0x3df25f,
              mimetype: 'audio/mpeg',
              ptt: false,
              duration: 909090909,
            }
            const _0x38f724 = { quoted: bufferx }
            buffery.sendMessage(_0x50d8c6, _0x5cfb11, _0x38f724)
          }
          bufferx.reply('Sukses Broadcast')
        }
        break
      case 'bcvn':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!/audio/.test(_0x11ccef)) {
            return bufferx.reply(
              'Reply audio dengan caption ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          let _0x166033 = await bufferb.chats
              .all()
              .map((_0x1b1339) => _0x1b1339.id),
            _0x1aff7f = await buffery.downloadAndSaveMediaMessage(_0x4f0491),
            _0x115e9e = fs.readFileSync(_0x1aff7f)
          for (let _0x24ff50 of _0x166033) {
            let _0x4c89c8 = '\u300C BROADCAST \u300D\n\n' + _0x4eeed5
            const _0x3dc793 = {
              audio: _0x115e9e,
              mimetype: 'audio/mpeg',
              ptt: true,
              duration: 909090909,
            }
            const _0x2bb360 = { quoted: bufferx }
            buffery.sendMessage(_0x24ff50, _0x3dc793, _0x2bb360)
          }
          bufferx.reply('Sukses Broadcast')
        }
        break
      case 'bcstiker':
      case 'bcstik':
      case 'bcsticker':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!/webp/.test(_0x11ccef)) {
            return bufferx.reply(
              'Reply stiker dengan caption ' + (_0x488eb4 + _0x50aa9b)
            )
          }
          let _0x22c049 = await bufferb.chats
              .all()
              .map((_0x2acbb0) => _0x2acbb0.id),
            _0x483ccf = await buffery.downloadAndSaveMediaMessage(_0x4f0491),
            _0x19a205 = fs.readFileSync(_0x483ccf)
          for (let _0x1f17ef of _0x22c049) {
            let _0x453ac3 = '\u300C BROADCAST \u300D\n\n' + _0x4eeed5
            const _0x43c4f2 = { url: _0x483ccf }
            const _0x77a508 = { sticker: _0x43c4f2 }
            const _0x7717d5 = { quoted: bufferx }
            buffery.sendMessage(_0x1f17ef, _0x77a508, _0x7717d5)
          }
          bufferx.reply('Sukses Broadcast')
        }
        break
      case 'bc':
      case 'broadcast':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Example : ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          let _0x54b982 = await bufferb.chats
              .all()
              .map((_0x3618fe) => _0x3618fe.id),
            _0x4942a9 = await buffery.reSize('' + bufferc.pathimg, 300, 300)
          bufferx.reply(
            'Mengirim Broadcast Ke ' +
              _0x54b982.length +
              ' Chat\nWaktu Selesai ' +
              _0x54b982.length * 1.5 +
              ' detik'
          )
          for (let _0x1f9880 of _0x54b982) {
            await sleep(1500)
            buffery.sendMessage(_0x1f9880, {
              image: fs.readFileSync(bufferc.pathimg),
              caption: '*BROADCAST*\n\n' + _0x4eeed5,
            })
          }
          bufferx.reply('Sukses Broadcast')
        }
        break
      case 'bcsewa':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Example : ' + (_0x488eb4 + _0x50aa9b) + ' Tes'
            )
          }
          _0x5ced50('#bcsewa', bufferx.sender, _cmd)
          for (let _0x480a5a of sewa) {
            const _0x7c626c = { text: _0x4eeed5 }
            await buffery.sendMessage(_0x480a5a.id, _0x7c626c)
            await sleep(3000)
          }
          _0x4fd82e('Sukses bc ke ' + sewa.length)
        }
        break
      case 'addprem':
      case 'addpremium':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          const _0x145044 = _0x1368c9.join(' '),
            _0x575433 = _0x145044.split('|')[0],
            _0x3496f9 = _0x145044.split('|')[1]
          if (!_0x575433) {
            return bufferx.reply(
              'Penggunaan :\n*' +
                _0x488eb4 +
                'addprem* @tag|waktu\n*' +
                _0x488eb4 +
                'addprem* nomor|waktu\n\nContoh : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' @tag|30d'
            )
          }
          if (!_0x3496f9) {
            return bufferx.reply('Mau yang berapa hari?')
          }
          let _0x56cfaa = bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          if (_0x56cfaa) {
            _0x5ced50('#addprem', bufferx.sender, _cmd)
            _prem.addPremiumUser(
              (_0x575433.replace('@', '') + '@s.whatsapp.net').replace(
                ' @',
                '@'
              ),
              _0x3496f9,
              premium
            )
            _0x4fd82e('Sukses')
          } else {
            var _0x3bc4ce = await buffery.onWhatsApp(
              _0x575433 + '@s.whatsapp.net'
            )
            if (_0x3bc4ce.length == 0) {
              return bufferx.reply(
                'Masukkan nomer yang valid/terdaftar di WhatsApp'
              )
            }
            _0x5ced50('#addprem', bufferx.sender, _cmd)
            _prem.addPremiumUser(
              (_0x575433.replace('@', '') + '@s.whatsapp.net').replace(
                ' @',
                '@'
              ),
              _0x3496f9,
              premium
            )
            _0x4fd82e('Sukses')
          }
        }
        break
      case 'delprem':
        if (!_0x1a31d4) {
          return bufferx.reply(mess.OnlyOwner)
        }
        if (!_0x1368c9[0]) {
          return bufferx.reply(
            'Penggunaan :\n*' +
              _0x488eb4 +
              'delprem* @tag\n*' +
              _0x488eb4 +
              'delprem* nomor'
          )
        }
        let _0x53b57a = bufferx.quoted
          ? bufferx.quoted.sender
          : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        if (_0x53b57a) {
          _0x5ced50('#delprem', bufferx.sender, _cmd)
          premium.splice(_prem.getPremiumPosition(_0x53b57a, premium), 1)
          fs.writeFileSync('./database/premium.json', JSON.stringify(premium))
          _0x4fd82e('Sukses!')
        } else {
          var _0x4b056f = await buffery.onWhatsApp(
            _0x1368c9[0] + '@s.whatsapp.net'
          )
          if (_0x4b056f.length == 0) {
            return bufferx.reply(
              'Masukkan nomer yang valid/terdaftar di WhatsApp'
            )
          }
          _0x5ced50('#delprem', bufferx.sender, _cmd)
          premium.splice(
            _prem.getPremiumPosition(_0x1368c9[0] + '@s.whatsapp.net', premium),
            1
          )
          fs.writeFileSync('./database/premium.json', JSON.stringify(premium))
          _0x4fd82e('Sukses!')
        }
        break
      case 'addsewa':
        if (!_0x1a31d4) {
          return bufferx.reply(mess.OnlyOwner)
        }
        if (_0x4eeed5 < 2) {
          return bufferx.reply(
            'Gunakan dengan cara ' +
              (_0x488eb4 + _0x50aa9b) +
              ' *linkgc waktu*\n\nContoh : ' +
              (_0x488eb4 + _0x50aa9b) +
              ' https://chat.whatsapp.com/PnwpPqn0b 30d'
          )
        }
        if (!isUrl(_0x1368c9[0])) {
          return bufferx.reply(mess.error.Iv)
        }
        var _0x431604 = _0x1368c9[0]
        _0x5ced50('#addsewa', bufferx.sender, _cmd),
          (_0x431604 = _0x431604.split('https://chat.whatsapp.com/')[1])
        if (!_0x4eeed5) {
          return bufferx.reply('Waktunya?')
        }
        var _0x24d884 = await buffery.groupAcceptInvite(_0x431604)
        if (_sewa.checkSewaGroup(_0x24d884, sewa)) {
          return bufferx.reply('Bot sudah disewa oleh grup tersebut!')
        }
        _sewa.addSewaGroup(_0x24d884, _0x1368c9[1], sewa),
          _0x4fd82e('Success Add Sewa Group Berwaktu!')
        break
      case 'delsewa':
        if (!_0x1a31d4) {
          return bufferx.reply(mess.OnlyOwner)
        }
        if (!bufferx.isGroup) {
          return bufferx.reply(
            'Perintah ini hanya bisa dilakukan di Grup yang menyewa bot'
          )
        }
        if (!_0x130d4d) {
          return bufferx.reply('Bot tidak disewa di Grup ini')
        }
        _0x5ced50('#delsewa', bufferx.sender, _cmd),
          sewa.splice(
            _sewa.getSewaPosition(
              _0x1368c9[0] ? _0x1368c9[0] : bufferx.chat,
              sewa
            ),
            1
          ),
          fs.writeFileSync(
            './database/sewa.json',
            JSON.stringify(sewa, null, 2)
          ),
          _0x4fd82e('Sukses')
        break
      case 'resetlimit':
        if (!_0x1a31d4) {
          return bufferx.reply(mess.OnlyOwner)
        }
        _0x5ced50('#resetlimit', bufferx.sender, _cmd),
          (limit = []),
          fs.writeFileSync(
            './database/limit.json',
            JSON.stringify(limit, null, 2)
          ),
          (glimit = []),
          fs.writeFileSync(
            './database/glimit.json',
            JSON.stringify(glimit, null, 2)
          ),
          _0x4fd82e('Sukses reset limit pengguna')
        break
      case 'halloween2':
      case 'horror':
      case 'game8bit':
      case 'layered':
      case 'glitch2':
      case 'coolg':
      case 'coolwg':
      case 'realistic':
      case 'space3d':
      case 'gtiktok':
      case 'stone':
      case 'marvel':
      case 'marvel2':
      case 'pornhub':
      case 'avengers':
      case 'metalr':
      case 'metalg':
      case 'metalg2':
      case 'halloween2':
      case 'lion':
      case 'wolf_bw':
      case 'wolf_g':
      case 'ninja':
      case '3dsteel':
      case 'horror2':
      case 'lava':
      case 'bagel':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' + (_0x488eb4 + _0x50aa9b) + ' *text|text2*'
            )
          }
          if (!q.includes('|')) {
            return bufferx.reply(
              'Gunakan dengan cara ' + (_0x488eb4 + _0x50aa9b) + ' *text|text2*'
            )
          }
          mm = _0x1368c9.join(' ')
          m1 = mm.split('|')[0]
          m2 = mm.split('|')[1]
          _0x4fd82e(mess.wait)
          let _0x554a6f = await getBuffer(
            'https://api.zeeoneofc.my.id/api/textpro/' +
              _0x50aa9b +
              '?text=' +
              m1 +
              '&text2=' +
              m2 +
              '&apikey=' +
              bufferc.BotKey
          )
          const _0x228d56 = {
            image: _0x554a6f,
            caption: 'Done kak',
          }
          buffery
            .sendMessage(bufferx.chat, _0x228d56, { quoted: bufferx })
            .catch((_0x194c98) => {
              bufferx.reply(util.format(_0x194c98))
            })
        }
        break
      case 'blackpink':
      case 'rainbow2':
      case 'water_pipe':
      case 'halloween':
      case 'sketch':
      case 'sircuit':
      case 'discovery':
      case 'metallic2':
      case 'fiction':
      case 'demon':
      case 'transformer':
      case 'berry':
      case 'thunder':
      case 'magma':
      case '3dstone':
      case 'neon':
      case 'glitch':
      case 'harry_potter':
      case 'embossed':
      case 'broken':
      case 'papercut':
      case 'gradient':
      case 'glossy':
      case 'watercolor':
      case 'multicolor':
      case 'neon_devil':
      case 'underwater':
      case 'bear':
      case 'wonderfulg':
      case 'christmas':
      case 'neon_light':
      case 'snow':
      case 'cloudsky':
      case 'luxury2':
      case 'gradient2':
      case 'summer':
      case 'writing':
      case 'engraved':
      case 'summery':
      case '3dglue':
      case 'metaldark':
      case 'neonlight':
      case 'oscar':
      case 'minion':
      case 'holographic':
      case 'purple':
      case 'glossyb':
      case 'deluxe2':
      case 'glossyc':
      case 'fabric':
      case 'neonc':
      case 'newyear':
      case 'newyear2':
      case 'metals':
      case 'xmas':
      case 'blood':
      case 'darkg':
      case 'joker':
      case 'wicker':
      case 'natural':
      case 'firework':
      case 'skeleton':
      case 'balloon':
      case 'balloon2':
      case 'balloon3':
      case 'balloon4':
      case 'balloon5':
      case 'balloon6':
      case 'balloon7':
      case 'steel':
      case 'gloss':
      case 'denim':
      case 'decorate':
      case 'decorate2':
      case 'peridot':
      case 'rock':
      case 'glass':
      case 'glass2':
      case 'glass3':
      case 'glass4':
      case 'glass5':
      case 'glass6':
      case 'glass7':
      case 'glass8':
      case 'captain_as2':
      case 'robot':
      case 'equalizer':
      case 'toxic':
      case 'sparkling':
      case 'sparkling2':
      case 'sparkling3':
      case 'sparkling4':
      case 'sparkling5':
      case 'sparkling6':
      case 'sparkling7':
      case 'decorative':
      case 'chocolate':
      case 'strawberry':
      case 'koifish':
      case 'bread':
      case 'matrix':
      case 'blood2':
      case 'neonligth2':
      case 'thunder2':
      case '3dbox':
      case 'neon2':
      case 'roadw':
      case 'bokeh':
      case 'gneon':
      case 'advanced':
      case 'dropwater':
      case 'wall':
      case 'chrismast':
      case 'honey':
      case 'drug':
      case 'marble':
      case 'marble2':
      case 'ice':
      case 'juice':
      case 'rusty':
      case 'abstra':
      case 'biscuit':
      case 'wood':
      case 'scifi':
      case 'metalr':
      case 'purpleg':
      case 'shiny':
      case 'jewelry':
      case 'jewelry2':
      case 'jewelry3':
      case 'jewelry4':
      case 'jewelry5':
      case 'jewelry6':
      case 'jewelry7':
      case 'jewelry8':
      case 'metalh':
      case 'golden':
      case 'glitter':
      case 'glitter2':
      case 'glitter3':
      case 'glitter4':
      case 'glitter5':
      case 'glitter6':
      case 'glitter7':
      case 'metale':
      case 'carbon':
      case 'candy':
      case 'metalb':
      case 'gemb':
      case '3dchrome':
      case 'metalb2':
      case 'metalg':
        {
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' + (_0x488eb4 + _0x50aa9b) + ' *text*'
            )
          }
          _0x4fd82e(mess.wait)
          let _0x1fc731 = await getBuffer(
            'https://api.zeeoneofc.my.id/api/textpro/' +
              _0x50aa9b +
              '?text=' +
              q +
              '&apikey=' +
              bufferc.BotKey
          )
          try {
            const _0x5c15ae = {
              image: _0x1fc731,
              caption: 'Done kak',
            }
            await buffery.sendMessage(bufferx.chat, _0x5c15ae, {
              quoted: bufferx,
            })
          } catch (_0x17b788) {
            bufferx.reply(util.format(_0x17b788))
          }
        }
        break
      case 'addowner':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' + (_0x488eb4 + _0x50aa9b) + ' *@tag*'
            )
          }
          let _0x22af1c = bufferx.mentionedJid[0]
            ? bufferx.mentionedJid[0]
            : bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          _0x22af1c
            ? (_0x3d6c4d.push(_0x22af1c),
              fs.writeFileSync(
                './config.json',
                JSON.stringify(bufferc, null, 2)
              ),
              _0x4fd82e('Sukses'))
            : _0x4fd82e(
                'Gunakan dengan cara ' + (_0x488eb4 + _0x50aa9b) + ' *@tag*'
              )
        }
        break
      case 'delowner':
        {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Gunakan dengan cara ' + (_0x488eb4 + _0x50aa9b) + ' *@tag/jid*'
            )
          }
          let _0x413d17 = bufferx.mentionedJid[0]
            ? bufferx.mentionedJid[0]
            : bufferx.quoted
            ? bufferx.quoted.sender
            : _0x4eeed5.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          if (_0x413d17) {
            if (!_0x3d6c4d.includes(_0x413d17)) {
              return bufferx.reply('Dia bukan owner')
            }
            _0x3d6c4d.splice(_0x3d6c4d.indexOf(_0x413d17, 1))
            _0x4fd82e('Sukses')
          } else {
            _0x4fd82e(
              'Gunakan dengan cara ' + (_0x488eb4 + _0x50aa9b) + ' *@tag*'
            )
          }
        }
        break
      case 'inv':
      case 'inventori':
      case 'inventory':
      case 'profile':
        {
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          let _0x2dd244 = '*INFO USER*\n\n'
          _0x2dd244 +=
            '*\u2764️ Blood* : ' +
            (getDarah(bufferx.sender) ? getDarah(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\u25FB️️ Iron* : ' +
            (getBesi(bufferx.sender) ? getBesi(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83C\uDF1F Gold* : ' +
            (getEmas(bufferx.sender) ? getEmas(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDC32 Emerald* : ' +
            (getEmerald(bufferx.sender) ? getEmerald(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDC8E Diamond* : ' +
            (getDm(bufferx.sender) ? getDm(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\u23FA️ Limit* : ' +
            (_0x1a31d4
              ? 'Unlimited'
              : _0x220fef
              ? 'Unlimited'
              : getLimit(bufferx.sender, _0x1ebfe6, limit)) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDCB0 Money* : $' +
            (getBalance(bufferx.sender, balance)
              ? getBalance(bufferx.sender, balance)
              : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83E\uDDEA Potion* : ' +
            (getPotion(bufferx.sender) ? getPotion(bufferx.sender) : 0) +
            '\n\n'
          _0x2dd244 += '*HUNT RESULT*\n'
          _0x2dd244 +=
            '*\uD83D\uDC1F Fish* :' +
            util.format(
              getIkan(bufferx.sender)
                ? getIkan(bufferx.sender)
                : 0 + getMancingIkan(bufferx.sender)
                ? getMancingIkan(bufferx.sender)
                : 0
            ) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDC14 Chicken* : ' +
            (getAyam(bufferx.sender) ? getAyam(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDC07 Rabbit* : ' +
            (getKelinci(bufferx.sender) ? getKelinci(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDC11 Sheep* : ' +
            (getDomba(bufferx.sender) ? getDomba(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDC04 Cow* : ' +
            (getSapi(bufferx.sender) ? getSapi(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '*\uD83D\uDC18 Elephant* : ' +
            (getGajah(bufferx.sender) ? getGajah(bufferx.sender) : 0) +
            '\n'
          _0x2dd244 +=
            '\uD83C\uDFA2 *Coal* : ' +
            (getMiningcoal(bufferx.sender)
              ? getMiningcoal(bufferx.sender)
              : 0) +
            '\n'
          _0x2dd244 +=
            '\uD83D\uDED1 *Stone* : ' +
            (getMiningstone(bufferx.sender)
              ? getMiningstone(bufferx.sender)
              : 0) +
            '\n'
          _0x2dd244 +=
            '\u2744️ *Copper Ore* : ' +
            (getMiningore(bufferx.sender)
              ? getMiningore(bufferx.sender)
              : 0) +
            '\n'
          _0x2dd244 +=
            '\uD83D\uDEE0️ *Ingot Ore* : ' +
            (getMiningingot(bufferx.sender)
              ? getMiningingot(bufferx.sender)
              : 0) +
            '\n'
          _0x2dd244 +=
            '\uD83E\uDEB5 *Wood* : ' +
            (getNebangKayu(bufferx.sender)
              ? getNebangKayu(bufferx.sender)
              : 0) +
            '\n'
          const _0x2059d0 = {
            url: 'https://telegra.ph/file/eb026b67d45e17632a131.jpg',
          }
          const _0x358c41 = {
            image: _0x2059d0,
            caption: _0x2dd244,
          }
          buffery.sendMessage(bufferx.chat, _0x358c41, {
            quoted: bufferx,
          })
        }
        break
      case 'mining':
      case 'mine':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (_0xaf9f64 < 1) {
            return bufferx.reply(
              'Kamu Lelah!, Coba Sembuhkan Menggunakan Ramuan'
            )
          }
          let _0x55275c = [1, 2, 5, 0, 3, 0, 1, 1, 4, 1, 5, 0, 0],
            _0x5861d5 = [0, 1, 2, 3, 0, 0, 0, 1, 1, 0, 0, 2],
            _0x40a10e = [0, 0, 1, 0, 0, 1, 0, 2, 1, 0, 0, 1]
          var _0x80245e =
              _0x55275c[Math.floor(Math.random() * _0x55275c.length)],
            _0x469374 = _0x5861d5[Math.floor(Math.random() * _0x5861d5.length)],
            _0x1ab3f1 = _0x40a10e[Math.floor(Math.random() * _0x40a10e.length)]
          setTimeout(async () => {
            let _0x264a8d =
              '_MINING RESULT_\n\n*Iron* : ' +
              _0x80245e +
              '\n*Gold* : ' +
              _0x469374 +
              '\n*Emerald* : ' +
              _0x1ab3f1
            const _0x4da0f6 = {
              url: 'https://telegra.ph/file/d17479f0a56cc52826101.jpg',
            }
            const _0x38fd7e = {
              image: _0x4da0f6,
              caption: _0x264a8d,
            }
            await buffery.sendMessage(bufferx.chat, _0x38fd7e, {
              quoted: bufferx,
            })
          }, 7000)
          setTimeout(async () => {
            await buffery.sendTextWithMentions(
              bufferx.chat,
              '@' + bufferx.sender.split('@')[0] + ' Otw Mining',
              bufferx
            )
          }, 1500)
          kurangDarah(bufferx.sender, 10)
          addBesi(bufferx.sender, _0x80245e)
          addEmas(bufferx.sender, _0x469374)
          addEmerald(bufferx.sender, _0x1ab3f1)
        }
        break
      case 'beli':
      case 'buy':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Mau buy apa lu?\n\n1.potion\n2.baitfood\n3.limit\n\nExample: ' +
                (_0x488eb4 + _0x50aa9b) +
                ' baitfood'
            )
          }
          var _0x456a2d = _0x1368c9[1]
          if (_0x1368c9[0] === 'potion') {
            let _0x502174 = 100000 * _0x456a2d
            if (!_0x1368c9[1]) {
              return bufferx.reply(
                'Example : ' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' potion 2\n 1 Potion = 100000 Money'
              )
            }
            if (_0x21b8da < _0x502174) {
              return bufferx.reply(
                'Sisa Uang Anda Tidak Cukup Untuk Pembelian Ini'
              )
            }
            kurangMonay(bufferx.sender, _0x502174)
            var _0x23cb24 = _0x456a2d * 1
            addPotion(bufferx.sender, _0x23cb24)
            setTimeout(async () => {
              bufferx.reply(
                'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                  getMonay(bufferx.sender) +
                  '\n*Potion* : ' +
                  getPotion(bufferx.sender)
              )
            }, 2000)
          } else {
            if (_0x1368c9[0] === 'baitfood') {
              let _0xe8e73a = 5000 * _0x456a2d
              if (!_0x1368c9[1]) {
                return bufferx.reply(
                  'Example : ' +
                    (_0x488eb4 + _0x50aa9b) +
                    ' baitfood 2\n 1 Bait Food = 2500 Money'
                )
              }
              if (_0x21b8da < _0xe8e73a) {
                return bufferx.reply(
                  'Sisa Uang Anda Tidak Cukup Untuk Pembelian Ini'
                )
              }
              kurangMonay(bufferx.sender, _0xe8e73a)
              var _0x23cb24 = _0x456a2d * 1
              addUmpan(bufferx.sender, _0x23cb24)
              setTimeout(async () => {
                bufferx.reply(
                  'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                    getMonay(bufferx.sender) +
                    '\n*Bait Food* : ' +
                    getUmpan(bufferx.sender)
                )
              }, 2000)
            } else {
              if (_0x1368c9[0] === 'limit') {
                let _0x172cbd = 35000 * _0x456a2d
                if (!_0x1368c9[1]) {
                  return bufferx.reply(
                    'Example : ' +
                      (_0x488eb4 + _0x50aa9b) +
                      ' limit 2\n 1 Limit = 35000 Money'
                  )
                }
                if (_0x21b8da < _0x172cbd) {
                  return bufferx.reply(
                    'Sisa Uang Anda Tidak Cukup Untuk Pembelian Ini'
                  )
                }
                kurangMonay(bufferx.sender, _0x172cbd)
                var _0x23cb24 = _0x456a2d * 1
                addLimit(bufferx.sender, _0x23cb24)
                setTimeout(async () => {
                  bufferx.reply(
                    'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                      getMonay(bufferx.sender) +
                      '\n*Limit* : ' +
                      getLimit(bufferx.sender)
                  )
                }, 2000)
              } else {
                bufferx.reply(
                  'Mau buy apa lu?\n\n1.potion\n2.baitfood\n3.limit\n\nExample: ' +
                    (_0x488eb4 + _0x50aa9b) +
                    ' baitfood'
                )
              }
            }
          }
        }
        break
      case 'sell':
      case 'sel':
      case 'jual':
        {
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Mau jual apa?\n- fish\n- chicken\n- rabbit\n- sheep\n- cow\n- elephant\n- iron\n- gold\n- emerald\n\nExample : ' +
                (_0x488eb4 + _0x50aa9b) +
                ' fish 2'
            )
          }
          var _0x456a2d = _0x1368c9[1]
          if (_0x1368c9[0] === 'fish') {
            if (_0x40200e < _0x456a2d) {
              return bufferx.reply(
                'Anda Tidak Memiliki Cukup Ikan Untuk Transaksi Ini'
              )
            }
            if (!_0x1368c9[1]) {
              return bufferx.reply(
                'Example : ' +
                  (_0x488eb4 + _0x50aa9b) +
                  ' fish 2\n 1 Fish = 1500 Money'
              )
            }
            kurangIkan(bufferx.sender, _0x456a2d)
            let _0x113db0 = 1500 * _0x456a2d
            addMonay(bufferx.sender, _0x113db0)
            setTimeout(async () => {
              bufferx.reply(
                'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                  getMonay(bufferx.sender) +
                  '\n*Sisa Ikan Fish : ' +
                  getIkan(bufferx.sender)
              )
            }, 2000)
          } else {
            if (_0x1368c9[0] === 'chicken') {
              if (_0x5b8a3a < _0x456a2d) {
                return bufferx.reply(
                  'Anda Tidak Memiliki Cukup Ayam Untuk Transaksi Ini'
                )
              }
              if (!_0x1368c9[1]) {
                return bufferx.reply(
                  'Example : ' +
                    (_0x488eb4 + _0x50aa9b) +
                    ' chicken 2\n 1 Chicken = 2500 Money'
                )
              }
              kurangAyam(bufferx.sender, _0x456a2d)
              let _0x4ec6c = 2500 * _0x456a2d
              addMonay(bufferx.sender, _0x4ec6c)
              setTimeout(async () => {
                bufferx.reply(
                  'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                    getMonay(bufferx.sender) +
                    '\n*Sisa Ayam* : ' +
                    getAyam(bufferx.sender)
                )
              }, 2000)
            } else {
              if (_0x1368c9[0] === 'rabbit') {
                if (_0x49cd8f < _0x456a2d) {
                  return bufferx.reply(
                    'Anda Tidak Memiliki Cukup Kelinci Untuk Transaksi Ini'
                  )
                }
                if (!_0x1368c9[1]) {
                  return bufferx.reply(
                    'Example : ' +
                      (_0x488eb4 + _0x50aa9b) +
                      ' rabbit 2\n 1 Rabbit = 3000 Money'
                  )
                }
                kurangKelinci(bufferx.sender, _0x456a2d)
                let _0x5219e8 = 3000 * _0x456a2d
                addMonay(bufferx.sender, _0x5219e8)
                setTimeout(async () => {
                  bufferx.reply(
                    'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                      getMonay(bufferx.sender) +
                      '\n*Sisa kelinci* : ' +
                      getKelinci(bufferx.sender)
                  )
                }, 2000)
              } else {
                if (_0x1368c9[0] === 'sheep') {
                  if (_0x3c150b < _0x456a2d) {
                    return bufferx.reply(
                      'Anda Tidak Memiliki Cukup Domba Untuk Transaksi Ini'
                    )
                  }
                  if (!_0x1368c9[1]) {
                    return bufferx.reply(
                      'Example : ' +
                        (_0x488eb4 + _0x50aa9b) +
                        ' domba 2\n 1 Sheep = 5000 money'
                    )
                  }
                  kurangDomba(bufferx.sender, _0x456a2d)
                  let _0x59ccb8 = 5000 * _0x456a2d
                  addMonay(bufferx.sender, _0x59ccb8)
                  setTimeout(async () => {
                    bufferx.reply(
                      'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                        getMonay(bufferx.sender) +
                        '\n*Sisa domba* : ' +
                        getDomba(bufferx.sender)
                    )
                  }, 2000)
                } else {
                  if (_0x1368c9[0] === 'cow') {
                    if (_0x5ef80c < _0x456a2d) {
                      return bufferx.reply(
                        'Anda Tidak Memiliki Cukup Sapi Untuk Transaksi Ini'
                      )
                    }
                    if (!_0x1368c9[1]) {
                      return bufferx.reply(
                        'Example : ' +
                          (_0x488eb4 + _0x50aa9b) +
                          ' cow 2\n 1 Cow = 10000 Money'
                      )
                    }
                    kurangSapi(bufferx.sender, _0x456a2d)
                    let _0x5e35e8 = 10000 * _0x456a2d
                    addMonay(bufferx.sender, _0x5e35e8)
                    setTimeout(async () => {
                      bufferx.reply(
                        'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                          getMonay(bufferx.sender) +
                          '\n*Sisa sapi* : ' +
                          getSapi(bufferx.sender)
                      )
                    }, 2000)
                  } else {
                    if (_0x1368c9[0] === 'elephant') {
                      if (_0x5a6e48 < _0x456a2d) {
                        return bufferx.reply(
                          'Anda Tidak Memiliki Cukup Gajah Untuk Transaksi Ini'
                        )
                      }
                      if (!_0x1368c9[1]) {
                        return bufferx.reply(
                          'Example : ' +
                            (_0x488eb4 + _0x50aa9b) +
                            ' elephant 2\n 1 Elephant = 15000 Money'
                        )
                      }
                      kurangGajah(bufferx.sender, _0x456a2d)
                      let _0x3f9381 = 15000 * _0x456a2d
                      addMonay(bufferx.sender, _0x3f9381)
                      setTimeout(async () => {
                        bufferx.reply(
                          'Transaksi Berhasil \u2705\n*Sisa uang* : ' +
                            getMonay(bufferx.sender) +
                            '\n*Sisa gajah* : ' +
                            getGajah(bufferx.sender)
                        )
                      }, 2000)
                    } else {
                      if (_0x1368c9[0] === 'iron') {
                        if (_0x5c55ec < _0x456a2d) {
                          return bufferx.reply(
                            'Anda Tidak Memiliki Cukup Besi Untuk Transaksi Ini'
                          )
                        }
                        if (!_0x1368c9[1]) {
                          return bufferx.reply(
                            'Example : ' +
                              (_0x488eb4 + _0x50aa9b) +
                              ' iron 2\n 1 Iron = 15000 Money'
                          )
                        }
                        kurangBesi(bufferx.sender, _0x456a2d)
                        let _0x5c9d62 = 16000 * _0x456a2d
                        addMonay(bufferx.sender, _0x5c9d62)
                        setTimeout(async () => {
                          bufferx.reply(
                            'Transaksi berhasil \u2705\n*Sisa uang* : ' +
                              getMonay(bufferx.sender) +
                              '\n*Sisa besi* : ' +
                              getBesi(bufferx.sender)
                          )
                        }, 2000)
                      } else {
                        if (_0x1368c9[0] === 'gold') {
                          if (_0x3f4914 < _0x456a2d) {
                            return bufferx.reply(
                              'Anda Tidak Memiliki Cukup Emas Untuk Transaksi Ini'
                            )
                          }
                          if (!_0x1368c9[1]) {
                            return bufferx.reply(
                              'Example : ' +
                                (_0x488eb4 + _0x50aa9b) +
                                ' gold 2\n 1 Gold = 50000 Money'
                            )
                          }
                          kurangEmas(bufferx.sender, _0x456a2d)
                          let _0x32e150 = 50000 * _0x456a2d
                          addMonay(bufferx.sender, _0x32e150)
                          setTimeout(async () => {
                            bufferx.reply(
                              'Transaksi berhasil \u2705\n*Sisa uang* : ' +
                                getMonay(bufferx.sender) +
                                '\n*Sisa emas* : ' +
                                getEmas(bufferx.sender)
                            )
                          }, 2000)
                        } else {
                          if (_0x1368c9[0] === 'emerald') {
                            if (_0x35895b < _0x456a2d) {
                              return bufferx.reply(
                                'Anda Tidak Memiliki Cukup Zamrud Untuk Transaksi Ini'
                              )
                            }
                            if (!_0x1368c9[1]) {
                              return bufferx.reply(
                                'Example : ' +
                                  (_0x488eb4 + _0x50aa9b) +
                                  ' emerald 2\n 1 Emerald = 100000 Money'
                              )
                            }
                            kurangEmerald(bufferx.sender, _0x456a2d)
                            let _0x25e954 = 100000 * _0x456a2d
                            addMonay(bufferx.sender, _0x25e954)
                            setTimeout(async () => {
                              bufferx.reply(
                                'Transaksi berhasil \u2705\n*Sisa uang* : ' +
                                  getMonay(bufferx.sender) +
                                  '\n*Sisa zamrud* : ' +
                                  getEmerald(bufferx.sender)
                              )
                            }, 2000)
                          } else {
                            bufferx.reply(
                              'Mau jual apa?\n- fish\n- chicken\n- rabbit\n- sheep\n- cow\n- elephant\n- iron\n- gold\n- emerald\n\nExample : ' +
                                (_0x488eb4 + _0x50aa9b) +
                                ' fish 2'
                            )
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break
      case 'heal':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0xaf9f64 < 1) {
            return bufferx.reply(
              'Anda Hanya Dapat Menyembuhkan Saat Darah Anda 0'
            )
          }
          if (_0xaf9f64 > 100) {
            return bufferx.reply('Darahmu Penuh')
          }
          if (_0x1bec5f < 1) {
            return bufferx.reply(
              'Anda Tidak Punya Ramuan, Coba Beli Dengan Cara #buypotion _amount_'
            )
          }
          addDarah(bufferx.sender, 100)
          kurangPotion(bufferx.sender, 1)
          _0x4fd82e('Done! Darah mu dah full')
        }
        break
      case 'hunt':
      case 'hunting':
        {
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (_0xaf9f64 < 1) {
            return bufferx.reply(
              'Darahmu Habis, Coba Sembuhkan Menggunakan Ramuan'
            )
          }
          let _0x493927 = [
              'Pierced by a thorn while hunting',
              'Slipped into the abyss while hunting',
              'Scratched by a wild animal',
              'Not careful',
              'Entangled in roots',
              'Fall while hunting',
            ],
            _0x31e942 = [
              'Jungle',
              'Amazon forest',
              'Tropical forest',
              'Meadow',
              'African forest',
              'Mountains',
            ]
          var _0x234eaf = Math.ceil(Math.random() * 10),
            _0x1f59cd = Math.ceil(Math.random() * 8),
            _0x44a598 = Math.ceil(Math.random() * 7),
            _0x3da54c = [3, 0, 4, 0, 5, 4, 6, 0, 1, 0, 2, 3, 0, 3, 0, 1],
            _0x2e3d19 = [2, 0, 3, 0, 4, 0, 5, 0, 1, 0, 2, 0, 3, 0, 1],
            _0x5c6fd1 = [1, 0, 4, 0, 2, 0, 1, 0, 2, 1, 3, 0, 1],
            _0x38ce07 = _0x3da54c[Math.floor(Math.random() * _0x3da54c.length)],
            _0x34631f = _0x2e3d19[Math.floor(Math.random() * _0x2e3d19.length)],
            _0x5a7818 = _0x5c6fd1[Math.floor(Math.random() * _0x5c6fd1.length)],
            _0x53fc41 = _0x493927[Math.floor(Math.random() * _0x493927.length)],
            _0x29fa59 = _0x31e942[Math.floor(Math.random() * _0x31e942.length)]
          if (_0x29fa59 === 'Jungle') {
            var _0x1b59ac = 'https://telegra.ph/file/92967f55b1f437fdd55fe.jpg'
          } else {
            if (_0x29fa59 === 'Amazon forest') {
              var _0x1b59ac =
                'https://telegra.ph/file/2b9b53837d9f109862224.jpg'
            } else {
              if (_0x29fa59 === 'Tropical forest') {
                var _0x1b59ac =
                  'https://telegra.ph/file/bd662563855328a1832e6.jpg'
              } else {
                if (_0x29fa59 === 'Meadow') {
                  var _0x1b59ac =
                    'https://telegra.ph/file/66435cf783e308b19927e.jpg'
                } else {
                  if (_0x29fa59 === 'African forest') {
                    var _0x1b59ac =
                      'https://telegra.ph/file/c5996d581846f70ed1514.jpg'
                  } else {
                    if (_0x29fa59 === 'Mountains') {
                      var _0x1b59ac =
                        'https://telegra.ph/file/ca8f84d91ca3e1d5efa59.jpg'
                    }
                  }
                }
              }
            }
          }
          setTimeout(async () => {
            let _0x3ea12b = '_HUNT RESULT_\n\n'
            _0x3ea12b += '*\uD83D\uDC1FFish* : ' + _0x234eaf + '\n'
            _0x3ea12b += '*\uD83D\uDC14Chicken* : ' + _0x1f59cd + '\n'
            _0x3ea12b += '*\uD83D\uDC07Rabbit* : ' + _0x44a598 + '\n'
            _0x3ea12b += '*\uD83D\uDC11Sheep* : ' + _0x38ce07 + '\n'
            _0x3ea12b += '*\uD83D\uDC04Cow* : ' + _0x34631f + '\n'
            _0x3ea12b += '*\uD83D\uDC18Elephant* : ' + _0x5a7818 + '\n\n'
            _0x3ea12b += '_INFO_\n'
            _0x3ea12b += '*Location* : ' + _0x29fa59 + '\n'
            _0x3ea12b += '*Wounded* : ' + _0x53fc41 + ', blood - 10\n'
            _0x3ea12b +=
              '*Remaining blood* : ' + getDarah(bufferx.sender) + '\n'
            const _0xef9d4c = { url: _0x1b59ac }
            const _0x2acc65 = {
              image: _0xef9d4c,
              caption: _0x3ea12b,
            }
            await buffery.sendMessage(bufferx.chat, _0x2acc65, {
              quoted: bufferx,
            })
          }, 5000)
          setTimeout(() => {
            buffery.sendTextWithMentions(
              bufferx.chat,
              '@' +
                bufferx.sender.split('@')[0] +
                ' Started Hunting In ' +
                _0x29fa59,
              bufferx
            )
          }, 1000)
          addIkan(bufferx.sender, _0x234eaf)
          addAyam(bufferx.sender, _0x1f59cd)
          addKelinci(bufferx.sender, _0x44a598)
          addDomba(bufferx.sender, _0x38ce07)
          addSapi(bufferx.sender, _0x34631f)
          addGajah(bufferx.sender, _0x5a7818)
          kurangDarah(bufferx.sender, 10)
        }
        break
      case 'adventure':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ngab = [
            'Avalanche',
            'Volcanic Eruption',
            'Tsunami',
            'Earthquake',
            'Meteor',
            'Demon',
          ]
          var _0x4bb20c = ngab[Math.floor(Math.random() * ngab.length)]
          var _0x4f33fa = [
            'Whetstone',
            'Willow Field',
            'Rodeo',
            'Verdant Blufs',
            'Bull Holland',
            'Fallen Tree',
            'Dellnort',
            'Verona Lush',
            'Leafy Hollow',
            'Chilliad Dome',
            'Garcia',
            'Pine Valley',
            'Santa Florals',
            'Guvero East',
            'Cranbarry',
            'Junever',
            'Aldea Malvada',
            'Green Palms',
            'Green Oasis',
            'Fort Carson',
            'Prickel Pine',
            'Pilson Meadow',
            'Boca Roca',
            'Rocksore East',
            'Camel Toe',
            'Hanky Panky',
            'Fern Ridge',
            'Montgomerry',
            'Flint Yankton',
            'Vespucci',
            'fortress city',
            'ravines valley',
            'horizon valley',
            'cyber city',
            'end city',
            'templar city',
            'pochinki',
            'peak',
            'Vertical Zone',
            'Sentainel Country',
            'Night City',
            'Flush City',
            'Royals Canyon',
            'Blackburn',
            'Peterborough',
            'Tarnstead',
            'Jarren\u2019s',
            'Outpost',
            'Landow',
            'Nearon',
            'Kincardine',
            'Aysgarth',
            'Veritas',
            'Openshaw',
            'Bredwardine',
            'Berkton',
            'Wolford',
            'Norwich',
            'Kald',
            'Solaris',
            'Kilead',
            'Pitmerden',
            'Acomb',
            'Eldham',
            'Warcester',
            'Lingmell',
            'Kilead',
            'Cromerth',
            'Wingston',
            'Garmsby',
            'Kingcardine',
            'Perthlochry',
            'Frostford',
            'Hillford',
            'Hardersfield',
            'Tarrin',
            'Holmfirth',
            'Caerleon',
            'Elisyum',
            'Ballaeter',
            'Penshaw',
            'Bradford',
            'Wigston',
            'Accreton',
            'Kameeraska',
            'Ferncombe',
            'Kilerth',
            'Erostey',
            'Carran',
            'Jongvale',
            'Larnwick',
            'Queenstown',
            'Whaelrdrake',
            'Baerney',
            'Wingston',
            'Arkney',
            'Strongfair',
            'Lowestoft',
            'Beggar\u2019s Hole',
            'Shepshed',
            'Perthlochry',
            'Ironforge',
            'Tywardreath',
            'Pontheugh',
            'Foolshope',
            'Hull',
            'Dalmerlington',
            'Aucteraden',
            'Woodpine',
            'Millstone',
            'Windermere',
            'Lancaster',
            'Kirkwall',
            'Rotherhithe',
            'Astrakhan',
            'Watford',
            'Ritherhithe',
            'Krosstoen',
            'Pella\u2019s',
            'Wish',
            'Grimsby',
            'Ayrith',
            'Ampleforth',
            'Skystead',
            'Eanverness',
            'Penshaw',
            'Peatsland',
            'Astrakane',
            'Pontybridge',
            'Caershire',
            'Snowbush',
            'Sutton',
            'Northwich',
            'Hogsfeet',
            'Claethorpes',
            'Sudbury',
            'Cherrytown',
            'Blue Field',
            'Orrinshire',
            'Aempleforth',
            'Garrigill',
            'Jedburgh',
            'Eastbourne',
            'Taedmorden',
            'Venzor',
            'Grasmere',
            'Ubbin',
            'Falls',
            'Violl\u2019s Garden',
            'Glanchester',
            'Bailymena',
            'Arkkukari',
            'Skargness',
            'Cardend',
            'Llanybydder',
            'Faversham',
            'Yellowseed',
            'Carlisle',
            'Cirencester',
            'Aramoor',
            'Furness',
            'Kincardine',
            'Rotherham',
            'Emelle',
            'Boroughton',
            'Carran',
            'Ffestiniog',
            'Mansfield',
            'Huthwaite',
            'Marclesfield',
            'Pavv',
            'Squall\u2019s End',
            'Glenarm',
            'Dragontail',
            'Moressley',
            'Hardersfield',
            'Gilramore',
            'Aria',
            'Ecrin',
            'Clare View Point',
            'Blackburn',
            'Oakheart',
            'Doonatel',
            'Broughton',
            'Carlisle',
            'Murlayfield',
            'Nuxvar',
          ]
          var _0x85a716 =
            _0x4f33fa[Math.floor(Math.random() * _0x4f33fa.length)]
          hasm = 'https://telegra.ph/file/ff94536d69e0f4f3e7b54.jpg'
          var _0x4b17e9 = Math.ceil(Math.random() * 1000)
          var _0x4b3d68 = Math.ceil(Math.random() * 300)
          setTimeout(() => {
            var _0x197cab =
              '\u300C DEATH \u300D\n\n *\u250A Place*  ' +
              _0x85a716 +
              '\n \u250A *MONEY :* $' +
              _0x4b3d68 +
              '\n \u250A *EXP :* ' +
              _0x4b17e9 +
              'Xp'
            const _0x6915a6 = { url: hasm }
            const _0x201643 = {
              image: _0x6915a6,
              caption: _0x197cab,
            }
            buffery.sendMessage(bufferx.chat, _0x201643, {
              quoted: bufferx,
            })
          }, 7000)
          setTimeout(() => {
            bufferx.reply('Awass')
          }, 5000)
          setTimeout(() => {
            bufferx.reply('Tiba-tiba Ada ' + _0x4bb20c)
          }, 3000)
          setTimeout(() => {
            bufferx.reply(_0x4d3cde + ' On an Adventure')
          }, 0)
          addLevelingXp(bufferx.sender, _0x4b17e9)
          addBalance(bufferx.sender, _0x4b3d68, balance)
        }
        break
      case 'luckyday':
      case 'luckytime':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ez = Math.ceil(Math.random() * 450)
          a = _0x49bbb2(99)
          b = _0x49bbb2(500)
          c = _0x49bbb2(150)
          addBalance(bufferx.sender, b, balance)
          addLevelingXp(bufferx.sender, ez)
          addEmas(bufferx.sender, a)
          addBesi(bufferx.sender, c)
          bufferx.reply(
            '\uD83C\uDFB0 *Lucky*\n\u250A *Money:* $' +
              b +
              '\n\u250A *Gold :* ' +
              a +
              '\n\u250A *Iron :* ' +
              c +
              '\n\u250A *XP :* ' +
              ez
          )
        }
        break
      case 'slime':
      case 'killslime':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ez = Math.ceil(Math.random() * 400)
          addLevelingXp(bufferx.sender, ez)
          a = _0x49bbb2(55)
          b = _0x49bbb2(400)
          c = _0x49bbb2(80)
          d = _0x49bbb2(3)
          addLevelingXp(bufferx.sender, ez)
          addBalance(bufferx.sender, b, balance)
          addEmas(bufferx.sender, a)
          addBesi(bufferx.sender, c)
          addDm(bufferx.sender, d)
          bufutI = 'https://telegra.ph/file/c34a444fa8824d8bb6e18.jpg'
          var _0x4c8909 =
            '*Misi kill Slime*\n\n\uD83C\uDF81 *Hadiah untuk killing Slime*\n \u250A *Money:* $' +
            b +
            '\n \u250A *Iron:* ' +
            c +
            '\n \u250A *Gold:* ' +
            a +
            '\n \u250A *Diamond:* ' +
            d +
            '\n\n*Terima kasih telah menjalankan misi ini*'
          const _0x21ca77 = { url: bufutI }
          const _0x7c1065 = {}
          _0x7c1065.image = _0x21ca77
          _0x7c1065.caption = _0x4c8909
          buffery.sendMessage(bufferx.chat, _0x7c1065, {
            quoted: bufferx,
          })
        }
        break
      case 'goblin':
      case 'killgoblin':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ez = Math.ceil(Math.random() * 500)
          addLevelingXp(bufferx.sender, ez)
          a = _0x49bbb2(65)
          b = _0x49bbb2(500)
          c = _0x49bbb2(90)
          d = _0x49bbb2(5)
          addLevelingXp(bufferx.sender, ez)
          addBalance(bufferx.sender, b, balance)
          addEmas(bufferx.sender, a)
          addBesi(bufferx.sender, c)
          addDm(bufferx.sender, d)
          bufo = 'https://telegra.ph/file/19bdc38aaafda29f7afe1.jpg'
          var _0x4c8909 =
            '*Misi kill Goblin*\n\n\uD83C\uDF81 *Hadiah untuk killing Goblin*\n \u250A *Money:* $' +
            b +
            '\n \u250A *Iron:* ' +
            c +
            '\n \u250A *Gold:* ' +
            a +
            '\n \u250A *Diamond:* ' +
            d +
            '\n\n*Terima kasih telah menjalankan misi ini*'
          const _0x1fccd2 = { url: bufo }
          const _0x33942b = {}
          _0x33942b.image = _0x1fccd2
          _0x33942b.caption = _0x4c8909
          buffery.sendMessage(bufferx.chat, _0x33942b, {
            quoted: bufferx,
          })
        }
        break
      case 'devil':
      case 'killdevil':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ez = Math.ceil(Math.random() * 600)
          addLevelingXp(bufferx.sender, ez)
          a = _0x49bbb2(70)
          b = _0x49bbb2(600)
          c = _0x49bbb2(95)
          d = _0x49bbb2(6)
          addLevelingXp(bufferx.sender, ez)
          addBalance(bufferx.sender, b, balance)
          addEmas(bufferx.sender, a)
          addBesi(bufferx.sender, c)
          addDm(bufferx.sender, d)
          bufas = 'https://telegra.ph/file/dbecd2f871988f52bf555.jpg'
          var _0x4c8909 =
            '*Misi kill Devil*\n\n\uD83C\uDF81 *Hadiah untuk killing Devil*\n \u250A *Money:* $' +
            b +
            '\n \u250A *Iron:* ' +
            c +
            '\n \u250A *Gold:* ' +
            a +
            '\n \u250A *Diamond:* ' +
            d +
            '\n\n*Terima kasih telah menjalankan misi ini*'
          const _0x474aa5 = { url: bufas }
          const _0x4a61ea = {}
          _0x4a61ea.image = _0x474aa5
          _0x4a61ea.caption = _0x4c8909
          buffery.sendMessage(bufferx.chat, _0x4a61ea, {
            quoted: bufferx,
          })
        }
        break
      case 'behemoth':
      case 'killbehemoth':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ez = Math.ceil(Math.random() * 700)
          addLevelingXp(bufferx.sender, ez)
          a = _0x49bbb2(75)
          b = _0x49bbb2(600)
          c = _0x49bbb2(100)
          d = _0x49bbb2(7)
          addLevelingXp(bufferx.sender, ez)
          addBalance(bufferx.sender, b, balance)
          addEmas(bufferx.sender, a)
          addBesi(bufferx.sender, c)
          addDm(bufferx.sender, d)
          batai = 'https://telegra.ph/file/43259a7d8accff8b627c0.jpg'
          var _0x4c8909 =
            '*Misi kill Behemoth*\n\n\uD83C\uDF81 *Hadiah untuk kiling Behemoth*\n \u250A *Money:* $' +
            b +
            '\n \u250A *Iron:* ' +
            c +
            '\n \u250A *Gold:* ' +
            a +
            '\n \u250A *Diamond:* ' +
            d +
            '\n\n*Terima kasih telah menjalankan misi ini*'
          const _0x87ca22 = { url: batai }
          const _0x90afc = {}
          _0x90afc.image = _0x87ca22
          _0x90afc.caption = _0x4c8909
          buffery.sendMessage(bufferx.chat, _0x90afc, { quoted: bufferx })
        }
        break
      case 'demon':
      case 'killdemon':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ez = Math.ceil(Math.random() * 850)
          addLevelingXp(bufferx.sender, ez)
          a = _0x49bbb2(90)
          b = _0x49bbb2(900)
          c = _0x49bbb2(120)
          d = _0x49bbb2(10)
          addLevelingXp(bufferx.sender, ez)
          addBalance(bufferx.sender, b, balance)
          addEmas(bufferx.sender, a)
          addBesi(bufferx.sender, c)
          addDm(bufferx.sender, d)
          bhuu = 'https://telegra.ph/file/4a264a10ea2e5f18314f1.jpg'
          var _0x4c8909 =
            '*Misi kill Demon*\n\uD83C\uDF81 *Demon Kill Reward*\n \u250A *Money:* $' +
            b +
            '\n \u250A *Iron:* ' +
            c +
            '\n \u250A *Gold*: ' +
            a +
            '\n \u250A *Diamond:* ' +
            d +
            '\n\n*Terima Kasih Telah Melaksanakan Misi Ini*'
          const _0x161a5a = { url: bhuu }
          const _0x30d0ef = {}
          _0x30d0ef.image = _0x161a5a
          _0x30d0ef.caption = _0x4c8909
          buffery.sendMessage(bufferx.chat, _0x30d0ef, {
            quoted: bufferx,
          })
        }
        break
      case 'demonking':
      case 'killdemonking':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          ez = Math.ceil(Math.random() * 1000)
          addLevelingXp(bufferx.sender, ez)
          addBalance(bufferx.sender, 1999, balance)
          addEmas(bufferx.sender, 99)
          addBesi(bufferx.sender, 99)
          addDm(bufferx.sender, 99)
          bhuud = 'https://telegra.ph/file/cdf482a8de192189057d8.jpg'
          var _0x4c8909 =
            '*Misi kill DemonKing*\n\n\uD83C\uDF81 *DemonKing Kill Reward*\n \u250A *Money* : $' +
            b +
            '\n \u250A *Iron :* ' +
            c +
            '\n \u250A *Gold :* ' +
            a +
            '\n \u250A *Diamond :* ' +
            d +
            '\n\n*Terima Kasih Telah Melaksanakan Misi Ini*'
          const _0x5eff5f = { url: bhuud }
          const _0xb8245f = {}
          _0xb8245f.image = _0x5eff5f
          _0xb8245f.caption = _0x4c8909
          buffery.sendMessage(bufferx.chat, _0xb8245f, {
            quoted: bufferx,
          })
        }
        break
      case 'joinrpg':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (_0x193c25) {
            return _0x4fd82e(' *Kamu Telah join sebelumnya*')
          }
          reqXp = 5000 * (Math.pow(2, getLevelingLevel(bufferx.sender)) - 1)
          _petualang.push(bufferx.sender)
          addInventoriDarah(bufferx.sender, DarahAwal)
          addInventori(bufferx.sender)
          addInventoriBuruan(bufferx.sender)
          fs.writeFileSync(
            './database/user/inventory.json',
            JSON.stringify(_petualang)
          )
          addLevelingId(bufferx.sender)
          let _0x2fbe73 = 'https://telegra.ph/file/a4ec01498e764ae42c8c4.jpg'
          const _0x55b46c = { url: _0x2fbe73 }
          const _0x5a7df7 = {
            image: _0x55b46c,
            caption: 'Sukses join Rpg games',
          }
          buffery.sendMessage(bufferx.chat, _0x5a7df7, {
            quoted: bufferx,
          })
        }
        break
      case 'sellikan':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (_0x1368c9.length < 1) {
            return _0x4fd82e(
              'Kirim perintah *' +
                (_0x488eb4 + _0x50aa9b) +
                '* jumlah untuk dijual\n\nContoh *' +
                (_0x488eb4 + _0x50aa9b) +
                '* 10'
            )
          }
          jmlh = _0x4eeed5
          rp = 5 * jmlh
          if (getFish(bufferx.sender) < jmlh) {
            return _0x4fd82e('*Ikan Anda Tidak Cukup*')
          }
          sellFish(bufferx.sender, jmlh, balance)
          addBalance(bufferx.sender, rp, balance)
          const _0x5232ee = {}
          _0x5232ee.buttonId = '.inventori'
          _0x5232ee.buttonText = {}
          _0x5232ee.type = 1
          _0x5232ee.buttonText.displayText = 'Inventori'
          buttons = [_0x5232ee]
          bufferx.reply(
            '\uD83D\uDECD️ *MARKET*\n \u250A Seller : ' +
              _0x4d3cde +
              '\n \u250A Buyer : Admin\n \u250A Price/Fish : 5\n \u250A Status : Success\n \u250A Left FishPrice/Fish : ' +
              (await getFish(bufferx.sender)) +
              '\n \u250A Sales Results : $' +
              rp
          )
        }
        break
      case 'sellbesi':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (_0x1368c9.length < 1) {
            return _0x4fd82e(
              'Kirim perintah *' +
                (_0x488eb4 + _0x50aa9b) +
                '* jumlah untuk dijual\n\nContoh *' +
                (_0x488eb4 + _0x50aa9b) +
                '* 10'
            )
          }
          jmlh = _0x4eeed5
          rp = 10 * jmlh
          if (getBesi(bufferx.sender) < jmlh) {
            return _0x4fd82e('Besi Tidak Cukup')
          }
          sellBesi(bufferx.sender, jmlh, balance)
          addBalance(bufferx.sender, rp, balance)
          const _0x29f353 = {}
          _0x29f353.buttonId = '.inventori'
          _0x29f353.buttonText = {}
          _0x29f353.type = 1
          _0x29f353.buttonText.displayText = 'Inventori'
          buttons = [_0x29f353]
          bufferx.reply(
            '\uD83D\uDECD️ MARKET\n \u250A Seller : ' +
              _0x4d3cde +
              '\n \u250A Buyer : Admin\n \u250A Harga/Besi : 10\n \u250A Status : Sukses\n \u250A Sisa Besi : ' +
              (await getBesi(bufferx.sender)) +
              '\n \u250A Sales Results : $' +
              rp
          )
        }
        break
      case 'sellemas':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (_0x1368c9.length < 1) {
            return _0x4fd82e(
              'Kirim perintah *' +
                (_0x488eb4 + _0x50aa9b) +
                '* jumlah untuk dijual\n\nContoh *' +
                (_0x488eb4 + _0x50aa9b) +
                '* 10'
            )
          }
          jmlh = _0x4eeed5
          rp = 25 * jmlh
          if (getEmas(bufferx.sender) < jmlh) {
            return _0x4fd82e('Emas Anda Tidak Cukup')
          }
          sellEmas(bufferx.sender, jmlh, balance)
          addBalance(bufferx.sender, rp, balance)
          const _0xc438f7 = {}
          _0xc438f7.buttonId = '.inventori'
          _0xc438f7.buttonText = {}
          _0xc438f7.type = 1
          _0xc438f7.buttonText.displayText = 'Inventori'
          buttons = [_0xc438f7]
          bufferx.reply(
            '\uD83D\uDECD️ MARKET\n \u250A Seller : ' +
              _0x4d3cde +
              '\n \u250A Buyer : Admin\n \u250A Harga/Emas : 25\n \u250A Status : Sukses\n \u250A Sisa Emas : ' +
              getEmas(bufferx.sender) +
              '\n \u250A Sales Results : $' +
              rp
          )
        }
        break
      case 'jelajah':
        {
          var _0x14c5c5 = _0x1368c9.join(' ')
          if (_0x14c5c5 == 'corbiens river') {
            var _0x4910fd = 'https://telegra.ph/file/00018dab77a6cea81523e.jpg'
            setTimeout(async () => {
              const _0x429875 = Math.ceil(Math.random() * 70),
                _0x18b453 = Math.ceil(Math.random() * 15)
              addStone(bufferx.sender, _0x429875)
              addIkan(bufferx.sender, _0x18b453)
              const _0x273696 = { url: _0x4910fd }
              const _0x185cec = {
                image: _0x273696,
                caption:
                  '*Congratulation \uD83C\uDF8A*' +
                  enter +
                  enter +
                  'Kamu mendapatkan *' +
                  _0x429875 +
                  '* batu dan *' +
                  _0x18b453 +
                  '* ikan' +
                  enter +
                  enter +
                  'Cek inventory anda dengan cara ketik ' +
                  _0x488eb4 +
                  'inventory',
              }
              buffery.sendMessage(bufferx.chat, _0x185cec, {
                quoted: bufferx,
              })
            }, 2000)
            setTimeout(() => {
              bufferx.reply('Sedang berpetualang, silahkan tunggu...')
            }, 0)
          } else {
            if (_0x14c5c5 === 'chiltawa woods') {
              let _0x1e59f5 =
                'https://telegra.ph/file/77c3badc9f97d6589a30f.jpg'
              setTimeout(async () => {
                const _0x9d0fe9 = Math.ceil(Math.random() * 110),
                  _0x5d41e8 = Math.ceil(Math.random() * 20)
                addStone(bufferx.sender, _0x9d0fe9)
                addKayu(bufferx.sender, _0x5d41e8)
                const _0x5b2ee3 = { url: _0x1e59f5 }
                const _0x1d5d19 = {
                  image: _0x5b2ee3,
                  caption:
                    '*Congratulation \uD83C\uDF8A*' +
                    enter +
                    enter +
                    'Kamu mendapatkan *' +
                    _0x9d0fe9 +
                    '* batu dan *' +
                    _0x5d41e8 +
                    '* kayu' +
                    enter +
                    enter +
                    'Cek inventory anda dengan cara ketik ' +
                    _0x488eb4 +
                    'inventory',
                }
                buffery.sendMessage(bufferx.chat, _0x1d5d19, {
                  quoted: bufferx,
                })
              }, 2000)
              setTimeout(() => {
                bufferx.reply('Sedang berpetualang, silahkan tunggu...')
              }, 0)
            } else {
              if (_0x14c5c5 === 'cochher sea') {
                let _0x4b4f15 =
                  'https://telegra.ph/file/eabfc907cfc447386b0c0.jpg'
                setTimeout(async () => {
                  const _0x2abbf4 = Math.ceil(Math.random() * 65)
                  addIkan(bufferx.sender, _0x2abbf4)
                  const _0x496d32 = { url: _0x4b4f15 }
                  const _0x2562ae = {
                    image: _0x496d32,
                    caption:
                      '*Congratulation \uD83C\uDF8A*' +
                      enter +
                      enter +
                      'Kamu mendapatkan *' +
                      _0x2abbf4 +
                      '* ikan' +
                      enter +
                      enter +
                      'Cek inventory anda dengan cara ketik ' +
                      _0x488eb4 +
                      'inventory',
                  }
                  buffery.sendMessage(bufferx.chat, _0x2562ae, {
                    quoted: bufferx,
                  })
                }, 2000)
                setTimeout(() => {
                  bufferx.reply('Sedang berpetualang, silahkan tunggu...')
                }, 0)
              } else {
                if (_0x14c5c5 === 'limingstall mountains') {
                  let _0x131de6 =
                    'https://telegra.ph/file/19a10ff95c31af10267e4.jpg'
                  setTimeout(() => {
                    const _0x3f50f8 = Math.ceil(Math.random() * 50),
                      _0xfe3a91 = Math.ceil(Math.random() * 80)
                    addOre(bufferx.sender, _0x3f50f8)
                    addStone(bufferx.sender, _0xfe3a91)
                    const _0x591096 = { url: _0x131de6 }
                    const _0x5022da = {
                      image: _0x591096,
                      caption:
                        '*Congratulation \uD83C\uDF8A*' +
                        enter +
                        enter +
                        'Kamu mendapatkan *' +
                        _0x3f50f8 +
                        '* copper ore dan ' +
                        _0xfe3a91 +
                        ' batu' +
                        enter +
                        enter +
                        'Cek inventory anda dengan cara ketik ' +
                        _0x488eb4 +
                        'inventory',
                    }
                    buffery.sendMessage(bufferx.chat, _0x5022da, {
                      quoted: bufferx,
                    })
                  }, 2000)
                  setTimeout(() => {
                    bufferx.reply('Sedang berpetualang, silahkan tunggu...')
                  }, 0)
                } else {
                  if (_0x14c5c5 === 'chade mountain') {
                    let _0x3278bb =
                      'https://telegra.ph/file/efdcd7d07dd22294695a8.jpg'
                    setTimeout(() => {
                      const _0x373973 = Math.ceil(Math.random() * 40),
                        _0xfe4b42 = Math.ceil(Math.random() * 60)
                      addOre(bufferx.sender, _0x373973)
                      addStone(bufferx.sender, _0xfe4b42)
                      const _0x19ff30 = { url: _0x3278bb }
                      const _0x300e63 = {
                        image: _0x19ff30,
                        caption:
                          '*Congratulation \uD83C\uDF8A*' +
                          enter +
                          enter +
                          'Kamu mendapatkan *' +
                          _0x373973 +
                          '* copper ore dan ' +
                          _0xfe4b42 +
                          ' batu' +
                          enter +
                          enter +
                          'Cek inventory anda dengan cara ketik ' +
                          _0x488eb4 +
                          'inventory',
                      }
                      buffery.sendMessage(bufferx.chat, _0x300e63, {
                        quoted: bufferx,
                      })
                    }, 3000)
                    setTimeout(() => {
                      bufferx.reply('Sedang berpetualang, silahkan tunggu...')
                    }, 0)
                  } else {
                    if (_0x14c5c5 === 'gerbil woods') {
                      let _0xc14c19 =
                        'https://telegra.ph/file/44fc684be9865c0fcb5fa.jpg'
                      setTimeout(async () => {
                        const _0x365b9f = Math.ceil(Math.random() * 90)
                        const _0x24fe3f = Math.ceil(Math.random() * 45)
                        addStone(bufferx.sender, _0x365b9f)
                        addKayu(bufferx.sender, _0x24fe3f)
                        const _0x3c8573 = { url: _0xc14c19 }
                        const _0x57f170 = {
                          image: _0x3c8573,
                          caption:
                            '*Congratulation \uD83C\uDF8A*' +
                            enter +
                            enter +
                            'Kamu mendapatkan *' +
                            _0x365b9f +
                            '* batu dan *' +
                            _0x24fe3f +
                            '* kayu' +
                            enter +
                            enter +
                            'Cek inventory anda dengan cara ketik ' +
                            _0x488eb4 +
                            'inventory',
                        }
                        buffery.sendMessage(bufferx.chat, _0x57f170, {
                          quoted: bufferx,
                        })
                      }, 2000)
                      setTimeout(() => {
                        bufferx.reply(
                          'Sedang berpetualang, silahkan tunggu...'
                        )
                      }, 0)
                    } else {
                      if (_0x14c5c5 === 'moobiens grassland') {
                        let _0x48a859 =
                          'https://telegra.ph/file/0c3fa86f57a4f6d9c4c0e.jpg'
                        setTimeout(() => {
                          const _0x26163b = Math.ceil(Math.random() * 200)
                          const _0x33b234 = Math.ceil(Math.random() * 20)
                          addStone(bufferx.sender, _0x26163b)
                          addKayu(bufferx.sender, _0x33b234)
                          const _0x1fc32b = { url: _0x48a859 }
                          const _0x3b566a = {
                            image: _0x1fc32b,
                            caption:
                              '*Congratulation \uD83C\uDF8A*' +
                              enter +
                              enter +
                              'Kamu mendapatkan *' +
                              _0x26163b +
                              '* batu dan ' +
                              _0x33b234 +
                              ' kayu' +
                              enter +
                              enter +
                              'Cek inventory anda dengan cara ketik ' +
                              _0x488eb4 +
                              'inventory',
                          }
                          buffery.sendMessage(bufferx.chat, _0x3b566a, {
                            quoted: bufferx,
                          })
                        }, 2000)
                        setTimeout(() => {
                          _0x4fd82e('Sedang berpetualang, silahkan tunggu...')
                        }, 0)
                      } else {
                        let _0x4bfcab = await getBuffer(
                          'https://telegra.ph/file/16857796fab2ccb6cffc2.jpg'
                        )
                        tesk =
                          '*PILIH WILAYAH YANG INGIN KAMU JELAJAHI*\n\n\n\u26AA Corbiens River\n\uD83D\uDD35 Cochher Sea\n\u26AB Moobiens Grassland\n\uD83D\uDFE3 Gerbil Woods\n\uD83D\uDFE2 Chiltawa Woods\n\uD83D\uDFE0 Limingstall Mountains\n\uD83D\uDD34 Chade Mountain\n\nExample :\n- ' +
                          _0x488eb4 +
                          'jelajah corbiens river\n'
                        const _0x15367b = {
                          image: _0x4bfcab,
                          caption: tesk,
                        }
                        buffery.sendMessage(bufferx.chat, _0x15367b, {
                          quoted: bufferx,
                        })
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break
      case 'mancing':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          setTimeout(() => {
            const _0x1e78a4 = Math.ceil(Math.random() * 10)
            addIkan(bufferx.sender, _0x1e78a4)
            bufferx.reply(
              '*Congratulation \uD83C\uDF8A*\n\n kamu mendapatkan *' +
                _0x1e78a4 +
                '* Ikan selama 2 menit'
            )
          }, 6000)
          setTimeout(() => {
            bufferx.reply('Berhasil Mendapatkan Ikan . . .')
          }, 4000)
          setTimeout(() => {
            bufferx.reply('\uD83C\uDFA3 Menarik Kail. . .')
          }, 3000)
          setTimeout(() => {
            bufferx.reply('\uD83C\uDFA3 Mulai Memancing . . .')
          }, 0)
        }
        break
      case 'jualikan':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' jumlah yg ingin di jual\n\nContoh ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 10'
            )
          }
          bayar = _0x1368c9.join(' ')
          const _0x1a8d1d = bayar * 10000
          if (getMancingIkan(bufferx.sender) <= 1) {
            return bufferx.reply(
              'Maaf ' + _0x4d3cde + ' ikan kamu belum cukup, minimal 2 ikan'
            )
          }
          if (getMancingIkan(bufferx.sender) >= 1) {
            jualIkan(bufferx.sender, bayar)
            addKoinUser(bufferx.sender, _0x1a8d1d)
            await bufferx.reply(
              '*\u300C PENJUALAN BERHASIL \u300D*' +
                enter +
                enter +
                '*Jumlah ikan dijual:* ' +
                bayar +
                enter +
                '*Uang didapat:* ' +
                _0x1a8d1d +
                enter +
                enter +
                '*Sisa ikan:* ' +
                getMancingIkan(bufferx.sender) +
                enter +
                '*Sisa uang:* ' +
                checkATMuser(bufferx.sender)
            )
          }
        }
        break
      case 'jualcoal':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' jumlah yg ingin di jual\n\nContoh ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 10'
            )
          }
          bayar = _0x1368c9.join(' ')
          const _0x132684 = bayar * 15000
          if (getMiningcoal(bufferx.sender) <= 1) {
            return bufferx.reply(
              'Maaf ' + _0x4d3cde + ' kamu tidak punya coal'
            )
          }
          if (getMiningcoal(bufferx.sender) >= 1) {
            jualcoal(bufferx.sender, bayar)
            addKoinUser(bufferx.sender, _0x132684)
            await bufferx.reply(
              '*\u300C PENJUALAN BERHASIL \u300D*' +
                enter +
                enter +
                '*Jumlah Coal dijual:* ' +
                bayar +
                enter +
                '*Uang didapat:* ' +
                _0x132684 +
                enter +
                enter +
                '*Sisa coal:* ' +
                getMiningcoal(bufferx.sender) +
                enter +
                '*Sisa uang:* ' +
                checkATMuser(bufferx.sender)
            )
          }
        }
        break
      case 'lebur':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' jumlah yg ingin di jual\n\nContoh ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 10'
            )
          }
          bayar = _0x1368c9.join(' ')
          const _0x1cb111 = bayar * 2
          if (getMiningore(bufferx.sender) <= 1) {
            return bufferx.reply(
              'Maaf ' + _0x4d3cde + ' ore kamu belum cukup, minimal 2 ore'
            )
          }
          if (getMiningore(bufferx.sender) >= 1) {
            jualore(bufferx.sender, bayar)
            addIngot(bufferx.sender, _0x1cb111)
            await bufferx.reply(
              '*\u300C LEBUR BERHASIL \u300D*\n\n*Jumlah Ore dilebur :* ' +
                bayar +
                '\n*Ingot didapat:* ' +
                _0x1cb111 +
                '\n\n*Sisa Ore:* ' +
                getMiningore(bufferx.sender)
            )
          }
        }
        break
      case 'jualstone':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' jumlah yg ingin di jual\n\nContoh ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 10'
            )
          }
          bayar = _0x1368c9.join(' ')
          const _0x50920a = bayar * 900
          if (getMiningstone(bufferx.sender) <= 1) {
            return bufferx.reply(
              'Maaf ' + _0x4d3cde + ' stone kamu belum cukup, minimal 2 stone'
            )
          }
          if (getMiningstone(bufferx.sender) >= 1) {
            jualstone(bufferx.sender, bayar)
            addKoinUser(bufferx.sender, _0x50920a)
            await bufferx.reply(
              '*\u300C PENJUALAN BERHASIL \u300D*' +
                enter +
                enter +
                '*Jumlah Batu dijual:* ' +
                bayar +
                enter +
                '*Uang didapat:* ' +
                _0x50920a +
                enter +
                enter +
                '*Sisa Batu:* ' +
                getMiningstone(bufferx.sender) +
                enter +
                '*Sisa uang:* ' +
                checkATMuser(bufferx.sender)
            )
          }
        }
        break
      case 'jualingot':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' jumlah yg ingin di jual\n\nContoh ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 10'
            )
          }
          bayar = _0x1368c9.join(' ')
          const _0x435f2f = bayar * 35000
          if (getMiningingot(bufferx.sender) <= 1) {
            return bufferx.reply(
              'Maaf ' + _0x4d3cde + ' ingot kamu belum cukup, minimal 2 ingot'
            )
          }
          if (getMiningingot(bufferx.sender) >= 1) {
            jualingot(bufferx.sender, bayar)
            addKoinUser(bufferx.sender, _0x435f2f)
            await bufferx.reply(
              '*\u300C PENJUALAN BERHASIL  \u300D*' +
                enter +
                enter +
                '*Jumlah Ingot dijual:* ' +
                bayar +
                enter +
                '*Uang didapat:* ' +
                _0x435f2f +
                enter +
                enter +
                '*Sisa Ingot:* ' +
                getMiningingot(bufferx.sender) +
                enter +
                '*Sisa uang:* ' +
                checkATMuser(bufferx.sender)
            )
          }
        }
        break
      case 'jualkayu':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' jumlah yg ingin di jual\n\nContoh ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 10'
            )
          }
          bayar = _0x1368c9.join(' ')
          const _0x177fe6 = bayar * 18000
          if (getNebangKayu(bufferx.sender) <= 1) {
            return bufferx.reply(
              'Maaf ' + _0x4d3cde + ' kayu kamu belum cukup, minimal 2 kayu'
            )
          }
          if (getNebangKayu(bufferx.sender) >= 1) {
            jualkayu(bufferx.sender, bayar)
            addKoinUser(bufferx.sender, _0x177fe6)
            await bufferx.reply(
              '*\u300C PENJUALAN BERHASIL  \u300D*' +
                enter +
                enter +
                '*Jumlah Kayu dijual:* ' +
                bayar +
                enter +
                '*Uang didapat:* ' +
                _0x177fe6 +
                enter +
                enter +
                '*Sisa Kayu :* ' +
                (await getNebangKayu(bufferx.sender)) +
                enter +
                '*Sisa uang:* ' +
                (await checkATMuser(bufferx.sender))
            )
          }
        }
        break
      case 'nebang':
        {
          setTimeout(() => {
            const _0x39a133 = Math.ceil(Math.random() * 20)
            addKayu(bufferx.sender, _0x39a133)
            bufferx.reply(
              '*Congratulation \uD83C\uDF8A*' +
                enter +
                enter +
                'kamu mendapatkan *' +
                _0x39a133 +
                '*kayu selama 2 menit'
            )
          }, 2000)
          setTimeout(() => {
            _0x4fd82e('Sedang menebang, silahkan tunggu...')
          }, 0)
        }
        break
      case 'goplanet':
        {
          setTimeout(() => {
            const _0x50e2da = Math.ceil(Math.random() * 100)
            const _0x4f8946 = [
              'merkurius',
              'venus',
              'mars',
              'jupiter',
              'saturnus',
              'neptunus',
              'uranus',
            ]
            const _0xdf1b29 =
              _0x4f8946[Math.floor(Math.random() * _0x4f8946.length)]
            addPlanet(bufferx.sender, _0x50e2da)
            bufferx.reply(
              '*Congratulation \uD83C\uDF8A*' +
                enter +
                enter +
                'kamu mendapatkan *' +
                _0x50e2da +
                ' bahan kimia dari  ' +
                _0xdf1b29 +
                '* selama 2 tahun'
            )
          }, 2000)
          setTimeout(() => {
            _0x4fd82e('Sedang meroket \uD83D\uDE31, silahkan tunggu... 2 tahun')
          }, 0)
        }
        break
      case 'jualbahankimia':
        {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x193c25) {
            return _0x4fd82e(
              'Kamu belum terdaftar dalam  database rpg silahkan ketik .joinrpg'
            )
          }
          if (!_0x4eeed5) {
            return bufferx.reply(
              'Kirim perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' jumlah yg ingin di jual\n\nContoh ' +
                (_0x488eb4 + _0x50aa9b) +
                ' 10'
            )
          }
          buayar = _0x1368c9.join(' ')
          const _0x3682a7 = buayar * 1000
          if (getBertualangPlanet(bufferx.sender) <= 1) {
            return _0x4fd82e(
              'maaf ' + _0x4d3cde + ' kamu tidak punya bahankimia'
            )
          }
          if (getBertualangPlanet(bufferx.sender) >= 1) {
            jualbahankimia(bufferx.sender, buayar)
            addKoinUser(bufferx.sender, _0x3682a7)
            await _0x4fd82e(
              '*\u300C PENJUALAN BERHASIL \u300D*' +
                enter +
                enter +
                '*Jumlah bahankimia dijual:* ' +
                buayar +
                enter +
                '*Uang didapat:* ' +
                _0x3682a7 +
                enter +
                enter +
                '*Sisa bahankimia:* ' +
                getBertualangPlanet(bufferx.sender) +
                enter +
                '*Sisa uang:* ' +
                checkATMuser(bufferx.sender) +
                enter +
                enter
            )
          }
        }
        break
      case 'chatgpt':
      case 'openai':
      case 'ai':
        {
          if (!_0x4eeed5) {
            return _0x4fd82e(
              'Kirim perintah:\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' query\n\nContoh penggunaan:\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' apa itu openai'
            )
          }
          bufferx.reply(mess.wait)
          try {
            const _0x23f8a3 = { apiKey: bufferc.OpenAIKey }
            const _0x14eb95 = new Configuration(_0x23f8a3),
              _0x5dd0e2 = new OpenAIApi(_0x14eb95),
              _0x198e6c = {
                model: 'gpt-3.5-turbo',
                messages: [
                  {
                    role: 'user',
                    content: _0x4eeed5,
                  },
                ],
              }
            const _0x5bf929 = await _0x5dd0e2.createChatCompletion(_0x198e6c)
            bufferx.reply(_0x5bf929.data.choices[0].message.content + '\n\n')
          } catch (_0x460a92) {
            bufferx.reply(
              'Uppsss... erorr\ncek kembali apikey openai kamu di config.json\n\nBeberapa tempat run juga tidak support openai'
            )
          }
        }
        limitAdd(bufferx.sender, limit)
        break
      case 'aidraw':
      case 'aidrawing':
      case 'image':
      case 'img':
      case 'chatgptimg':
      case 'openaiimg':
      case 'aiimg':
        {
          if (
            isLimit(bufferx.sender, _0x220fef, _0x1a31d4, _0x1ebfe6, limit)
          ) {
            return bufferx.reply(
              'Limit kamu sudah habis silahkan kirim ' +
                _0x488eb4 +
                'limit untuk mengecek limit'
            )
          }
          if (!_0x4eeed5) {
            return _0x4fd82e(
              'Kirim perintah:\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' query\n\nContoh penggunaan:\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' kabbah'
            )
          }
          _0x4fd82e(mess.wait)
          try {
            const _0x30ef9d = { apiKey: bufferc.OpenAIKey }
            const _0x29ab38 = new Configuration(_0x30ef9d),
              _0x49cf98 = new OpenAIApi(_0x29ab38),
              _0x33a5a9 = {
                prompt: _0x4eeed5,
                n: 1,
                size: '512x512',
              }
            const _0x17967c = await _0x49cf98.createImage(_0x33a5a9),
              _0x52c38b = { url: _0x17967c.data.data[0].url }
            const _0x4f6ca1 = {
              image: _0x52c38b,
              caption: '',
            }
            buffery.sendMessage(bufferx.chat, _0x4f6ca1, {
              quoted: bufferx,
            })
          } catch (_0x3f8084) {
            bufferx.reply(_0x3f8084.message)
          }
          limitAdd(bufferx.sender, limit)
        }
        break
      case 'confess':
      case 'menfes':
      case 'menfess':
        {
          this.menfes = this.menfes ? this.menfes : {}
          roof = Object.values(this.menfes).find((_0x517f80) =>
            [_0x517f80.a, _0x517f80.b].includes(bufferx.sender)
          )
          if (roof) {
            return _0x4fd82e('Kamu masih berada dalam sesi menfess')
          }
          if (bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Di private chat!')
          }
          if (!_0x4eeed5) {
            return _0x4fd82e(
              'Kirim Perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' nama|nomor|pesan\n\nContoh :\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' ' +
                _0x4d3cde +
                '|6292818802718|Menfes nih\n'
            )
          }
          if (!_0x4eeed5.includes('|')) {
            return _0x4fd82e(
              'Kirim Perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' nama|nomor|pesan\n\nContoh :\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' ' +
                _0x4d3cde +
                '|6292818802718|Menfes nih\n'
            )
          }
          let [_0x2f6757, _0x180462, _0x5e8e7c] = _0x4eeed5.split`|`
          if (_0x180462.startsWith('0')) {
            return _0x4fd82e(
              'Kirim Perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' nama|nomor|pesan\n\nContoh :\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' ' +
                _0x4d3cde +
                '|6292818802718|Menfes nih\n'
            )
          }
          if (isNaN(_0x180462)) {
            return _0x4fd82e(
              'Kirim Perintah ' +
                (_0x488eb4 + _0x50aa9b) +
                ' nama|nomor|pesan\n\nContoh :\n' +
                (_0x488eb4 + _0x50aa9b) +
                ' ' +
                _0x4d3cde +
                '|6292818802718|Menfes nih\n'
            )
          }
          var _0x39fde8 =
            'Hi ada menfess nih buat kamu\n\nDari : ' +
            _0x2f6757 +
            '\nPesan : ' +
            _0x5e8e7c +
            '\n\n' +
            _0x488eb4 +
            'balasmenfess -- _terima menfess/confess\n' +
            _0x488eb4 +
            'tolakmenfess -- _tolak menfess/confess\n\n_Pesan ini di tulis oleh seseorang, bot hanya menyampaikan saja_'
          let _0x5456a3 = await getBuffer(
            'https://telegra.ph/file/c8fdfc8426f5f60b48cca.jpg'
          )
          const _0x2f6fe0 = { displayText: '\u270D️ Balas' }
          const _0x1e7662 = {
            buttonId: '.balasmenfess ' + bufferx.sender,
            buttonText: _0x2f6fe0,
            type: 1,
          }
          const _0xbe0e28 = { displayText: 'Tolak \uD83E\uDD1A' }
          const _0x468ae4 = {
            buttonId: '.tolakmenfess ' + bufferx.sender,
            buttonText: _0xbe0e28,
            type: 1,
          }
          const _0x557f55 = [_0x1e7662, _0x468ae4]
          let _0x42c03b = bufferx.sender
          this.menfes[_0x42c03b] = {
            id: _0x42c03b,
            a: bufferx.sender,
            b: _0x180462 + '@s.whatsapp.net',
            state: 'WAITING',
          }
          const _0x17dcaa = {
            image: _0x5456a3,
            caption: _0x39fde8,
          }
          await buffery.sendMessage(
            _0x180462 + '@s.whatsapp.net',
            _0x17dcaa,
            {}
          )
          bufferx.reply(
            'Pesan berhasil dikirim ke nomor tujuan. Moga aja di balas coy'
          )
        }
        break
      case 'balasmenfess':
        {
          roof = Object.values(this.menfes).find((_0x1d2063) =>
            [_0x1d2063.a, _0x1d2063.b].includes(bufferx.sender)
          )
          if (!roof) {
            return _0x4fd82e('Belum ada sesi menfess')
          }
          find = Object.values(this.menfes).find(
            (_0x433e70) => _0x433e70.state == 'WAITING'
          )
          let _0x121706 = Object.values(this.menfes).find(
              (_0x825040) =>
                [_0x825040.a, _0x825040.b].includes(bufferx.sender) &&
                _0x825040.state === 'WAITING'
            ),
            _0x73365a = [_0x121706.a, _0x121706.b].find(
              (_0x4bb49b) => _0x4bb49b !== bufferx.sender
            )
          find.b = bufferx.sender
          find.state = 'CHATTING'
          this.menfes[find.id] = { ...find }
          await buffery.sendMessage(_0x73365a, {
            text:
              '_@' +
              bufferx.sender.split('@')[0] +
              ' telah menerima menfess kamu, sekarang kamu bisa chat lewat bot ini_\n\n*NOTE :*\nJika ingin berhenti dari menfess, silahkan ketik .stopmenfess',
            mentions: [bufferx.sender],
          })
          const _0x8e3f25 = {
            text: '_Menfess telah diterima, sekarang kamu bisa chatan lewat bot ini_\n\n*NOTE :*\nJika ingin berhenti dari menfess, silahkan ketik .stopmenfess',
          }
          buffery.sendMessage(bufferx.chat, _0x8e3f25)
        }
        break
      case 'tolakmenfess':
        {
          roof = Object.values(this.menfes).find((_0x1a99f4) =>
            [_0x1a99f4.a, _0x1a99f4.b].includes(bufferx.sender)
          )
          if (!roof) {
            return _0x4fd82e('Belum ada sesi menfess')
          }
          let _0x16d9ce = Object.values(this.menfes).find(
              (_0x37c8a2) =>
                [_0x37c8a2.a, _0x37c8a2.b].includes(bufferx.sender) &&
                _0x37c8a2.state === 'WAITING'
            ),
            _0x23f5f7 = [_0x16d9ce.a, _0x16d9ce.b].find(
              (_0x1aca3c) => _0x1aca3c !== bufferx.sender
            )
          find = Object.values(this.menfes).find(
            (_0x4b02e7) => _0x4b02e7.state == 'WAITING'
          )
          buffery.sendMessage(_0x23f5f7, {
            text:
              '_Uppsss... @' +
              bufferx.sender.split('@')[0] +
              ' Menolak menfess kamu_',
            mentions: [bufferx.sender],
          })
          _0x4fd82e('Menfess berhasil di tolak \uD83E\uDD1A')
          delete this.menfes[roof.id]
        }
        break
      case 'stopconfess':
      case 'stopmenfess':
        {
          find = Object.values(this.menfes).find((_0x352792) =>
            [_0x352792.a, _0x352792.b].includes(bufferx.sender)
          )
          if (!find) {
            return _0x4fd82e('Belum ada sesi menfess')
          }
          const _0x495565 = find.a == bufferx.sender ? find.b : find.a,
            _0x235f18 = {
              text: '_Teman chat telah menghentikan menfess ini_',
              mentions: [bufferx.sender],
            }
          buffery.sendMessage(_0x495565, _0x235f18)
          await _0x4fd82e('ok')
          delete this.menfes[find.id]
        }
        break
      default:
        if (
          qwerta &&
          ['p', 'proses', 'Proses', 'P'].includes(qwerta) &&
          !qwertd
        ) {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!bufferx.quoted) {
            return bufferx.reply('Reply pesanan yang akan proses')
          }
          let _0x2043e9 = bufferx.quoted
              ? _0x4f0491.text
              : _0x4f0491.text.split(_0x1368c9[0])[1],
            _0x143ae5 =
              '\u300C *TRANSAKSI PENDING* \u300D\n\n```\uD83D\uDCC6 TANGGAL : @tanggal\n\u231A JAM     : @jam\n\u2728 STATUS  : Pending```\n\n\uD83D\uDCDD Catatan :\n@pesanan\n\nPesanan @user sedang di proses!'
          const _0x1439e4 = getTextSetProses(bufferx.chat, set_proses)
          if (_0x1439e4 !== undefined) {
            var _0x12a8ad = _0x1439e4
              .replace('@pesanan', _0x2043e9 ? _0x2043e9 : '-')
              .replace('@user', '@' + bufferx.quoted.sender.split('@')[0])
              .replace('@jam', _0x5ab0e8)
              .replace('@tanggal', tanggal(new Date()))
              .replace('@user', '@' + bufferx.quoted.sender.split('@')[0])
            buffery.sendTextWithMentions(bufferx.chat, _0x12a8ad, bufferx)
          } else {
            buffery.sendTextWithMentions(
              bufferx.chat,
              _0x143ae5
                .replace('@pesanan', _0x2043e9 ? _0x2043e9 : '-')
                .replace('@user', '@' + bufferx.quoted.sender.split('@')[0])
                .replace('@jam', _0x5ab0e8)
                .replace('@tanggal', tanggal(new Date()))
                .replace('@user', '@' + bufferx.quoted.sender.split('@')[0]),
              bufferx
            )
          }
        }
        if (
          qwerta &&
          ['d', 'done', 'Done', 'D'].includes(qwerta) &&
          !qwertd
        ) {
          if (!bufferx.isGroup) {
            return bufferx.reply('Fitur Khusus Group!')
          }
          if (!_0x28c746) {
            return bufferx.reply('Fitur Khusus admin!')
          }
          if (!bufferx.quoted) {
            return bufferx.reply('Reply pesanan yang telah di proses')
          }
          let _0x136b5a = bufferx.quoted
              ? _0x4f0491.text
              : _0x4f0491.text.split(_0x1368c9[0])[1],
            _0x3aab51 =
              '\u300C *TRANSAKSI BERHASIL* \u300D\n\n```\uD83D\uDCC6 TANGGAL : @tanggal\n\u231A JAM     : @jam\n\u2728 STATUS  : Berhasil```\n\nTerimakasih @user Next Order ya\uD83D\uDE4F'
          const _0x48e854 = getTextSetDone(bufferx.chat, set_done)
          if (_0x48e854 !== undefined) {
            var _0x12a8ad = _0x48e854
              .replace('@pesanan', _0x136b5a ? _0x136b5a : '-')
              .replace('@user', '@' + bufferx.quoted.sender.split('@')[0])
              .replace('@jam', _0x5ab0e8)
              .replace('@tanggal', tanggal(new Date()))
              .replace('@user', '@' + bufferx.quoted.sender.split('@')[0])
            buffery.sendTextWithMentions(bufferx.chat, _0x12a8ad, bufferx)
          } else {
            buffery.sendTextWithMentions(
              bufferx.chat,
              _0x3aab51
                .replace('@pesanan', _0x136b5a ? _0x136b5a : '-')
                .replace('@user', '@' + bufferx.quoted.sender.split('@')[0])
                .replace('@jam', _0x5ab0e8)
                .replace('@tanggal', tanggal(new Date()))
                .replace('@user', '@' + bufferx.quoted.sender.split('@')[0]),
              bufferx
            )
          }
        }
        if (qwerta.startsWith('=> ')) {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          function _0x56939b(_0x41d14c) {
            sat = JSON.stringify(_0x41d14c, null, 2)
            bang = util.format(sat)
            return (
              sat == undefined && (bang = util.format(_0x41d14c)),
              bufferx.reply(bang)
            )
          }
          try {
            bufferx.reply(
              util.format(
                eval('(async () => { return ' + qwerta.slice(3) + ' })()')
              )
            )
          } catch (_0x3c07e6) {
            bufferx.reply(util.format(_0x3c07e6))
          }
        }
        if (qwerta.startsWith('> ')) {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          try {
            let _0x3c3686 = await eval(qwerta.slice(2))
            if (typeof _0x3c3686 !== 'string') {
              _0x3c3686 = require('util').inspect(_0x3c3686)
            }
            await bufferx.reply(_0x3c3686)
          } catch (_0x2b3196) {
            await bufferx.reply(util.format(_0x2b3196))
          }
        }
        if (qwerta.startsWith('$ ')) {
          if (!_0x1a31d4) {
            return bufferx.reply(mess.OnlyOwner)
          }
          exec(qwerta.slice(2), (_0x36471c, _0x3b556c) => {
            if (_0x36471c) {
              return bufferx.reply('' + _0x36471c)
            }
            if (_0x3b556c) {
              return bufferx.reply(_0x3b556c)
            }
          })
        }
        if (bufferx.mtype == 'viewOnceMessageV2') {
          if (!bufferc.antiViewOnce) {
            return
          }
          let _0x2d7c1e = bufferx.message.viewOnceMessageV2.message
          console.log(_0x2d7c1e)
          let _0x19bb6c = Object.keys(_0x2d7c1e)[0],
            _0x36c836 = await downloadContentFromMessage(
              _0x2d7c1e[_0x19bb6c],
              _0x19bb6c == 'imageMessage' ? 'image' : 'video'
            ),
            _0x380d8b = Buffer.from([])
          for await (const _0x213762 of _0x36c836) {
            _0x380d8b = Buffer.concat([_0x380d8b, _0x213762])
          }
          let _0x33bb90 =
            '\u300C *ANTI VIEWONCE MESSAGE* \u300D\n      \n\uD83D\uDCDB *Name* : ' +
            bufferx.pushName +
            '\n\uD83D\uDC64 *User* : @' +
            bufferx.sender.split('@')[0] +
            '\n\u23F0 *Clock* : ' +
            moment.tz('Asia/Makassar').format('HH:mm:ss') +
            ' WITA \n\u270D️ *MessageType* : ' +
            bufferx.mtype +
            '\n\uD83D\uDCAC *Caption* : ' +
            (bufferx.msg.caption ? bufferx.msg.caption : 'no caption')
          await buffery.sendTextWithMentions(
            bufferx.chat,
            _0x33bb90,
            bufferx
          )
          await delay(500)
          if (/video/.test(_0x19bb6c)) {
            return buffery.sendFile(
              bufferx.chat,
              _0x380d8b,
              'media.mp4',
              _0x2d7c1e[_0x19bb6c].caption || '',
              bufferx
            )
          } else {
            if (/image/.test(_0x19bb6c)) {
              return buffery.sendFile(
                bufferx.chat,
                _0x380d8b,
                'media.jpg',
                _0x2d7c1e[_0x19bb6c].caption || '',
                bufferx
              )
            }
          }
        }
        if (bufferx.chat.endsWith('@s.whatsapp.net') && !qwertd) {
          this.menfes = this.menfes ? this.menfes : {}
          let _0x2a9282 = Object.values(this.menfes).find(
            (_0x19aa7b) =>
              [_0x19aa7b.a, _0x19aa7b.b].includes(bufferx.sender) &&
              _0x19aa7b.state === 'CHATTING'
          )
          if (_0x2a9282) {
            if (/^.*(next|leave|start)/.test(bufferx.text)) {
              return
            }
            if (
              [
                '.next',
                '.leave',
                '.stop',
                '.start',
                'Cari Partner',
                'Keluar',
                'Lanjut',
                'Stop',
              ].includes(bufferx.text)
            ) {
              return
            }
            find = Object.values(this.menfes).find((_0x84e936) =>
              [_0x84e936.a, _0x84e936.b].includes(bufferx.sender)
            )
            let _0x7fb708 = find.a == bufferx.sender ? find.b : find.a
            await bufferx.copyNForward(
              _0x7fb708,
              true,
              bufferx.quoted && bufferx.quoted.fromMe
                ? {
                    contextInfo: {
                      ...bufferx.msg.contextInfo,
                      participant: _0x7fb708,
                    },
                  }
                : {}
            )
          }
        }
        if (bufferx.chat.endsWith('@s.whatsapp.net') && !qwertd) {
          this.anonymous = this.anonymous ? this.anonymous : {}
          let _0x3f0b87 = Object.values(this.anonymous).find(
            (_0x17aad6) =>
              [_0x17aad6.a, _0x17aad6.b].includes(bufferx.sender) &&
              _0x17aad6.state === 'CHATTING'
          )
          if (_0x3f0b87) {
            if (/^.*(next|leave|start)/.test(bufferx.text)) {
              return
            }
            if (
              [
                '.next',
                '.leave',
                '.stop',
                '.start',
                'Cari Partner',
                'Keluar',
                'Lanjut',
                'Stop',
              ].includes(bufferx.text)
            ) {
              return
            }
            let _0x3ed8ca = [_0x3f0b87.a, _0x3f0b87.b].find(
              (_0x21935a) => _0x21935a !== bufferx.sender
            )
            bufferx.copyNForward(
              _0x3ed8ca,
              true,
              bufferx.quoted && bufferx.quoted.fromMe
                ? {
                    contextInfo: {
                      ...bufferx.msg.contextInfo,
                      forwardingScore: 0,
                      isForwarded: true,
                      participant: _0x3ed8ca,
                    },
                  }
                : {}
            )
          }
          return true
        }
    }
  } catch (_0x20b45d) {
    bufferx.reply(util.format(_0x20b45d))
  }
}
let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log(chalk.redBright('Update ' + __filename))
  delete require.cache[file]
  require(file)
})
