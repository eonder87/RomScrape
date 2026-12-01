# RomScrape

[English](#english) | [Türkçe](#türkçe)

## English

> **Work in progress.** RomScrape is under active development. Features and data formats may change.

RomScrape is a desktop app for matching ROMs to games by hand. Pick a platform on the left, pick a ROM list on the right, and drag ROM groups onto the games they belong to.

### Features

- Game list for each platform, with alternate names and release status
- ROM list shown in groups, with CHD and ROM entries separated
- Drag and drop matching; matched groups leave the ROM list and return when removed
- MAME source file (cpp) shown next to each ROM
- Stat (green / red) and Superstat (blue) for each ROM
- Lock a game to protect it from changes
- Search games by name, alternate name or cpp of matched ROMs; search ROMs by name or cpp
- Automatic saving
- Light and dark theme, Turkish and English, 720p / 1080p / 1440p / 2160p zoom

### Requirements

- [Node.js](https://nodejs.org) 22.12 or newer
- Developed and tested on Windows

### Getting started

Download or clone the repository, then run in its folder:

```
npm install
npm start
```

On Windows you can use `run.bat` instead. The first run installs the packages; run it again to start the app.

### Usage

1. Choose a platform and a ROM list at the top.
2. Drag a ROM group from the right onto a game.
3. Click **Stat** or **Superstat** next to a ROM to change its value.
4. Click **×** next to the first entry of a group to remove that group.
5. Click the lock to protect a game.

### Data

| Folder | Content |
|---|---|
| `data/input/platforms` | Game list of each platform (JSON) |
| `data/input/roms` | ROM lists, one folder per source (JSON or TXT) |
| `data/output` | Your matches, one JSON file per platform |

In TXT lists each line is one ROM and a blank line starts a new group.

Saved matches look like this:

```json
{
  "DatabaseID": 12049,
  "Name": "005",
  "Locked": false,
  "Roms": [
    [
      { "Name": "005", "Stat": "green", "Superstat": "blue" },
      { "Name": "005a", "Stat": null, "Superstat": null }
    ]
  ]
}
```

### Contributing

Issues and pull requests are welcome.

### Data sources

- [LaunchBox Games Database](https://gamesdb.launchbox-app.com)
- [MAME](https://www.mamedev.org)

RomScrape is not affiliated with these projects. It does not contain any ROM or CHD files.

---

## Türkçe

> **Geliştirme aşamasında.** RomScrape'in geliştirilmesi sürüyor. Özellikler ve veri biçimleri değişebilir.

RomScrape, ROM'ları oyunlarla elle eşleştirmek için bir masaüstü uygulamasıdır. Solda bir platform, sağda bir ROM listesi seçip ROM gruplarını ait oldukları oyunların üzerine sürüklersiniz.

### Özellikler

- Her platformun oyun listesi, alternatif isimler ve çıkış durumu
- CHD ve ROM'ları ayrılmış, gruplar hâlinde ROM listesi
- Sürükle bırak ile eşleştirme; eşleşen grup listeden düşer, kaldırılınca geri döner
- Her ROM'un yanında MAME kaynak dosyası (cpp)
- Her ROM için Stat (green / red) ve Superstat (blue)
- Oyunu değişikliklere karşı kilitleme
- Oyunları ad, alternatif isim veya eşleşen ROM'ların cpp'siyle; ROM'ları ad veya cpp ile arama
- Otomatik kayıt
- Aydınlık ve karanlık tema, Türkçe ve İngilizce, 720p / 1080p / 1440p / 2160p zoom

### Gereksinimler

- [Node.js](https://nodejs.org) 22.12 veya üstü
- Windows'ta geliştirildi ve denendi

### Başlarken

Depoyu indirin veya klonlayın, ardından klasöründe şunları çalıştırın:

```
npm install
npm start
```

Windows'ta bunun yerine `run.bat` kullanabilirsiniz. İlk çalıştırma paketleri kurar, uygulamayı açmak için bir kez daha çalıştırın.

### Kullanım

1. Üstten bir platform ve bir ROM listesi seçin.
2. Sağdaki ROM grubunu bir oyunun üzerine sürükleyin.
3. Değerini değiştirmek için ROM'un yanındaki **Stat** veya **Superstat** butonuna tıklayın.
4. Grubu kaldırmak için ilk satırının yanındaki **×** butonuna tıklayın.
5. Oyunu korumak için kilide tıklayın.

### Veriler

| Klasör | İçerik |
|---|---|
| `data/input/platforms` | Her platformun oyun listesi (JSON) |
| `data/input/roms` | ROM listeleri, her kaynak için bir klasör (JSON veya TXT) |
| `data/output` | Eşleştirmeleriniz, platform başına bir JSON dosyası |

TXT listelerinde her satır bir ROM'dur, boş satır yeni grup başlatır.

Kaydedilen eşleştirme şöyle görünür:

```json
{
  "DatabaseID": 12049,
  "Name": "005",
  "Locked": false,
  "Roms": [
    [
      { "Name": "005", "Stat": "green", "Superstat": "blue" },
      { "Name": "005a", "Stat": null, "Superstat": null }
    ]
  ]
}
```

### Katkıda bulunma

Issue ve pull request'lere açığız.

### Veri kaynakları

- [LaunchBox Games Database](https://gamesdb.launchbox-app.com)
- [MAME](https://www.mamedev.org)

RomScrape bu projelerle bağlantılı değildir. İçinde ROM veya CHD dosyası bulunmaz.
