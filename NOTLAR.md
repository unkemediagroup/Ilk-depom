# Oturum Notları

Tarih: 2026-11-10

## Ortam kontrolleri
- Node.js: v22.23.4, npm: 10.9.9
- Python: 3.13.18, pip: 24.0

## OmniRoute kurulumu
- Komut: `npm install -g omniroute`
- Sürüm: 3.8.53, çalıştırma komutu: `omniroute`
- Not: Container geçici; oturum bitince global kurulum silinir.
  Kalıcı olması için setup script'ine eklenebilir.

## OmniRoute nedir?
Açık kaynak (yazar: Diego Souza) bir "AI gateway / router". Claude Code, Codex,
Cursor, Cline, Copilot gibi araçları tek bir OpenAI uyumlu endpoint üzerinden
yüzlerce (~380) AI sağlayıcısına bağlar.

- **Tek endpoint:** Tüm sağlayıcılar için tek API adresi/anahtar.
- **Otomatik fallback:** Bir sağlayıcı limite takılırsa/çökerse diğerine geçer.
- **Ücretsiz katmanları birleştirme:** Birçok sağlayıcının free tier'ını
  tek yerden kullanma, kota takibi (dashboard).
- **Routing stratejileri:** ~20 farklı yönlendirme stratejisi.
- **Token sıkıştırma:** RTK + Caveman ile token tasarrufu iddiası.
- **Ek özellikler:** MCP/A2A desteği, dashboard, PWA/desktop, headless mod
  (`serve --headless`).

Uyarı: Ücretsiz kotalar her sağlayıcıya aittir; kendi hesaplarınızı bağlamanız
ve her sağlayıcının kullanım şartlarına uymanız gerekir.

## Kalıcılık ayarları (eklendi)
- `CLAUDE.md`: kullanıcı tercihleri her oturumda otomatik yüklenir.
- `.claude/skills/omniroute/SKILL.md`: OmniRoute yeteneği.
- `.claude/hooks/session-start.sh` + `.claude/settings.json`: her cloud oturumunda
  OmniRoute eksikse otomatik kurulur (sunucu başlatılmaz).
- Hook'un varsayılan branch'e merge edilmesi sonrası tüm yeni oturumlar kullanır.

- `claude-code-setup` eklentisi settings.json ile etkinleştirildi (bkz. CLAUDE.md).

- agency-agents kuruldu: 92 ajan `.claude/agents/` altında (engineering, testing, project-management, design).

- 2026-11-10: İlk Shorts videosu üretildi: `videos/body-heals/body-heals.mp4` (Lemo-Opuscar, Watercolor Brush).
- Kullanıcı geri bildirimi: animasyonlar beğenildi; çizim sesleri (cızırtı) ve sıkıcı anlatım beğenilmedi. Lemo-Opuscar eklenti olarak kalıcı kaydedildi.
- onetake skill eklendi (`.claude/skills/onetake`, ticari olmayan lisans).
- gbro-collage-broll skill eklendi (MIT, Gemini API anahtarı gerekir).
- HyperFrames eklentisi eklendi (Apache-2.0).
- 2026-11-10: "Nobody Is Coming to Save You" Shorts videosu: `videos/nobody/` (Woodcut Print, kullanıcının sesi, 29.6 sn).
- İmza karakter kaydedildi: `characters/red-neon/` (Kırmızı Neon).
- "Motivation / Discipline / Obsession" videosu (Kırmızı Neon, sessiz, 27 sn): `videos/obsession/`.
- 2026-11-11: "How Do Our Wounds Actually Heal?" Shorts (Kırmızı Neon + neon mikro dünya, TTS am_puck, müziksiz, 35.8 sn): `videos/wounds/`.
- 2026-11-11: "Nobody Is Coming to Save You" (Kırmızı Neon, siyah evren, kullanıcının sesi, 29 sn, senaryo tablosu SCRIPT.md): `videos/nobody-red/`.
- 2026-11-11: "Nobody Is Coming to Save You" Kül ve Ateş versiyonu (erimiş altın çatlaklı figür, kömür karası zemin): `videos/nobody-forge/`.
- 2026-11-11: "Nobody Is Coming to Save You" Gölge Kitle & Kül-Ateş versiyonu (4 sütunlu senaryo): `videos/nobody-crowd/`.
- 2026-11-12: PR #2 (AYAZ, kor rengi) bu branch'e birleştirildi; Kırmızı Neon (`characters/red-neon/`) silindi. Motivasyon videolarında ana karakter artık AYAZ (`characters/ayaz/ayaz.js` + `ayaz-karakter` skill).
- 2026-11-12: AYAZ ile ilk video "Nobody Is Coming to Save You": `videos/nobody-ayaz/` (kül→kor→zirvede altın ritüeli).
- 2026-11-12: AYAZ (sadece kırmızı) ile yeni kurgu: her cümle kendi somut görseli (fişek, takvim, NO yıldızları, zincir, blueprint, çekiç, bahane baloncukları, merdiven): `videos/nobody-ayaz2/`. Önceki AYAZ kurgusu beğenilmedi.
- 2026-11-12: "Discipline Over Motivation" (AYAZ kırmızı, cümle başına somut görsel, 28.4 sn): `videos/discipline/`.
- 2026-11-12: "Your 20s Are Your Foundation" (AYAZ kırmızı, 29.8 sn): `videos/twenties/`.
- 2026-11-12: "Stop Comparing Your Life to Others" (AYAZ kırmızı, 30.2 sn, yeni görsel dil: kitaplar, sosyal medya akışı, film şeridi, ilerleme çubukları, şerit metre, dünkü-ben hayaleti, koşu kulvarı): `videos/compare/`.
- 2026-11-12: "The Power of Being Alone" (AYAZ, güçlü hook: ilk karede koşu + kovalayan sessizlik dalgası; 28.6 sn): `videos/alone/`.
- 2026-11-12: "One Year Can Change Everything" (AYAZ; hook: dönen 365 sayacı → 1 YEAR + kahraman inişi; 28.1 sn): `videos/oneyear/`.
- 2026-11-12: "Your Habits Create Your Future" (AYAZ; hook: GOALS çizgisine yetişemeyen sıçrayış; 29.2 sn): `videos/habits/`.
- 2026-11-12: `videos/early/` — "Why Successful People Wake Up Early" (59 sn, AYAZ kırmızı, 26 sahne, müzik yok; Tim Cook satırı logosuz anonim figürle).
- 2026-11-12: `videos/fear/` — "Overcoming Fear of Failure" (57 sn, AYAZ kırmızı, 25 sahne, hayalet = korku ana motifi; ses dosyasında metin 2 kez okunmuştu, ilk okuma kullanıldı).
- 2026-11-12: `videos/moment/` — "Stop Waiting for the Perfect Moment" (45 sn, AYAZ kırmızı, 21 sahne: su altı hook, sıra fişi, tren, yanan REALITY duvarı, kum dolu yumruk, megafonlar, atlama kulesi→kanat→bulut, kum saatine crash-zoom).
- 2026-11-13: `videos/drip/` — "The Silent Power of Consistency" (50.6 sn, AYAZ kırmızı, 21 sahne: gazete hook, ayak izi izi, gişe, damla→kaya, DAY duvarları; ses dosyasında metin 2 kez okunmuştu, ilk okuma kullanıldı).
- 2026-11-13: `videos/peace/` — "Protect Your Peace" (52.6 sn, AYAZ kırmızı, 23 sahne: kalkan-ok hook, enerji hırsızları, kumanda, kiralık zihin odaları, delik bardak, kablo kesme, TV kapanma, nilüfer→ağaç).
- 2026-11-13: `videos/cage/` — "Your Comfort Zone Is Your Biggest Enemy" (43.4 sn, AYAZ kırmızı, 17 sahne: düşen kafes hook, kafesteki kırmızı kuş, sarmaşık odayı patlatır, hamster çarkı ROUTINE → AYAZ çarkı parçalar, FEAR/SWEAT/UNCERTAINTY duvarları, kapı ardındaki dev AYAZ).
- 2026-11-13: `videos/kid/` — "Become Someone Your Younger Self Would Admire" (52 sn, AYAZ kırmızı, 23 sahne; 'küçük ben' = yarı ölçekli mini AYAZ: geri sarma hook, sönen meşale, kutuya sıkışma, uçurtma, göğüsteki çocuk röntgeni, söz ipi, I CAN'T→I WILL, birlikte koşu).
- 2026-11-13: `videos/results/` — "Let Your Results Speak" (45.4 sn, AYAZ kırmızı, 19 sahne: çatıda haykırış hook, patlayan övünme balonları, boş PROMISE kutusu, dişli makine motifi, PRESSURE presi, SUCCESS monoliti, zemin dalgası, eleştirmen sözleri geri yutulur, final: kollar kavuşmuş sessiz AYAZ).
- 2026-11-15: `brand/` — kanal logosu (800×800) ve banner'ı (2560×1440, güvenli alan 1546×423) AYAZ ile yapıldı; kanal adı bilinmediği için yazılmadı, istenirse eklenir.
- 2026-11-16: Shorts kapakları — "Nobody Is Coming to Save You" ve "Discipline Over Motivation" (`brand/cover-*.png`, 1080×1920).
- 2026-11-17: Shorts kapağı — "Your 20s Are Your Foundation" (`brand/cover-twenties-1080x1920.png`).
- 2026-11-17: Shorts kapağı — "Stop Comparing Your Life to Others" (`brand/cover-compare-1080x1920.png`). Not: ayaz.js pozlarında a1/a2 = yakın kolun omuz/dirseği, f1/f2 = uzak kolun omuz/dirseği (A1/A2 bilekleri).
- 2026-11-19: Shorts kapağı — "The Power of Being Alone" (`brand/cover-alone-1080x1920.png`).
- 2026-11-21: Shorts kapağı — "One Year Can Change Everything" (`brand/cover-oneyear-1080x1920.png`).
- 2026-11-23: Shorts kapağı — "Your Habits Create Your Future" (`brand/cover-habits-1080x1920.png`, büyüyen domino zinciri).
- 2026-11-24: Shorts kapağı — "Why Successful People Wake Up Early" (`brand/cover-early-1080x1920.png`, 3:45 saat + şafak).
- 2026-11-25: Shorts kapağı — 9. video "Overcoming Fear of Failure" (`brand/cover-fear-1080x1920.png`, hayalet + AYAZ).
- 2026-11-27: Shorts kapağı — 11. video "The Silent Power of Consistency" (`brand/cover-drip-1080x1920.png`, damla + kaya). 10. video (Perfect Moment) henüz yapılmadı.
- 2026-11-27: Shorts kapağı — "Your Comfort Zone Is Your Biggest Enemy" (`brand/cover-comfort-1080x1920.png`, kesikli konfor çemberini kıran AYAZ).
- 2026-11-28: Shorts kapağı — "Become Someone Your Younger Self Would Admire" (`brand/cover-kid-1080x1920.png`, küçük ve büyük AYAZ).
- 2026-11-29: YÜKSEK KALİTE seri başladı (kullanıcı ses+metinleri sırayla attı; videolar ses numarasıyla `N.video.mp4` adıyla yollanacak).
  (N.video.mp4 dosyaları ~150 MB, .gitignore ile repo dışı; kaynak/srt/script repoda.) Render: native 1440×2560 @60fps (main.js'te HQ yaması: setTransform ×4/3, tam-kare drawImage'lar W,H ile) + finalize.sh.
  Sıra → film klasörü (lemo-opuscar/films/): 1 vanish (Disappear 6 Months), 2 silence (Why Silence Makes You Dangerous),
  3 nice (Dark Side of Being Too Nice), 4 detach (How to Detach), 5 zone (Comfort Zone Will Kill Your Dreams),
  6 emotions (Master Your Emotions), 7 plans (Stop Telling People Your Plans), 8 lonely (Lonely Path to Success),
  9 three (3 Habits Destroying Your Potential), 10 behind (Why You Always Feel Behind), 11 growth (Obsessed With Your Own Growth),
  12 pain (Pain Is the Price of Greatness), 13 ninety (Unrecognizable in 90 Days), 14 perfect (Stop Waiting for the Perfect Moment), 15 notcaring (The Art of Not Caring), 16 excuses (Kill Your Excuses), 17 overthink (Why Smart People Overthink), 18 selfcontrol (Self-Respect Starts With Self-Control), 19 outwork (Outwork Your Self-Doubt), 20 truth20 (The Harsh Truth About Your 20s).
- 2026-11-29: `videos/vanish/1.video.mp4` — "Disappear for 6 Months and Rebuild Yourself" (37 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-29: `videos/silence/2.video.mp4` — "Why Silence Makes You Dangerous" (38 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-29: `videos/nice/3.video.mp4` — "The Dark Side of Being Too Nice" (35 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-29: `videos/detach/4.video.mp4` — "How to Detach From Everything" (34 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: Shorts kapağı — "Let Your Results Speak" (`brand/cover-results-1080x1920.png`, dişli makine + kollar kavuşmuş AYAZ).
- 2026-11-30: `videos/zone/5.video.mp4` — "Your Comfort Zone Will Kill Your Dreams" (36 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/emotions/6.video.mp4` — "Master Your Emotions or They Will Master You" (36 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/plans/7.video.mp4` — "Stop Telling People Your Plans" (33 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/lonely/8.video.mp4` — "The Lonely Path to Success" (33 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/three/9.video.mp4` — "3 Habits Destroying Your Potential" (38 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/behind/10.video.mp4` — "Why You Always Feel Behind in Life" (34 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/growth/11.video.mp4` — "Become Obsessed With Your Own Growth" (33 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/pain/12.video.mp4` — "Pain Is the Price of Greatness" (32 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/ninety/13.video.mp4` — "How to Become Unrecognizable in 90 Days" (35 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/perfect/14.video.mp4` — "Stop Waiting for the Perfect Moment" (32 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/notcaring/15.video.mp4` — "The Art of Not Caring" (31 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/excuses/16.video.mp4` — "Kill Your Excuses Before They Kill You" (33 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/overthink/17.video.mp4` — "Why Smart People Overthink Everything" (33 sn, 1440×2560 60fps, AYAZ kırmızı).

- 2026-11-30: HQ serisi 1–20 kapakları `brand/kapaklar/N.kapak.png` (1080×1920; kaynak `brand/covers2.js` → `thumbs2.html`, render `node brand/render2.cjs brand/kapaklar 1-20`). Her kapakta konuya özgü ayrı metafor.
- 2026-11-30: `videos/selfcontrol/18.video.mp4` — "Self-Respect Starts With Self-Control" (32 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/outwork/19.video.mp4` — "Outwork Your Self-Doubt" (30 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-11-30: `videos/truth20/20.video.mp4` — "The Harsh Truth About Your 20s" (33 sn, 1440×2560 60fps, AYAZ kırmızı).
- 2026-12-01: 1.video yüklenemedi → yükleme uyumlu sürüm `videos/vanish/1.video-yukle.mp4` (yuv420p tv-range, 18 Mbps, faststart, 88 MB; git dışı). Yükleme sorunu olursa bu ayarlarla yeniden kodla.
- 2026-12-02: Videolar 2–20 üç parçaya bölündü (cümle sonlarından, ~1/3 noktalar): `videos/<film>/N.video part1|part2|part3.mp4` (yuv420p, 24 Mbps; git dışı). Betik: kesim noktaları `voice/words.json`daki cümle sonlarından seçilir. İsimlendirme kullanıcı seçimi: "N.video partK".
