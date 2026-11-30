# 公開前の検証記録

## 2026-12-01 — 0.3.44 公開対象

最初のCIで、倍速ボタンの短いタップでもブラウザのtouchendをキャンセルしていたことを検出した。タップは標準クリックに任せ、長押し・ボタンの外に出た操作・中断後のクリックを区別した。修正後にChromiumとPC版WebKitでplayer-gesturesとspeed-controlが成功。隔離した実ROMのPokemonStart v0.62.0でも3倍→長押しで2倍→離して3倍と、ゲーム再開を再確認した。

同じCIで幅240pxの映像設定行の文字が押し縮められる問題も見つかった。320px以下ではフィルター名を設定名の下に配置した。修正後は両ブラウザのresponsive-skinsが成功し、240pxからデスクトップ幅まで表示を確認した。

0.3.43既読の隔離環境から起動し、Chromium・PC版WebKitで全9言語の更新通知、詳細リンクと履歴、再訪時の非表示を確認した。幅320、390、844pxの各条件で横はみ出し・ページエラーはなかった。新機能と読み込み失敗時の検証は下の12月1日・11月30日の記録に記載した。実機iPhoneの白画面の原因特定・解消確認は含まない。公開には同じコミットのCI成功が必要。

## 2026-12-01 — ライブラリ・一時倍速・ステートとPDFの閲覧（開発版）

ChromiumとPC版WebKitで列数の反映と保持、長い一覧の索引から見出しへの移動、一時倍速と入力キャンセル、ステート画像の拡大と編集対象の選択を検査した。クイックスタート中のカバー長押しでゲームを起動せず詳細に入れることをPC版WebKitで確認した。隔離したPokemonStart v0.62.0実ROMでは3倍→長押し中2倍→指を離して3倍の復帰・メニューからの再開を検証した。

ゲーム別PDFは両エンジンで異なる2ページの描画、ページ・倍率の保持、破損PDFへの差し替え失敗時の原本保持、ゲーム詳細・プレイ中のメニューへの復帰、ROM更新時の引き継ぎ、削除・キャンセルを確認した。利用者のROM・セーブ・説明書は配布物へ同梱しない。iPhone実機は未確認。

フォントを埋め込まない日本語PDFが白紙になる問題を再現し、固定版PDF.jsのAdobe文字マップを端末内で使うよう修正した。英字・埋め込み日本語・非埋め込み日本語の3ページで文字が描画されることを両エンジンで確認。隔離した配信元でオフライン準備後に全タブを閉じ、サーバー停止後に再起動して、初めて開く日本語ページも閲覧できた。PDFを登録していない通常起動では、説明書用の文字マップを取得しない。

## 2026-11-30 — フィルタープレビューと起動時の復旧（開発版）

共通設定・ゲーム別設定・プレイ中に同じフィルター選択画面を使用。Chromiumでは隔離したPokemonStart v0.62.0のコピーを起動し、一時停止画面とピクセルプレビューの画像一致、2倍プレビュー中に実画面が変わらないこと、選択を確定して再開できることを確認した。ROMとセーブは配布物に含めていない。video-filters（Chromium）とvideo-strength（PC版WebKit）が成功。PC版WebKitの縦画面で全8効果、横画面で末尾の選択、両エンジンの幅320px・9言語でプレビューと適用を確認した。

公開版0.3.43は隔離したChromium・PC版WebKitで初回・再読み込みとも起動。更新用キャッシュの書き込み失敗で検証済みのネット応答まで失うケースを修正し、update-downloadと両エンジンのupdate-safetyで確認した。アプリの起動モジュールを503にした場合も9言語で更新画面へ進めることを確認。報告者のiPhoneで白画面になった直接の原因は未確定。

## 2026-11-25 — 0.3.43 公開対象

直下の11月25日のUIレビューを含む。プロフィール画像はカバーと共通の位置・倍率編集を使い、既存の256×256 PNG形式を保持する。Chromium・PC版WebKitで位置と拡大、保存、既存アイコンの再編集、キャンセルと保存失敗時の原本保持、フォーカスと編集中の更新抑止を確認した。CIのWebKitで、画像選択から戻る間にブラウザがフォーカスを戻すと初期位置がずれる事象を確認した。修正後は復号を遅延させた状態で自動復帰、Tab移動、キャンセルを再現し、利用者が移動したフォーカスを維持することをChromium・PC版WebKitで確認した。カバーも同じ2エンジンで回帰検証した。

機能順序設定は必要になったときに、同梱のSortableJSとAutoScrollを読み込む。Chromium・PC版WebKitのマウス操作とChromiumのタッチ入力でグループ内移動を確認した。上下ボタン、フォーカス、表示されない項目の位置、グループをまたぐ移動の禁止、読み込み中に閉じた場合の後処理も確認した。

ROM ZIPとスキンZIP、PokemonStartのROM識別が使うCRC32を共通化した。既知のチェック値と分割計算、正常なスキンとROM、破損した格納・圧縮データの拒否、既存のセーブ変換を確認した。ROMごとの展開サイズ制限、ストリーム展開、セーブのデータ形式は維持している。実機iPhoneでの確認は行っていない。

## 2026-11-25 — 操作アイコンとライブラリのROM更新通知（開発版）

- Lucide 1.80.0の操作アイコン51種類を採用元のSVG要素・属性と照合した。初回のオフライン保存にアイコンモジュールとライセンスを含め、Chromium・PC版WebKitでオリジン切断後に全9言語で設定を開いた。ライセンス画面の出典リンクも両エンジンで確認した。
- 合成ROMを使い、対象ゲームの「更新あり」からその版の更新画面が開くことを確認した。クイックスタート、並べ替え、絞り込み、一括選択、通知の非表示と次の版での再通知、古い情報・オフライン時の表示、既存セーブの保持を検証した。幅320・390pxで全9言語の通知が収まり、操作領域を44px以上確保していることを両エンジンで確認した。iPhone実機では未検証。

## 2026-11-25 — 画面全体の操作・情報量の見直し（開発版）

全5つのHTML入口とアプリ内のシート・プレイヤーの各表示を棚卸しし、Chromium／PC版WebKitで合成ROM・セーブを使って確認した。比較画像は配布ツリー外に保存した。

- ライブラリ・インポート・ゲーム詳細では空データ、絞り込み、並べ替え、即時反映の設定と戻り先を確認。ROM引き継ぎ、セーブ変換、カバー編集のキャンセル、復元・セーブ保護を関連テストで確認した。バックアップファイルを選び直してキャンセルした場合は計画を保持し、不正なファイルに差し替えた場合は旧計画を破棄する。
- ゲームメニューのショートカット表示と各操作、入力・スキン・設定・トレーナー・診断・静的文書を確認。ゲーム中の一時停止、録画の破棄、画像書き出し、チート、DSとGBAの固有操作、端末内・部屋・USB通信の画面を確認した。GB/GBC端末内通信は合成ROMを実コアで動かし、セーブの確定画面を×・Esc・キャンセルで閉じた後の再開、2人分の確定と失敗時のロールバックを検証した。
- アプリ／ゲームの更新、履歴、オフライン準備の空状態、保存の保護状態を確認した。iOSのファイル共有はブラウザ上でAPIを模擬し、1つのボタンから1回だけ呼ばれることを確認。公開中継やUSB機器への接続、iPhone/iPad/Android実機でのシステムUIの操作は検証範囲外。
- 日本語390×844の前後比較に加え、320px・横向き・タブレット幅で主要操作を確認。ux-layoutは各エンジン60表示。全9言語の追加・変更文言について翻訳カタログとプレースホルダーを検証した。CIと公開はこの作業では実施していない。

## 2026-11-25 — ROM更新、保存状況とコントローラー操作（開発版）

基準は0.3.42のbce3055。ChromiumとPC WebKitの独立したブラウザーデータに合成ROMとセーブを用意し、次の操作を確認した。

- PokemonStartの旧版ROMだけを取り外し、単独で残した場合と他の版も登録した場合の両方で、詳細から通知を開いたゲームが更新元になる。自動通知の対象範囲、互換性検査、引き継ぎの書き込み処理は従来どおり。通知の主操作は更新画面を開き、次の「新しいROMを選ぶ」でファイル選択が開く。取り消した後も更新画面に留まる。
- 配布情報の取得失敗を模擬。待機中は再確認可能な時刻を表示し、期限が来ると同じ画面でボタンが有効になる。API制限時の代替取得とオフライン案内も確認した。
- プレイしたゲームを終了して未プレイの別ゲームの自動ステートを開くと未保存と表示する。再読み込み後も保存済みゲームの表示日時がゲーム内セーブ・復旧用記録それぞれの日時と一致する。ROM取り外し後は続行を無効にし、ステートの書き出しは利用できる。
- バックアップ復元画面をTab＋Enterで操作し、ファイル選択が開いてキャンセル後も復元画面が残ることを確認した。模擬ゲームパッドでは決定入力がファイル欄まで届くことを検査する。実機パッド操作時のOS選択画面は未確認。診断書き出し上で方向キーとパッドの移動を試し、Bで元の診断画面へ戻ることを確認した。
- 関連テストは start-updates-browser、state-ui、storage-catalog、ui-navigation、rom-update、backup-selection。ROM引き継ぎ時の旧セーブ保持と選択復元で対象外の記録が保たれることを含む。翻訳画面の範囲はLOCALIZATION_REVIEW.mdに記載。iPhone実機・物理ゲームパッドは未検証。

## 2026-11-25 — Daily upstream detection and selected core fixes (unpublished)

Pulled main: already at 2fad295e4a5218e8004cce392e2da29c07546967 (0.3.42).
The daily failure is a candidate policy rejection, not failure of the normal
release validation. Reviewed the exact desktop-only mGBA range and recorded it
without changing the installed core revision or weakening candidate checks.

- `upstream-watch` passes model and isolated real CLI fixtures: an exact reviewed
  range writes no candidate output; a new head writes its fixed SHA; changed
  baseline/branch or divergent history is not suppressed; a failed comparison
  remains a failed job. No candidate adoption or external request occurs in the
  fixtures. `core-update.py` passes its three policy/patch tests.
- ClownMDEmu's old WASM reproduces the SRAM-enable and bank-8 defects with
  authored 68000 programs. The patched WASM passes both, plus invalid FM access.
  An old-binary state imports and exports byte-identically; all 65,536 battery
  bytes survive import, state restoration and resumed frames. Rejected save and
  state sizes leave the battery unchanged. `clown-update` is added to normal CI.
- An authored FM fixture under Emscripten 4.0.15 undefined/bounds sanitizers
  reproduces index 6 access in the old source (exit 1) and passes the patched
  source (exit 0). The normal release build is not sanitizer-instrumented.
- The source archive retains all 1,065 member paths. Only bus-main-m68k.c and
  fm.c differ, including dated change notices. An independent build from a fresh
  extraction matches both distributed JS/WASM hashes; JS is unchanged from the
  prior distribution. Native structures, core IDs and Web bridge are unchanged.
- Chromium and desktop WebKit pass `browser`: six-system import, launch, input,
  state, rotation, exit and persistence, with no uploads or outside requests.
  Both also pass `multicore` alternate-core smoke/save regressions.
- PokemonStart's fixed 0.77.0 README and changelog were checked against the
  existing E-format gate and downgrade protection. Synthetic version-labelled
  fixtures are not actual 0.77.0 gameplay or real-save migration evidence.
  Source comparisons found no new Web relay protocol beyond 0.3.42.

- PDF.js 6.5.438 uses the official two browser bundles, verified by npm SHA-512,
  plus 344 fixed-commit source/build/license files checked by Git blob hashes.
  Chromium and desktop WebKit pass new `pdf-skin-regression` and existing
  `skins` tests. Normal PDF rendering, truncated CFF, malformed Type4 numeric
  input/deep nesting and unreadable PDFs settle without altering existing skins.
  No optional renderer, WASM, fonts or external requests are introduced.
- Replacing only the PDF bundles with old HEAD 6.4.299 in an isolated Chromium
  route reproduces the real `importSkin` timeout for the authored Type4 input
  `{ . . . }`; the current bundles complete the same case. This is separate
  from the bounded CFF method regression and not a physical-iPhone test.
- Nine-language catalogue checks pass (1,433 messages each). No operational
  wording or release-note translation changes; existing proofread text is kept.
  PDF.js and mGBA source-link pins are corrected in the credits.

No user ROM/save, provided HTML or private test output is staged for distribution.
Physical iPhone, real PokemonStart 0.77.0 ROM/latest migration HTML and real trades
remain unverified. The supplied inputs still date from 0.71.1. The user's current
request is maintenance and CI repair; this record does not claim publication or
same-commit CI success before push. App version and release notifications stay
unchanged for this unpublished maintenance batch.

## 2026-11-17 — 0.3.42 release candidate / PokemonStart 0.71.1 and Celio protocol

Pulled main to 6cf8f6a9f8207325b92e2e57ede6ef396fd602d1 (0.3.41).
The maintainer requested commit, push and publication after verification. The
checks below are local evidence; publication requires all mandatory CI jobs on
the same main commit. The previous release's CI does not validate these changes.

- Statically decoded the supplied 0.71.1 migration HTML without running its
  loader/UI. Retained source hashes and the existing permission/credit record.
  Added the E format boundary at 0.67.0, 41 supplied keys, box/egg/relive bit
  relocation and the narrow native auxiliary-footer rules. Ordinary checksums,
  all keyed MACs, maps, counters and destination ownership remain checked.
  Upstream's invalid-species deletion is deliberately rejected instead.
- Authored `start-save-e` tests cover all earlier formats, 100 boxes in both
  adventures, EXP high bits, record tails, both egg/relive generations, selected
  adventure and RTC/raw-byte preservation, native E no-op, corrupt auxiliaries,
  unknown keys, invalid species and downgrade refusal. Existing X/Z,
  compatibility and component-contract regressions pass. A private source-tool
  oracle matched all 6,000 box records plus main/page-zero data for each of
  old/L/W/X/Y/Z to E, and normal W/Z/E egg/relive cases. Originals were unchanged.
- Chromium and desktop WebKit pass `start-save-e-browser`: real update UI,
  Worker and IndexedDB for 0.49.0 / 0.59.5 / 0.62.0 to 0.71.1; original and
  recovery backup hashes retained, no unchecked-copy bypass, final data
  reinspected. An initial failure was an arbitrary out-of-range species in the
  old egg test fixture; the new E case now uses valid synthetic species. The
  product's refusal was retained and separately tested.
- Native ROM profile recognition follows the actual three-predicate menu gate,
  old-layout flag and Z map loader, yielding minimum 0.67.0 and format E for the
  attached 128MiB 0.71.1 ROM. Synthetic control-flow mutations and actual ROM-copy
  mutations fail closed. No filename or release-number whitelist is used.
- The supplied ROM boots through the installed core's real compatibility/clock
  setup. Intro/title/adventure-selection images were visually inspected; native
  battery export/reload and state restore/run pass, without changing the ROM.
  WASM capacity is 187.125MiB, not total browser/device memory. The fresh game's
  battery is still 128KiB before its first report: this does not establish an
  actual 16MiB progress-save migration or full gameplay compatibility.
- Chromium and desktop WebKit pass `room-link` against three pinned local real
  server generations, including current 51-byte party packets, join-event/ACK
  order, two seats, ACK retries, background lobby, normal completion and
  interrupted CPU/save rollback. `direct-link` and `save-safety` also pass in
  both browsers. No public relay was used. The current adapter remains two-player.
  As in both older servers, `sessionClose` is ambiguous after a local completed
  handshake: it is not proof of both remote FF07 reports. Before-local-close
  departure rolls back; after-local-close departure retains the existing rule.
- Core monitoring now reads the same branch as the build configuration (`rom128`)
  and rejects missing/mismatching configuration. Promotion requires the explicit
  `mgba-rom128` result. `upstream-watch` and `core-auto` pass; no workflow was
  dispatched during these checks. The existing scheduled candidate to CI to
  main to publication path remains intact; publication is now explicitly authorized.
- Save-layout and allocation regressions pass. Read-only 16MiB modern-save
  inspection retains the existing two 3MiB working buffers and no whole-input
  copy; this allocation count is not a measurement of device peak memory.
- The 0.3.42 release has two concise notes translated into all eight languages,
  then independently proofread by agents. Chromium and desktop WebKit pass
  nine-language completion-notice/history checks at 320/390/844px, exact text,
  details links, acknowledgment/revisit suppression and no horizontal overflow.
  Japanese and German screenshots were inspected. Both browsers display the
  source credits and archive link in all nine languages at 320px. Existing
  operational wording is unchanged (1,433 catalogue messages per language).

Unverified: physical iPhone, existing user progress saves (none supplied), actual
PokemonStart trades/battles, four-player communication and official desktop-client
interoperability. ROMs, saves, original HTML, decoded source, private oracle and
game screenshots remain outside tracked/distributed files. Version 0.3.42 and its
release notes are now prepared under the maintainer's explicit publication request.
Same-commit CI and deployed-artifact checks are required after this local record.

## 2026-10-29 — 0.3.41 release candidate / PokemonStart 0.62.0

Baseline 4b6ce9f. The maintainer requests incorporation, commit/push, publication
and a short report. All required CI must pass on the exact commit before publishing;
this pre-commit record does not claim CI or deployment has already succeeded.

- The supplied 0.62.0 converter was statically decoded; its UI/wrapper was not
  executed. Adopt Y (0.59.6), Z (0.61.0, 100 boxes), nine additional sector keys,
  29-page maps and 500-byte extra-box metadata. Retain strict page/checksum/MAC,
  counter ambiguity, occupied-extent and unknown-format rejection. Recognized
  active party/daycare high-bit pool tables are validated, including legitimate
  empty entries, and retained raw with owner fields. No downgrade or rounding.
- Authored regressions pass: Y/Z boundaries and future unchanged-format revisions;
  all 6,000 record positions across two adventures; populated boxes 51–100 with
  names/wallpapers; old high-bit data, empty-species nonzero records, both pool
  sectors, stale egg repair, RTC, slot selection, no-op bytes, all 16 keys and
  malformed/conflicting maps. Existing X, physical layout, legacy host routing,
  source/permission contract and native ROM-profile regressions pass. Contract
  expectations were updated without weakening permission or integrity gates.
- Private source-oracle comparison: supplied converter versus Palmo old/L/W/X/Y
  to Z matches all 6,000 records, main data and metadata. The actual 0.57.0 save
  also agrees logically; unrelated raw sectors intentionally retain their original
  keys instead of re-signing the whole file. Original hashes remain unchanged.
- Chromium and PC WebKit pass real UI → Worker → storage for 0.49.0, 0.57.0 and
  0.59.5 → 0.62.0, and authored future 0.52.0 → 0.63.1. Source/backup retention,
  no unchecked-copy bypass, target reinspection and transfer ownership pass.
  Previous Y targets 0.59.6/0.60.1 pass on both browser engines too.
- Actual supplied 128MiB PokemonStart 0.62.0 is structurally identified as Z.
  Palmo converts an original-protected 0.57.0 save, boots it in Chromium, resumes
  in Tokiwa City and saves in-game (counter 26 → 27, native stamp 0x3e00). A fresh
  PC WebKit core reloads that native save and resumes on the field. No browser
  errors, no external requests, original files unchanged. This actual save has
  no boxed Pokemon; populated 100-box data is covered by authored/source-oracle
  tests, not claimed as a manual game inspection of every box.
- Memory regression includes Y/Z 16MiB inputs: synchronous inspect/detect/update
  allocate 6MiB of large slot buffers and do not clone the whole input; shared
  buffers and asynchronous mutation still receive defensive snapshots. This is
  cumulative large-allocation accounting, not a heap peak benchmark. On the
  actual 6MiB save, the existing core uses 187.125MiB WASM memory. No per-frame
  code or core binary changes. Worker conversion stays off the main UI thread.
- Official rom128-4 uses the already-bundled engine commit
  b3975350076fbd3d86e7dc6796cdadb0ccdb9a89 (rom128-2); newer release packaging
  affects Windows DLLs/recording/configuration, not the Web core. No rebuild of
  unchanged core binaries or source archive is required.
- All 16 new translations are responsible-agent proofread, then checked in both
  browser engines; see LOCALIZATION_REVIEW.md. Source/provenance, release inventory
  and matching-source ZIP are regenerated and validated for this candidate.

Private ROM/save/original HTML/oracle copies remain ignored and excluded from
CI and distribution. Physical iPhone, every map, and 0.62.0 trades are not tested.
Local tests target the changed paths; the full suite is delegated to exact-commit
CI, rather than redundantly repeated locally.

## 2026-10-24 — final 0.3.40 candidate, PokemonStart 0.59.6

805bf36 was pushed but never deployed. The maintainer supplied the 0.59.6 egg-box
fix before publication; its superseded CI run 40085964342 was cancelled. The final
release still uses 0.3.40 and requires all CI on the follow-up commit.

- Static 0.59.5→0.59.6 source comparison identifies native W egg checksum padding
  (2026→2028 bytes), acceptance of the earlier tool's unaligned checksum, repair
  when X shelves still contain W eggs, active-egg inspection and the seventh key.
  The adaptation rejects unreadable active eggs instead of publishing a warning
  and an unusable result. Same-format repair changes only egg sectors; native
  keys, counters, EV/IV bits, other slots, unrelated bytes and RTC remain raw.
- Independent regression covers native/legacy checksums, 120 egg records across
  four blocks, 3,000 boxed records, all seven keys, same-version stale-egg detection,
  selected-slot repair, idempotence and unknown/missing/corrupt active eggs. Old/L/W,
  16MiB physical-layout and component/provenance regressions also pass. Four
  supplied-source oracle cases (W/X × aligned/legacy sums) match every decoded
  byte; fresh forward outputs match raw bytes too. The independent BigInt seventh
  key codec matches the supplied encoder. Already-X output deliberately retains
  native key bytes outside repaired eggs instead of re-signing the whole save.
- Chromium and PC WebKit UI→Worker→storage pass 0.49.0→0.59.6, native-checksum
  eggs from 0.57.0→0.59.6, stale eggs from 0.59.5→0.59.6, and the future verified-X
  boundary case. Originals/backups survive; unchecked copy is rejected and
  repaired output is reinspected as compatible.
- Supplied 128MiB ROM SHA-256
  ebdfb7893031b4893368653cf6eb32dc7c9a7bae2fcd93cc6a20e4f29ed62879
  identifies structurally as 0.59.6/minimum 0.36.2/X. A real 0.57.0 save converts
  byte-for-byte with the supplied tool. Chromium boots it, continues to the field
  and saves in game; exported native data validates as 0.59.6, counter 26→27.
  A fresh PC WebKit module reloads it to the field. No page errors; WASM capacity
  187.125MiB. Source ROM hash and original saves remain unchanged in ignored work/.
- Read-only 16MiB inspection still makes zero full-input copies and 6MiB cumulative
  large working-buffer allocations; shared-snapshot and async ownership checks
  pass. The change adds bounded egg-block checks, no whole-save copy or runtime
  gameplay/codec change. Nine-language final notice/history checks and translated
  text review pass as recorded in LOCALIZATION_REVIEW.md.

Physical iPhone, every map, actual egg-box gameplay and 0.59.6 trades were not
verified. Synthetic/oracle record preservation is not a claim of viewing every
real box. Earlier 0.59.5 records remain historical. Full exact-commit CI and live
publication verification are required next; neither is preclaimed in this record.

## 2026-10-24 — 0.3.40 release candidate

The maintainer now authorizes commit, push and publication after exact-commit CI.
This supersedes the development-only publication status below. The version and
two-item release notice are 0.3.40. All 16 new translations were drafted and then
proofread by the responsible agent; see LOCALIZATION_REVIEW.md for the semantic
correction. Nine-language Chromium/PC WebKit notice/history display, three widths,
version transition, details link and seen-state suppression all pass without page
errors or external requests. Build-offline and localization validation pass.

The converter and real-ROM evidence below remains applicable: this release step
changes version/notice/documentation only, so already-passed runtime tests were
not repeated locally. The complete suite, including the new X browser regression
on both engines, must pass on the exact pushed commit before deployment. Release
packaging, provenance/source inventory and matching-source checks are regenerated
and checked for this candidate. CI and live-deployment results remain external
workflow evidence; this pre-commit record does not claim they have already passed.
Physical iPhone, every map and 0.59.5 trades remain outside the tested scope.

## 2026-10-24 — PokemonStart 0.59.5 converter (development)

Baseline 1941dd6 / released 0.3.39. The supplied HTML was decoded statically;
only the reviewed SaveKeys/SaveCrypt/LFormat declarations ran in an isolated
source oracle, without UI, filesystem, network or code generation. Input ROM
SHA-256 d98e7af4a75d420f1fee038b62a9e7355ca77fc23c21ab1a881e5933354330ae.
Original ROM/save files are unchanged; all real inputs and outputs stay in ignored work/.

- Format X/SHL4 starts at 0.59.2, independently of the 0.59.5 tool revision.
  Structural ROM writer/menu/loader recognition finds 0.59.5, minimum 0.36.2 and X.
  Relocated/future-version synthetic profiles pass; changed branches, magics,
  cache extents and version predicates fail closed. No filename bypass was added.
- Supplied-source oracle: 18 old/L/W→X combinations (sparse/dense, zero/ordinary/
  max counters, both slots) match all bytes. Six supplied keyed-format cases pass
  inspection/raw no-op, and both pre-X keys convert to the same source output.
  A further keyed fixture with 120 egg records matches all output bytes, and its
  independent BigInt test codec matches the source encoder. Unknown keys, bad
  checksum/MAC, invalid eggs and occupied destination ranges reject unchanged input.
- Independent X regression checks all 3,000 box positions and 120 egg records,
  metadata/header bytes, new EV/IV bit preservation, selected-slot ownership, RTC,
  downgrade refusal and 0.59.2/future verified-X boundaries. Existing format,
  host/old-version chain and physical-layout suites pass. The earlier 0.60 W
  expectation now correctly requires X evidence after the 0.59.2 boundary.
- Real 0.57.0 save→X output matches the supplied converter byte-for-byte. Its sole
  adventure needs no relocation, so it stays 6MiB plus RTC; the standalone optional
  layout-stamping action would grow it, which is not required for this input.
  Desktop Chromium boots the supplied 128MiB 0.59.5 ROM, continues to the field
  and writes a new in-game report. The exported native save identifies as X/0.59.5
  with counter advanced 26→27; the official verifier accepts its integrity tags.
  A fresh PC WebKit module imports that native save and continues to the field.
  No page errors; WASM capacity remains 187.125MiB. The real save has party members
  and no boxed Pokémon: complete box preservation is established by the synthetic
  fixtures/oracle, not by a claim of viewing every real box in the game.
- UI→Worker→ROM-update storage passes in isolated Chromium and PC WebKit for
  0.49.0→0.59.5, 0.57.0→0.59.5 and 0.52.0→a synthetic structurally verified 0.60.1.
  Both adventures, original/backup hashes, no unchecked copy, current-save
  reinspection and transferable buffer ownership are checked. The new suite is
  registered for Chromium and WebKit CI. Full CI has not been run for this task.
- Memory regression includes X: ordinary synchronous inspection has zero full-input
  copies and 6MiB cumulative large working-buffer allocations for a 16MiB save.
  Offset inputs, shared snapshots and asynchronous caller-mutation protection pass.
  Transform keys use constant-size rolling state. These are allocation/native-frame
  measurements, not physical-iPhone FPS or whole-browser peak RAM.
- The existing seven conversion/error/preservation messages were rechecked in all
  eight translations, with no wording changes. All nine languages at 320px pass
  conversion-dialog/button/credits display in both desktop engines; the display
  fixture's Worker is separate from the real end-to-end storage tests above.

Not verified: physical iPhone, all maps, actual egg-box gameplay or cross-emulator
trades for 0.59.5. No commit, push, new public release or new release notice has been
made in this task. Publication still requires the exact release commit's full CI.

## 2026-10-21 0.3.37 コア更新の通知

- 基準コミット `d96e4b1` からアプリの版番号を0.3.37へ上げ、既に公開済みのrom64-netlink-8コア更新を変更通知へ追加。コア本体・保存形式・通信処理は今回変更していない。
- 日本語1項目と全8訳を校正し、build-offline／check-i18n成功（9言語、1,430 UI項目と変更通知）。翻訳の範囲・生成方法はLOCALIZATION_REVIEW.mdに記録。
- Chromium（Edge）／PC WebKitの隔離コンテキストで、0.3.36の既読記録を持つ利用者に実際の0.3.37通知が表示されることを確認。9言語×3サイズ×通知・履歴の54表示条件／エンジンで本文・版・リンク・折り返しを確認。「詳しく見る」の移動、既読記録、再訪時に繰り返さないことも成功。ページエラー・外部要求なし。
- 日本語／ドイツ語の幅320pxの通知を目視確認。iPhone実機は未確認。今回の通知はPC版との通信不具合の修正を意味しない。
- コミットに対応した全CI成功後に手動で公開する。実行結果・公開対象は同じコミットのGitHub Actionsで確認する。

## 2026-10-21 mGBA自動更新とnetlink-8候補

- netlink-8の固定コミット `b6633141108285fc825106ffc28f7fae7c323305` を取得し、現行版との差分を確認。配布対象の実質変更は `README.md` と `src/gba/memory.c`。QtのACK・ログ変更はWebコアのビルド対象外です。通常無効の32MiB SuperCard試験機能は明示的に有効化していません。
- 現行配布物の元コミットとの差分から5ファイルの独自修正を保持。Emscripten 4.0.15でビルドし、配布ソースだけからの独立再ビルドでJS/WASM一致を確認。
- 合成プログラムによる旧ステート、旧セーブ、拡張フラッシュ、6MiBセーブ、拡張RAMの保存検査が成功。core、mgba-memory、mgba-allocation、mgba-logging、mgba-save-completion、mgba-peripherals、gb-link-coreも成功。
- 自動採用の単体検査は、権利・依存物・ビルド入力の変更、パッチ競合、候補の差し替え、基準コミットのずれ、許可外ファイル、検査欠落を拒否することを確認。
- 更新候補は権限を持たないビルドジョブで作成し、別ジョブで専用ブランチへ登録。通常のChromium／WebKit全CIに合格するまでmainと公開版は変えません。CI結果は対象コミットのActions実行で確認します。
- UI・翻訳・ROM容量・保存形式・互換性IDは変更なし。iPhone実機と商用ゲームすべての動作保証ではありません。PC版mGBAの内蔵通信を修正する変更ではありません。

確認日：2026-10-13。対象：PalmoEMU 0.3.24のWeb配布物と、このリポジトリの公開候補。
以下の過去の全件検査と、末尾の各バージョンで再実行した検査は区別して記載しています。
配布ファイルの正確な内容は RELEASE_CONTENT.json、レビュー対象のハッシュと根拠は
RELEASE_REVIEW.json で特定します。

## 実行環境と結果

Windows、Node.js 22.16.0、Python 3.12.8、Playwright 1.62.1を使用しました。
ブラウザはPC版EdgeとPlaywrightのPC版WebKitです。CIと回帰テストは専用ブラウザコンテキストと自作の
合成カートリッジ・PCM・画像を使用します。0.3.12の個別確認では、利用者が指定したROMを隔離したローカル環境で読み込みました。
そのROM・検証用セーブ・画像はリポジトリとCIに含めていません。利用者のブラウザのタブや実際のセーブは変更していません。

| 検査 | 結果・確認範囲 |
| --- | --- |
| Edge全件 | `node web/scripts/test-all.cjs --serve`。対象一覧は同コマンドの `--list` で確認。公開前に全件成功を必須とする |
| WebKit対応分 | `node web/scripts/test-all.cjs --serve --webkit`。対象一覧は同コマンドの `--list` で確認。公開前に全件成功を必須とする |
| 追加コア | 全7機種の描画・音声出力・ステート・入力、NDSのタッチとセーブ入出力、コア切替時のデータ分離を確認 |
| JavaScript構文 | アプリ・ビルドスクリプト・検査コードで `node --check` 成功 |
| 上流ソース・通知・コア | SOURCES.jsonの固定ハッシュと実ファイルが一致。30個のSwift参照ファイルとManicEMUのライセンス原本を照合 |
| ROM・市販BIOS・認証情報候補 | 公開候補と到達可能なGit履歴を、入れ子アーカイブも含め検査。未使用の32Xファームウェアを除去 |
| 配布整合性 | 配布用コピーでcheck-release：内容一覧、ソースZIP、オフラインマニフェスト、対応ソース・再ビルド証拠、レビュー根拠・ワークフロー、ローカルのクレジットリンクを検査 |

テスト結果と個別ログはローカルの `web/test-results/suite-*` に出力します。これらはGitと配布物から除外します。
全件検査後に補強したオフライン用ダウンロードの待機と更新時の全ファイル保存は、Edge・WebKitの更新検査を再実行して確認しました。
CIは固定版のテスト依存物を用意して同じ検査を再実行します。`--serve` で検査と同じステップ内にサーバーを保持し、準備完了を待ってから開始します。対応ソースZIPもGit管理に含め、取得直後の配布検査で存在と内容を確認します。CIの成功を配布記録の自動承認には使いません。

公開ワークフローは `.github/workflows/web-pages.yml` に配置し、`main` での手動実行に限定します。
同じコミットの push CI が成功していることをAPIで確認してから、配布検査・Pagesへのアップロードを行います。
Node.js 24・Python 3.13を指定し、検査済みの `work/release/web` だけを配布します。
コア更新候補の検査と採用は別ワークフローです。2026-10-21以降、mGBAのみ権利・パッチ・ビルド・互換性検査と候補の全CIを通過した場合に自動採用・公開します。通常のアプリ変更は手動公開を維持します。

## 今回修正・確認した点

- 設定の固定バージョンを廃止し、package.jsonから生成したHTMLのバージョン・ビルド番号を表示。ネット上の最新版ではなく、読み込んでいる配布物の情報を使う。今回は0.3.1。重複していた「このWeb版について」は削除し、出典・ライセンスは既存のクレジット画面へ集約。
- ホーム画面追加用のPNGを内容ハッシュ付きURLへ切り替え、マニフェストもPNGに統一。全HTMLページの指定、画像サイズ、元画像との一致を配布検査で確認。古いURLも保持。iOSのホーム画面上の反映は実機確認が必要。
- ゲーム未追加の画面を、同じオリジナルのアプリアイコンに統一。
- インポート画面を本家の上部画像・ファイルカード・2列の補助カード・ドロップ案内に合わせて移植。端末内のROM追加、スキン設定、ゲームを選んでセーブを読み込む既存の処理へ接続。マスコットやAppleの画像は使用せず、独自のアプリアイコンとベクターを使用。Edge・WebKitそれぞれ5画面サイズで表示とファイル選択を確認。

- 手動更新画面は、更新データがあるときだけ「更新」を有効にする。最新版での無効表示、更新適用後の無効表示、更新がない場合の誤操作防止をEdge・WebKitの更新検査で確認。既存の他タブ保護、セーブ保持、オフライン復旧の検査も成功。

- iPhoneのファイル選択で独自拡張子が選択不可になる問題に対応し、ROM・スキン・セーブの
  OS側フィルターを除去。選択後の端末内検査で未対応ファイルを拒否する。
  Edge・WebKitでROM追加とセーブ形式の保護、Edgeでスキン取り込み・誤った拡張子の拒否を再確認。
  自動テストはiOS標準のファイル選択画面を操作できないため、実機での選択可否は別途確認が必要。
- WindowsとLinuxでファイル一覧の順序が異なり、同じ配布内容でも照合が失敗する問題を修正。
  相対パスの固定順で記録し、Linuxの配布検査を公開前のCIにも追加。
- スキン設定、ステート操作、保存容量設定をアプリ本体から分割。元の移植通知と機能を保持。
- WebKitで非表示のゲーム画面に古い計算済み高さが残り、スキンプレビューがリサイズに追従しない不具合を修正。
  プレビューは現在のビューポートを使用。1,386通りの配置計算と22種類の実表示サイズで確認。
- ROM選択からゲーム詳細を開く導線、セーブ／ステートの保存と復旧、容量不足、更新中のデータ保持、
  全機種のスキン、NDSの2画面とタッチ入力、グリッドと配置補助、重ね表示と透明度を検査。
- オフライン保存の初期確認中にダウンロード操作が無反応になる競合を修正。実際のService Workerへの状態確認を一時保留する回帰検査で、準備が整うまでボタンが無効であることと、その後のオフライン起動を確認。
- 音程維持・速度変更・音声停止・映像フィルター・バックグラウンド停止を検査。
- タブ終了の回帰検査はロック一覧のスナップショットではなく、実際の取得・解放を待機。アプリの終了もWeb Locksの解放完了を待ち、同じゲームを連続して開閉できることを確認。
- ROM共有とROMダウンロード処理を除去。古いメニュー設定からの復活も防止。
  セーブの書き出し内容と、取り込んだROMが変更されていないことを確認。
- 外部カバーの検索・自動取得を削除。ローカル画像の取り込み、再表示、不正な画像の拒否、ROM・セーブ保持を検査。
  過去の設定から外部取得が復活しないことも確認。
- 全対応機種で複数コアを選択可能にし、保存先を分離。既存データの保持、同一ゲームのタブ間ロック、
  選択コアだけのステート表示、全コア分のデータ削除、別コア用セーブの拒否を検査。
- rom64の6MiBセーブ対応版に更新。16MiB追加RAMと6MiBフラッシュを含む状態を保存できるよう、ブリッジのステート上限を32MiBに変更。旧コアのステート・セーブ移行、96番目のフラッシュバンク、追加RAMの最終ページを自作プログラムで確認。
- 通信テストは固定版Celioサーバーをループバックで起動し、公開実装との相互接続、切断時の復旧、
  正常終了時の保存を検査。今回の全件実行は公開中継サーバーを使用しない。

## スキン対応と最終見直し

- Delta／Manicスキンの複数画面、切り抜き、表示効果、可動スティック、ショートカット、
  NDSのタッチ入力を追加。自作素材による合成結果、入力解除、保存・読込の確認画面、
  速度操作、外部通信が発生しないことをEdge・WebKitで検査。
- Solo Plastic GBAのBlack（Glow／No Glow）、Manic公式6機種、Delta公式Standard DSの
  9ファイル・52配置をローカルで描画し、表示を確認。画像・アーカイブは配布物に含めない。
  表示効果の近似や未対応操作などの範囲は SKIN_COMPATIBILITY.md に記載。
- 設定内の「その他」から設定へ戻る導線と、再読込時の表示を確認。
  「コントローラースキン」は「スキン」に統一。
- ステート一覧の高さを固定し、一覧内でスクロールするよう修正。4種類の画面サイズで、
  手動／自動の切替、編集、説明の展開によって枠やタブが動かないことを確認。
  異常終了後の復旧案内も、タブを切り替えた後に保持する。
- 最終検査で、設定へのリンクに付くURLフラグメントがオフラインのキャッシュ照合を妨げる問題を修正。
  オフラインで設定画面を再読込し、ライブラリへ戻って64MiBの自作ROMを起動できることを再確認。
- READMEと更新案内を整理。初回利用には更新操作が不要。プレイ中の強制再読込は行わず、
  以下の全タブ確認による自動更新と、既存の手動更新を提供する。

## 公開URLでの更新確認と修正

専用ブラウザで旧公開版に自作ROM・手動ステート・検査用セーブを保存し、更新操作を確認しました。
データは保持されましたが、更新直後も一部のUIが旧版のままになる問題を検出しました。
新しいService WorkerのCache Storageへ、ブラウザの有効なHTTPキャッシュから古いファイルを
コピーしていたことが原因です。

新しいアプリ本体の保存時と、未キャッシュのコア等の取得時にHTTPキャッシュを再検証するよう修正しました。
端末内のROM・セーブの保存先は変更していません。
回帰検査では1時間有効なHTTPキャッシュを用意し、修正前の失敗を確認したうえで、
修正後にアプリ本体と後から読むコアファイルの両方が新版へ切り替わることを確認しました。
更新時の他タブ保護とセーブ保持も検査し、WebKitの全件実行にもこの更新テストを追加しました。

自動更新は全タブに照会し、ライブラリか設定の一覧で処理を終えていることを確認してから実行します。
保存・取り込み・ファイル変換・ダイアログ・ファイル選択中は待機します。確認後は操作を一時停止し、
全タブの合意と排他的なバージョンロックを取得してから切り替えます。応答のないタブや旧版の画面は
自動更新の対象にせず、手動更新を残します。途中で処理が始まった場合は中止して操作を再開します。
新しく開くタブも、ロック取得後にHTMLとService Workerのビルド識別子を照合してから操作を有効にします。
更新直後に古いHTMLが届いた場合は、操作開始前に再読込します。

回帰検査は複数タブで、プレイ継続、設定編集中、非同期処理、ファイル選択、未対応ページ、
確認中に始まる処理、古いHTMLを受け取る新規タブを検査します。自動更新後のROM・セーブと
選択中のタブの保持、手動更新の他タブ保護も確認します。
切り替え中の表示はUIと同系色の回転アイコンと「更新中…」。動きを減らす設定では静止し、
更新完了または中止後に表示と操作制限を解除することも検査します。
スマホで表示が下に寄る問題を再現し、更新用ダイアログを中央固定に修正。Edge・WebKitの縦横・タブレット・PCと明暗の20組み合わせで、中央位置と文字・アイコンのはみ出しがないことを確認。自動切り替えは約1.2秒以上表示し、完了後に一度だけ通知します。通常の起動時は、300ms以内に準備が終われば表示を出しません。
オフラインでの再起動、接続復帰時の更新確認、コアの取得失敗、再接続後の再試行も検査します。
取得失敗後も以前のコアでオフライン起動でき、更新後も保存済みのコアとセーブを使えることを確認します。
更新版はコアを含むアプリ全体を保存し、旧版で後から完了したダウンロードを失わないようにします。
ダウンロード中に画面を閉じても処理完了まで更新を待つことと、更新後の全ファイル保存を検査します。
Edgeはブラウザのオフライン設定と実際のonlineイベントを使用します。検査用WebKitには
[オフライン指定時のService Worker遷移の不具合](https://github.com/microsoft/playwright/issues/42775)があるため、
配信サーバーの接続を切ってキャッシュからの再起動を検査し、復帰イベントは明示的に発生させます。
このWebKit検査をiPhoneの機内モードでの実機確認とは扱いません。

## 対応ソースと権利表示

mGBA・FC・SFC・MDの対応ソース／再ビルド記録の固定ハッシュを照合しました。
NDSについては、保存済みの独立再ビルド出力と配布中のJS／WASMを今回も比較し、SHA-256一致を確認しました。
これらは `sources/build-evidence.json` と `sources/nds-build-evidence.json` に記録されています。
全コアを今回新たに再ビルドしたという記録ではありません。
追加したVBA-Next・melonDS・jgenesisは対応ソースから独立して再ビルドしました。
C/C++コアは別ディレクトリで一致。RustはCargoのクレート識別子がパスに依存するため、
最初のビルドを退避し、同じパスへ配布アーカイブを再展開してオブジェクトを使い回さずに一致を確認しました。
詳細は `sources/alternate-build-evidence.json` と `sources/alternate-web/BUILD.md` に記録しています。

原本の著作権・ライセンス本文、採用リビジョン、変更通知、編集可能なWebコードとコアの対応ソース・
ビルド手順を保持します。クレジットだけで対応ソースの義務を満たすとは扱いません。
ライセンスと画像の扱いの整理は LICENSE_AUDIT.md、データの流れは PRIVACY_AUDIT.md を参照してください。

## 確認の限界

iPhone実機の速度・発熱・消費電力・OS標準メニュー、市販ゲーム全般の互換性、実ゲームでの
通信交換・対戦完了、外部中継サーバーの可用性は未検証です。NDSと通信機能は実験的な位置づけです。
PC版WebKitはiPhone実機の検証を代替しません。

ファイル名・署名・認証情報形式による検査は、未知のファイルやすべての秘密情報を検出する保証ではありません。
この記録は配布コードと採用素材・依存物の技術的な確認であり、個別ROM・カバー画像の利用許諾や
すべての国での適法性を認定するものではありません。将来の変更や素材追加は再レビューの対象です。

## 公開後のUI・通知整理

- インポートを本家のファイルカードへ寄せ、設定のAboutの位置を修正。共通の行生成を集約。
- EdgeとWebKitでゲーム詳細／メニューの操作、選択ボタンからのファイル取り込み、
  対応6機種の起動・保存・回転・終了、未対応ファイルの拒否、通信先を検査し通過。
- スマホ縦横・タブレット・PCの4サイズと明暗2テーマで、変更したインポート・設定画面を確認。
  横へのはみ出しはなし。アニメーション完了後の画面を確認。
- 参照Swift30ファイルと原本の一致、MPL追加許諾、FreeBIOSの説明、古い単一コアの記載を再確認。
  最終配布には既存の全Edge／対応WebKit／Linux検査に通ったコミットだけを使用。
- アプリアイコンを独自SVGから生成し、180・192・512pxのPNGの寸法と不透明な背景を確認。
  4つのHTMLページのSVG／iOSアイコン参照と、PWAマニフェストのPNG参照を確認。
- iOSのネイティブなファイル選択画面は自動検査の対象外。実機での確認状況と区別する。
  iOS Safariでは、更新後にGBAファイルを選択して追加できたとの実機確認報告を受領。
  これはファイル追加の確認であり、実機全体の性能・互換性検証ではない。

## スキン一覧の移植（2026-10-09）

SkinSettingsView・SkinCollectionViewCell・AddSkinCollectionViewCell・SkinPreviewViewControllerを参照し、追加済みスキンの一覧、使用中の印、独立したプレビュー、追加カードを移植。標準色へ切り替えても追加済みレコードを保持し、最後に開いた機種を再起動後も保持します。削除は編集画面から確認後だけ実行します。

EdgeとPC版WebKitで、PDF入り合成スキンの複数取り込み、標準色への変更、再選択、再読み込み、プレビューだけでは選択が変わらないこと、他機種の保持、削除キャンセルと対象1件だけの削除、狭い画面での一覧、外部送信なしを検査。ゲーム別の指定と継承もEdgeで検査しました。スキン選択は縦横共通、配置編集は従来どおり縦横別です。

0.3.2では、色選択を本体色の変更に対応する標準スキンの選択時だけ表示します。追加スキンと、本体色が固定のNDSでは非表示にします。NDSの配置編集と保存済みの設定は保持します。全7機種で表示条件を確認し、Edge・WebKitのスキン検査とEdgeのゲーム別設定検査に成功しました。

## 0.3.3: 拡張セーブと3DS開発用アダプター

mGBAは `0ba86121bd92aa570d38301086d8e8f584238d62` へ更新しました。固定した旧版からのステート読み込み、旧1MiBセーブの起動前・起動後の取り込み、96バンク・6MiB全体の保存、16MiB追加RAMとの同時ステート、上限超過ファイルを拒否して既存セーブを維持することを確認しました。Web画面からの6MiBセーブ取り込み、手動ステート、復旧用ステート、ゲーム内セーブのバックアップも自作テストで確認しています。

Edgeの全37スイートが通過しました。 WebKitは一括実行で21件が通過し、残る拡張セーブ検査は保存完了の待機方法を修正して個別に再検査し、通過しました（計22件）。同じ修正後の検査はEdgeでも通過しました。3DS開発用のキャッシュ分離後、公開版の更新・オフライン回帰検査と3DSアプリ統合検査も再実行して通過しています。非同期コアの保存失敗時にも保存済みのゲーム内セーブを保持する検査と、許可した旧ステートだけを読み込む検査も通っています。ROM・セーブのアップロードはありません。更新候補は配布用ソースからの独立ビルドでJS・WASMが一致しました。

3DSは専用のループバックサーバーで有効にする開発機能です。公開自作ソフトでライブラリへの追加、Worker起動、2画面表示、手動ステート、縦横表示、IndexedDBへの保存と再起動を確認しました。3DSの保存アーカイブは破損・不正パス・書き込み失敗を検査しています。3DSバイナリはこの静的配布物に含まれません。3DSの実機性能や市販ゲームの動作、オフライン配布・依存物全体の公開監査を完了したという記録ではありません。

## 0.3.4: PalmoEMUへの名称変更（2026-10-09）

アプリ名をLocal PlayからPalmoEMUへ変更。ヘッダー、設定、標準スキン／プレビュー、
PWA・iOSのインストール名、3DSセーブのエラーメッセージ、説明文書と公開ワークフローの表示名を更新しました。
ManicEMU・各コアの著作権表示と帰属、ロゴの図柄、公開URL、DB名、更新協調用のキー、セーブ形式、
3DSビルド用の識別子は保持しています。コード・ライセンスの変更を伴うコア追加はありません。

今回再実行した確認：
- EdgeとPC版WebKitで320・390・844px幅のヘッダー／設定、新名称、スキンプレビュー、iOSメタ情報、PWA名、クレジット・対応ソースへの導線を確認。
- 両ブラウザで既存の更新テストを実行。プレイ中・ダイアログ・ファイル選択・保存タスク中の待機、複数タブ、オフライン／再接続、更新前後のデータ保持を確認。
- 3DSセーブのパック／復元と破損・不正パス・書き込み失敗の検査を実行。
- PWAアイコン参照・対応ソースZIP・オフラインマニフェスト・配布一覧・帰属表示の整合性を確認。

iPhone実機で、既にホーム画面へ追加済みのアイコン名が更新されるかは未確認です。
この変更では全コアのゲームプレイ検査や商標調査を再実施したとは扱いません。

スキン設定の外観説明と、縦横共通・追加済みスキン保持の説明文を削除しました。互換性に関する注意・対応形式・作者の利用条件・公式案内は保持し、Edgeで表示を確認しました。


## 0.3.4: 許諾を確認した同梱スキン（2026-10-09）

ManicEMUSkinsのCC BY 4.0版を固定し、GB・GBC・GBA・NES・SNES・MD・DSの7件を追加。
91枚の参照PDFを画像として確認し、42の配置を保持しました。PNGと配置JSONは
同梱した元素材ZIPから再生成してバイト単位で一致しました（Windows Edge＋同梱PDF.js）。

- `tests/bundled-skins.cjs` がEdge・PC版WebKitで成功。全7機種の選択、縦横・phone/tabletの配置、
  全PNGのデコード、再起動後の機種共通／ゲーム別の選択、GBA自作テストのプレイ画面と横向き切替を確認。
- スキンのIndexedDBへ同梱画像をコピーしないこと、存在しない／異なる機種のIDのフォールバック、
  一時的な取得失敗後の再試行、外部送信なしを確認。クレジットとCC BY原文への導線も確認。
- 実際のService Workerで一括保存し、オフライン再読み込み後も7件全てのPNGとライセンス本文を表示。
  Edgeはブラウザのオフライン機能を使用。Playwright WebKitのオフライン指定ではキャッシュ済みの
  ナビゲーションまで拒否されるため、既存の更新テストと同じく配信元を切断して検査。
- 既存の `skins.cjs` と `skin-compatibility.cjs` はEdge・WebKitで成功。
  取り込みスキンの保持・削除確認、PDF変換、表示効果・複数画面・タッチ座標・入力解除を再確認。
  `game-skins.cjs` はEdgeで成功し、ゲーム別設定と継承・削除時の復帰を確認。
- `tests/audit-content.py` の9件が成功。未登録画像の混入、変更済み画像、ライセンス欠落を拒否。
  スキン用の許諾一覧検査を公開前のチェックに組み込みました。

iPhone実機のSafariでの操作・メモリ使用量は未確認です。コア自体を変更したものではなく、
市販ROMの互換性や全機種のプレイを今回新たに検証したという記録ではありません。


## 0.3.4: 縦横で別のスキンを選択（2026-10-09）

機種共通とゲーム別の選択を、portrait / landscapeごとに保存します。旧版の文字列の選択は
両方へ適用し、最初に編集したときも未編集の向きを保持します。ゲーム別の継承解除・復帰、
取り込みスキン削除時の指定解除も向き別です。向き別の読み込み・データ変換を小さいモジュールに分離。

- `skin-orientation.cjs`：EdgeとPC版WebKitで、旧設定の保持、片方だけの編集、向き別の継承、
  再読み込み、ゲーム起動、標準／同梱／取り込みスキン間の回転切替、押下中の入力解除を確認。
  回転でコアを再起動・画像を再取得しないこと、非表示側だけを編集しても表示側が変わらないことを確認。
- 同じ選択と継承先を両方向で使う場合の画像URL共有、読み込み失敗時の現行画像保持、
  古い非同期結果の破棄と一時URLの解放を確認。WebKit用テスト素材も本実装と同じPNGバイト保存方式。
- 削除時に他方向の設定・ROMが残ること、ゲーム情報の更新が別方向とお気に入りを消さないことを確認。
- `skins.cjs`・`skin-compatibility.cjs`・`bundled-skins.cjs` は両ブラウザで成功。
  `game-skins.cjs` はEdgeで成功。同梱素材とライセンスのオフライン表示も再確認。

- `nds-skin.cjs` はEdge・WebKitで、2画面配置・タッチ座標・回転時の入力解除を確認。
- Edgeでレイアウト編集・1,386件の画面サイズ検査・180種類の機種別スキン・保存保護を確認。
  WebKitでも画面とボタンのサイズ調整を確認。

素材やその利用条件、エミュレーションコアは変更していません。iPhone実機Safariは未確認です。

## 0.3.4: スキン切り替え時の高さを固定（2026-10-09）

一覧のプレビュー枠・追加カードの高さを縦横で共通化し、設定ウィンドウの高さも端末サイズに応じて固定。
標準用オプションの表示が変わる場合にも、ウィンドウ全体が伸縮しないようにしました。
EdgeとPC版WebKitで320×568・390×844・844×390・1280×1000の4サイズを確認。
縦に標準、横に同梱スキンを選んで往復し、ウィンドウ・一覧・プレビュー・追加ボタンの位置と寸法が一致。
ブラウザエラーなし。390×844では表示画像も確認。iPhone実機は未確認です。

## 0.3.5: 端末内2台・USB通信と振動表示（2026-10-09）

通信パネル・通信方式・2台の進行・保存処理を別モジュールへ分離しました。既存の部屋番号方式を維持し、
同じROMを2台動かす1P／2P切替とWeb SerialのCelio USB接続を追加。コアバイナリは変更していません。
2Pの保存先は分離し、正常終了時の2台分の保存は1つのIndexedDBトランザクションで確定します。

- `direct-link.cjs`：Edge・PC版WebKitで自作GBA CPU同士の実通信、同じ時計での実行、1P／2P切替、
  中止復旧、双方終了通知の保存、片方の保存所有権不一致による一括拒否を確認。
  模擬USBによる分割パケット・バイト順・抜線・機器選択取消・非対応UIを確認。実USB機器は開いていません。
- `haptics.cjs`：Edge・PC版WebKitで、Vibration APIの呼び出し、標準・追加スキンの8ms／20ms／オフ、
  非対応時の設定無効化・説明、APIの拒否や例外、非表示時の抑止を確認。実際に振動したことを示す検査ではありません。
- `link-panel.cjs`・`skin-compatibility.cjs`：Edge・WebKitで既存の通信UI、コピー、移動、スキン入力・表示を再確認。
- `save-safety.cjs`・`storage-protection.cjs`：Edgeで保存所有権、復旧、容量不足、破損拒否と既存の保存UIを再確認。
- `room-link.cjs`・`privacy.cjs`・`native-menu.cjs`：Edge・WebKitで既存オンライン通信の上流互換、送信内容・保存復旧・メニューを再確認。
- `runtime-performance.cjs`：Edgeで30／60／120／144Hz時の進行、停止・再開、画素・メモリ変化、音声処理を再確認。
- `video-filters.cjs`：Edgeで既存のScale2x／4x、画面端、画像の保持、サイズ変更、フィルター付き画像とステートを再確認。

原本celio-serial.jsは58d463ebe2302e4fc70098760dcfc84ca69329dbとバイト単位で一致し、
MPL原文・作者・変更通知・セカンダリライセンス表記を保持。追加コア、ROM、実機BIOS、ファームウェア、画像素材はありません。
liru55の4a3f89cのCPU最適化・WebGLフィルターは比較のみ実施し、この版には採用していません。

iPhone/Android実機での2台動作の性能・メモリ消費、USB実機接続、市販ゲームの交換・対戦は未確認です。
振動はタッチボタンへのフィードバックで、ROMから要求されるカートリッジ振動やゲームパッド振動ではありません。


### 0.3.5候補のCI停止への対応

最初のCIで、WebKitの通信検査の待機超過と、カバー検査の成功後の終了待ち停止が発生しました。
通信検査は合成ROMが最初の受信成功時に送信も停止し、相手側の32語パケットが完成しない問題でした。
受信成功の画素を描いた後も送信を続けるようテスト素材を修正。片側5倍速で旧素材の失敗を再現し、
修正後は同じ条件と通常条件の両ホスト役をEdge・WebKitで確認しています。通信実装・コアは変更していません。
カバー検査は既存の専用ブラウザ終了処理へ統一し、コンテキストの終了待ちを5秒で打ち切って
専用ブラウザを確実に停止します。通常のEdge・WebKitに加え、終了処理を意図的に停止するWebKitでも
全アサーションを通過して約8秒で終了しました。

CIはEdge 41件・WebKit 26件を各3組へ重複なく分割して並列実行します。ログは逐次出力し、
結果を1件ごとに保存。公開ワークフローが同一コミットの全ジョブ成功を要求する条件は維持しています。
この記録は修正と局所検査の記録であり、GitHub上での全件成功は対象コミットのCI結果で別途確認します。


## 0.3.6: 大容量ROMの追加と進捗表示（2026-10-09）

3.5秒で消える追加中トーストを、完了まで残る進捗ダイアログに変更しました。
ファイル名・複数選択時の件数、読み込み済み容量、読み込み／重複確認／保存の段階を表示。
全体の所要時間やハッシュ／保存の進行率は推測しません。ファイル処理は専用Workerへ移しました。

Chromiumで128MiBのUint8Array保存がシリアライズ上限に達する問題を再現し、NDSはBlob保存へ変更。
Blobの永続化をUnknownErrorで拒否するWebKitでは、元のバイト配列方式へ1回だけフォールバックします。
SHA-256とセーブのキーは変更しません。同期的な保存エラーもトランザクションを中断し、
ROMが欠けた古い項目は再追加で修復できます。既存の名前・設定・セーブは上書きしません。

- `rom-import.cjs`：Edge・PC版WebKitで128MiBの自作NDSデータ保存、Blob／旧配列からの実コア起動、
  3.5秒を超える進捗表示、画面の応答、重複・複数追加、読み込みエラーと再試行、
  同期シリアライズ失敗時の原子性、欠落ROMの修復、更新待機、外部アップロードなしを確認。
- `storage-protection.cjs`：Edgeで既存の保存保護9ケースを再確認。
- `privacy.cjs`：Edge・WebKitで通信とデータ送信範囲を再確認。
- 実Service Workerを用いた短い更新検査をEdge・WebKitで実施。追加処理を待ってから更新され、
  取り込んだROMと情報が更新後にも保持されることを確認。

PCのEdgeで128MiBの自作データを読み込み約70ms・SHA-256約293ms・Blob保存約6msで処理できました。
これはPCでの一例で、iPhone実機の速度を示しません。iCloud等のファイル取得待ち、端末性能、
空き容量による所要時間と、大容量ROMの実ゲーム互換性は今回検証していません。

NDSの既存動作検査はEdge・WebKit、代替コア検査はWebKitでも成功。WebKitが報告する端末内Blobの読み込みは、同一オリジン・許可プロトコル・GET/HEAD・本文なしを検証して許可します。

## 0.3.7: 端末内のクラッシュ診断（2026-10-10）

設定に診断レポートの確認・書き出し・削除と記録のオン／オフを追加しました。
直近5件をlocalStorageに保持し、任意の文字列を保存せず、既知のエラー種別、
アプリ・コア・処理状態とアプリ内の発生箇所だけに制限しています。
生のメッセージ、スタック内の任意の関数名・URL、ROM・セーブ・ゲーム名を除外し、
記録を外部に送る処理はありません。保存失敗から本来の処理へ例外を伝播させません。

Edge・WebKitで、未捕捉例外とPromise rejection、再読込後の記録、件数上限・重複抑止、
記録停止、保存失敗、既存データに紛れ込んだ任意文字列の除去、確認・JSON書き出し・削除、
検査用ROMとセーブの保持を検査しました。privacyとnative-menuを両エンジン、
save-safetyをEdgeで再実行しました。全件は公開前CIで43＋28スイートの成功を必須にします。

これはWebアプリの診断記録です。OSのメモリダンプやブラウザ強制終了直前の詳細は取得できず、
前回が正常終了していない場合に次回プレイ時の記録を残します。実機の強制終了からの
原因特定を保証するものではありません。新しい外部ライブラリ・画像・コアは追加していません。


## 0.3.8: ゲーム別設定・操作補助・一括バックアップ・巻き戻し（2026-10-10）

- ゲーム別の速度・音量・映像・操作設定を追加。未変更項目は共通設定を使用し、個別設定だけをリセットする。
- 機種／入力機器別のキー・ゲームパッド割り当てと、連射・押しっぱなしを追加。特殊操作はメニュー・保存・読込・速度・巻き戻し。
- ROMを含まない設定・セーブ・全手動ステート・履歴のバックアップを追加。照合と確認後に復元し、変更前の置き換え対象と設定を1世代保持する。
- GB/GBC/GBAの対応6構成へ、デフォルトOFF・最大10秒のRAM内巻き戻しを追加。記録と復元コピーは合計8MiBまで、コアの一時シリアライズメモリは別に扱う。
- 起動前のROMメニューの子画面を×／Esc／背景の操作で閉じると元のメニューへ戻り、スクロール位置を保持する。ゲーム詳細の×はライブラリへ戻る。プレイ中の復帰は従来どおりで、処理中に×が無効の間はEsc／背景閉じも禁止する。
- 倍速中の音程維持を常時有効とし、共通設定・ゲーム詳細・プレイ中の切り替えを撤去。旧設定のfalse値を適用しない。

今回追加した専用テストの実行済み結果：

| テスト | 確認範囲 | 結果 |
| --- | --- | --- |
| `game-preferences.cjs` | 実アプリのゲーム別設定、共通設定の継承、個別リセット、画面間の適用範囲 | Edge・PC版WebKit成功 |
| `input-controls.cjs` | 合成キーボード／パッド／タッチ、割り当てUI、入力待ち、連射・固定解除、通信中制限、設定サニタイズ、狭い画面 | Edge・PC版WebKit成功 |
| `backup.cjs` | 設定・全セーブ・ステート・履歴、2P／コア区分、ROM・画像・診断等の除外、ハッシュと形式検査、確認前不変、復元前1世代、容量不足時の原子性 | Edge・PC版WebKit成功 |
| `rewind.cjs` | opt-in、容量・10秒上限、最長3秒の移動、pause／clear／disposeの競合、通信禁止、復元失敗時のロールバック | Edge・PC版WebKit成功 |
| `rewind.cjs` 実コア | GB/GBC mGBA・jgenesis、GBA mGBA・VBA-Nextの自作ROMで実行状態とセーブRAMを復元。IndexedDBの既存セーブ不変 | Edge・PC版WebKit成功 |

実アプリへの接続を含むゲーム別設定と入力機能、既存のspeed-controlはEdge・PC版WebKitで成功。
既存回帰はEdgeのbrowser（6機種）、state-ui、visibility（GBA・NES）、link-panel、
runtime-performance、nds-skin（70配置）、video-filtersと、WebKitのdiagnostics・rom-importを再確認した。
既存メニュー・音声・振動の検査を含む最終全件は、同じコミットのEdge・対応WebKit・Linux配布検査で成功を要求する。
本節の局所・結合結果だけでは公開対象コミットの全件成功を示さない。
音程維持の常時適用はpitch-audio・runtime-performanceでEdge・PC版WebKit成功。旧共通設定／ゲーム設定／一括バックアップのfalse値、再読み込み、実mGBA起動と1〜5倍速変更でも有効であることを確認。Edgeでは生成PCM30条件も成功。PC版WebKitはOfflineAudioContextがないためPCM波形検査を従来どおり除外する。
ROMメニューの戻り動作はgame-navigation・native-menuでEdge・PC版WebKit成功、game-skinsはEdge成功。起動前の子画面10種と親スクロールの保持、終了時の後処理、個別設定の維持、処理中のEsc／背景閉じ禁止を確認。セーフモード・ステート再開・ゲーム削除では親を再表示せず、プレイ中はゲームへ戻ることも確認した。multicoreは閉じる操作を新仕様へ合わせたが、この追加変更後の全コア検査は未実施。

ManicEMUの同じ固定版のGame / GameOptionPerform、ControllerMapping / Trigger、FilesSync*、
Game.supportRewind / PlayViewController.updateRewindを確認。巻き戻し呼び出しは実際のRetroArchサブモジュール
00689c83f4d458e061d5fd7b52a181b8d240fe65まで追跡した。SOURCES.jsonのbrowserFeatures038にURL・版・ハッシュ・帰属・利用範囲を記録。
新規JavaScriptは独自実装で、Deltaのネイティブコード・画像・文章、RetroArchの巻き戻し実装はコピー／リンクしていない。
既存の著作者表示・ライセンス原文・固定コア・画像許諾・対応ソースを保持。追加のROM・実機BIOS・新コアバイナリはない。

iPhone実機の巻き戻し負荷・発熱・最大容量バックアップ、物理ゲームパッド全般の互換性は未検証。
PC版WebKitの成功を実機検証の代用とはしない。ファイルにはセーブ内容・チート名等が含まれ、暗号化しないことを案内した。

- 初回CIでデータベース初期化中のROM選択・タブ操作の取りこぼしが判明し、初期操作を保持して設定復元完了後に順番に処理するよう修正。`startup-input.cjs` はDB成功通知を450ms遅延させ、初回／復元待ち／容量不足の3条件でEdge・PC版WebKit成功。ROMの重複追加防止、最後のタブ選択、復元設定の実コア反映、失敗時の起動禁止と復元待ち記録の保持を確認。公開は修正後のコミット全体のCI成功後に行う。
- 起動遅延テストはアプリの起動待ち開始を確認してから操作を注入し、注入前に解放タイマーを登録。検査準備中の例外をタイムアウトへ隠さず診断する。ステートUI検査は復元commitの成功結果とhash・bytes一致を確認し、直後の通常自動保存によるreason更新と競合しないよう修正。いずれもEdge・PC版WebKit成功。


## 0.3.9: ライブラリの整理（2026-10-10）

- 未分類・プレイ中・クリア済み・あとで遊ぶの固定分類。機種・分類・お気に入り・検索を組み合わせ、名前昇降順・最近遊んだ順・追加が新しい順・総プレイ時間順で整理する。
- 機種ごと／分類ごと／まとめて表示を切り替え、並べ替えとグループだけを端末に保持する。検索語・選択中のIDはlocalStorageへ保存しない。
- 通常タップはROMメニューを開く。選択モードだけ複数選択に変わり、全選択は現在の表示結果に限定する。絞り込み変更は選択を解除する。
- 一括分類・お気に入り・確認付き削除。削除は全対象ゲームのロック取得後、全コア／2Pを含む保存データとROMを1つのIndexedDBトランザクションで処理する。途中の例外や使用中ゲームがある場合は全件保持する。
- 分類・お気に入りを任意フィールドとして一括バックアップに追加。旧ファイルで欠けている値は現在の値を保持し、新ファイルの空分類・falseは明示的に復元する。
- `library.cjs`：Edge・PC版WebKitで並べ替え、複合絞り込み、分類、通常メニューへ戻る、表示結果の選択範囲、確認後削除、再読み込み保持、320/390/844/1200px幅の表示を確認。
- `library-bulk.cjs`：Edge・PC版WebKitで分類／お気に入りの競合更新、全ID検査、途中失敗時の原子性、別タブのロック拒否、全コア・2Pの関連データ削除と共有素材保持を確認。
- `backup.cjs`：分類・お気に入りの往復、旧形式の保持、明示解除、不正値拒否と既存バックアップの検査がEdge・PC版WebKitで成功。
- 新しいランタイム・ROM・実機BIOS・外部送信・第三者画像は追加していない。ManicEMUの固定版を動作参考とし、分類自体はWeb独自の進行状況分類。出典・利用範囲はSOURCES.jsonとNOTICES.mdに記録。

ここでのPC版WebKit確認はiPhone実機検証を意味しない。公開対象コミットのCI全件と配布検査の成功後に公開する。

追加レビューで、開いたままのROMメニューから操作した際に別タブの分類解除を上書きする競合を再現した。名前・お気に入り・チート・プレイ履歴の保存を項目単位の同一トランザクション更新へ変更。`library.cjs` のメニュー競合ケース、`library-bulk.cjs` の並行更新ケースを追加した。初回プレイ時のカバー取得が総プレイ時間を過去値で上書きする不具合も修正した。`game-navigation.cjs` はプレイ時間保持を含めEdge・PC版WebKit成功、`native-menu.cjs` は追加分類行を含め両環境成功。オフライン一覧再読込・既存チート保持・64MiB ROM・未起動コアのオフライン起動を `features.cjs` でEdge確認した。

## 0.3.10: ゲーム画面の長押し（2026-10-11）

- 余白・保存状況・FPS表示を含む `#player` 全体へ、既存の文字選択・長押しメニュー・画像ドラッグ抑止を拡張。CSSの `user-select` / `-webkit-user-select` / `-webkit-touch-callout` と既存のイベント抑止を合わせた。
- input・textarea・select・contenteditableは編集対象として除外。空のcontenteditable属性とplaintext-only、編集可能な子要素も含め、選択とコピー・切り取り・貼り付けのイベントを妨げない。ゲーム画面外の通常テキストは選択可能。
- `player-selection.cjs`：修正前のPC版WebKitでプレイヤー領域が選択可能なことを再現。修正後はChromium（Edge）・PC版WebKitで、余白・保存状況・FPS・ボタンのCSSとイベント、入力欄の選択・文字置換・select操作、ゲームボタンの長押し・タッチ入力・中断時の解除を確認。Chromiumでは実タッチイベントの同時押しとキャンセルも確認。
- 既存の `input-controls.cjs` と `skin-compatibility.cjs` も両エンジンで成功。キー割り当て・入力保持・解除と、取り込みスキンのタッチ領域・長押し倍速・操作の互換性を確認。
- iPhone実機の拡大鏡・選択ハンドル・ネイティブメニューは未検証。PCの自動テストをiPhone実機検証とは扱わない。`-webkit-touch-callout` の計算値検査は、そのプロパティを実装するブラウザでのみ実施し、iOS用の宣言と編集欄の例外はソースで確認した。
- 公開は同じmainコミットの `Validate Web release` 全件成功後に `Publish PalmoEMU` で行う。対応ソースZIP・オフライン一覧・配布内容とレビュー対象ハッシュを更新する。

## 0.3.11: ゲーム画面のダブルタップ（2026-10-12）

- 通信パネル用CSSが `#player` を `touch-action:auto` に上書きし、スキン外の余白や状態表示付近でダブルタップ拡大を許す設定になっていた。修正前のChromiumで最終的な計算値がautoになり、新しい回帰検査に失敗することを確認。
- プレイヤーの定義を `touch-action:manipulation` に統一し、通信パネル側の上書きを除去。スキン・ゲームボタンのnone、通信パネルのpan-yは維持。ページ全体のズーム禁止やタッチイベントの一律キャンセルは追加していない。
- `player-selection.cjs`：Chromium（Edge）・PC版WebKitのモバイルエミュレーションで、全CSS読込後の設定、余白での連続タップ時の表示倍率、ボタンの連打が2回とも押下・解除されることを確認。入力欄の選択・置換、編集イベント、長押しと中断時の解除も成功。Chromiumでは同時タッチとキャンセルも成功。
- `input-controls.cjs` と `link-panel.cjs` は両エンジンで成功。キー割り当て、入力保持・解除、通信番号のコピー、パネルのドラッグ・表示範囲・再接続・切断時の保存保護を確認。パネルとその親の計算済みCSSで、縦スクロールを禁止しない設定を確認。
- iPhone実機のダブルタップ・ピンチ・ネイティブスクロールは未検証。PC版WebKitのタッチ操作と倍率検査だけでiOSのズーム抑止を実機確認したとは扱わない。
- 新しい依存物・画像・コア・通信処理・保存データ処理は追加／変更していない。対応ソースZIP、オフライン一覧、配布内容とレビュー記録を更新。同じmainコミットのCI成功を確認してから公開する。

## 0.3.12: 拡張セーブの互換性補正（2026-10-12）

- PokemonStart v0.40.0では、別々のフラッシュ領域でも内容が同じだと非対応と判定するため、6MiB対応コアでも冒険の書2を選べないことを再現した。コアの独立した拡張領域の読み書き自体は正常。
- `src/core/mgba-compatibility.js` をmGBAの起動時に適用。64MiBの全ROMハッシュ・対象命令・読込後のコアの6MiB対応を確認し、実行用コピーの判定結果1バイトだけを変更して最初のフレーム前に再読み込みする。別の版・修正版・非対応コアには適用しない。元のROM、IndexedDB上のROM、保存先IDは維持する。
- `mgba-compatibility.cjs`：Chromium（Edge）・PC版WebKitで成功。独自の合成カートリッジを使い、完全一致だけへの適用、同サイズの別版の除外、能力不足・能力APIなしの場合の除外、WASMメモリ拡張時の参照更新、失敗時のメモリ解放、ROMと保存先の保持、旧ステートと新ステートの往復、6MiBセーブの一致を検査。正例は隔離したテスト応答だけで合成ROMのハッシュに置き換える。製品の許可ハッシュと配布ファイルは変更しない。
- 既存の `extended-save.cjs` と `core-upgrade.cjs` も両エンジンで成功。6MiBのUI取り込み・手動ステート・復旧・セーブ履歴、旧ステート・旧セーブ、拡張フラッシュと拡張RAMを確認。
- 指定された実ROMの隔離したローカル確認では、新規の冒険の書2の開始・ゲーム内レポートを確認。生成済みの1のセーブから2を作成・保存した後、1の先頭128KiBは一致し、新しいコアへそのセーブを読み込んで1・2の双方から再開できた。製品のアダプターでもEdge・PC版WebKitで両方の一覧、補正前のステート取り込み、補正後のステート往復、元ROM不変を確認した。外部通信とGET以外の要求を遮断し、その試行はなかった。
- ホストからセーブへ認識用の値を追加しない。判定が通るとゲーム自身が拡張領域を初期化するため、起動・プレイ後のセーブ全体が未変更という意味ではない。旧ステートには以前の判定結果が残り得るため、更新後の通常起動をREADMEに記載した。
- 利用者の実際のセーブ、iPhone実機、長期の進行、このゲームでの交換・対戦は未検証。PC版WebKitをiPhone実機検証とは扱わない。新たなコア・ライブラリ・素材は追加せず、ROM・セーブ・ゲームソース・試験画像は配布しない。補正コードはAGPL-3.0-or-laterで対応ソースZIPに含める。
- オフライン一覧、対応ソースZIP、配布内容とレビュー記録を更新。同じmainコミットの `Validate Web release` 全件成功後に `Publish PalmoEMU` で公開する。

## 0.3.13: タッチ入力の解除（2026-10-12）

- 指を離した後のpointerup／pointercancel／lostpointercaptureがボタンに届かないと、方向キーが押下状態に残る経路を確認。修正前は、通知欠落を注入してtouchendだけを送る回帰試験でキーが解除されず失敗した。実機iPhoneで起きた現象そのものの再現や原因確定とは区別する。
- `skin-pointers.js` で標準・ManicEMU同梱・追加スキンの入力寿命を共通化。終了・移動通知をwindowのキャプチャ段階でも処理し、キャプチャ取得に失敗しても入力処理を中断しない。全指が離れたtouchend／touchcancel、次の最初のタッチでも残ったタッチ入力を解除する。ボタン以外の余白や編集欄から始まる新しい操作も解除契機とし、既定の操作は妨げない。通常の長押しを時間で打ち切る処理は追加しない。
- ポインターの所有ボタンを追跡し、別ボタンや失敗した古いキャプチャの遅延通知で現在の入力が消えないようにした。タッチの解除でキーボード・ゲームパッド入力を一律に消さず、画面回転・一時停止では従来どおり全入力を解除する。共通リスナーはpassiveで、選択・編集・スクロール・clickの既定動作を妨げない。
- `touch-recovery.cjs`：Chromium（Edge）・PC版WebKitで、標準・同梱・独自の追加スキンを使用。欠落通知からの復帰、別の所有元からの通知、キャプチャ例外、新しいタッチ、残っている同時タッチの維持、キーボードとの独立、通常の長押し・タップ、回転時の解除と回転後の再入力を確認。Chromiumでは実タッチイベントの同時押しとキャンセルも確認。
- `player-selection.cjs`、`skin-compatibility.cjs`、`input-controls.cjs` も両エンジンで成功。編集欄の選択・置換、連打、押しっぱなし・連射、マッピング、スキンの確認付きクイック操作と長押し倍速の解除を確認。使用したROMと追加スキンは独自の合成データのみ。
- iPhone実機の断続的な現象は未再現。PC版WebKitと欠落通知の注入試験を実機確認とは扱わない。コア・ROM・セーブの処理、第三者素材・依存物・ライセンス条件は変更していない。
- 対応ソースZIP、オフライン一覧、配布内容とレビュー記録を更新。同じmainコミットのCI成功後に公開する。

## 0.3.14: プレイ中のページ拡大（2026-10-12）

- 0.3.13のプレイヤーはtouch-action:manipulationのため、余白から始める2本指の拡大を許可していた。新しい回帰テストでは、非操作領域を模したplayer直下の要素にChromiumのタッチ入力を送り、visualViewport.scaleが1から5へ変化して失敗することを修正前に確認した。利用者のiPhoneホーム画面版での連打現象と、同じ原因であると確定したものではない。
- プレイヤーをpan-yへ変更し、通信パネルの縦スクロールを保ったままピンチを許可しない。スキンのtouch-action:noneは維持。Safariのgesturestart／gesturechangeとdblclick、Pointer Eventsで処理するゲームボタン・タッチ面・余白のtouchmove／touchendにも、プレイヤー内に限定した抑止を追加した。
- メニュー・保存・読込・倍速などのclickで実行する操作はtouchend抑止から除外し、合成clickへの置き換えはしない。通信パネル、input／textarea／select／contenteditableはイベント抑止から除外。ライブラリ・設定などのページ全体にズーム禁止を適用していない。入力を時間で解除する処理、倍率を無理にリセットする処理も追加していない。
- `player-gestures.cjs`：Chromium（Edge）・PC版WebKitで連打、イベント抑止の対象と例外、倍速5回操作、メニュー、部屋番号の選択・文字置換、一時停止・再開、回転後の操作を確認。Chromiumでは実タッチによるピンチで倍率が変わらないこと、同じジェスチャーで通常ページは拡大できること、通信パネルの指での縦スクロールも確認した。Safari固有イベントの検査は合成イベントによる適用範囲の確認であり、iPhoneの認識処理そのものの再現ではない。
- `player-selection.cjs`、`touch-recovery.cjs`、`skin-compatibility.cjs`、`link-panel.cjs`をChromium（Edge）・PC版WebKitで確認。標準・同梱・追加スキンの入力復旧、長押し・同時押し、確認付きクイック保存・読込、編集欄の選択・コピー、通信パネルと切断時の保護を維持。使用データは独自の合成ROM・素材のみ。
- iPhone実機とホーム画面アプリの連打・同時操作は未検証。PC版WebKitの成功を実機確認とは扱わない。コア・ROM・セーブの処理、第三者素材と依存物は変更していない。追加したヘルパー・検査はAGPL-3.0-or-laterで対応ソースに収録する。
- オフライン一覧、対応ソースZIP、配布内容とレビュー記録を更新。同じmainコミットの `Validate Web release` 全件成功後に `Publish PalmoEMU` で公開する。


## 0.3.15: Celio通信と上流更新（2026-10-12）

- 8種類の配布コア、ManicEMU・標準スキン・DeltaCore・Daiuno/RetroArchの参照ブランチ、PDF.js、Celioデバイス／Web／サーバーを固定版と比較。採用・維持の理由と確認SHAをUPSTREAM_REVIEW.mdへ記録した。PDF.jsは最新安定版6.4.299を維持。mGBA rom64の最新差分はWindows用READMEだけで、実行コアは変更していない。
- room-link.js：ACK付きモードコマンドから新形式を判別し、最大32パケットの送信バッチ、64件の同時ACK待ち、未確認分を含む1024件の上限、同一番号／UUIDで最大6回の送信を実装。旧RxJSサーバーには従来の1引数形式を維持。受信を検証・整列・重複排除し、コマンド／参加／離脱／終了のACKに対応した。切断時の復旧・正常終了だけの保持・通信中の1倍速と保存抑止は維持。
- room-link.cjs：Chromium（Edge）・PC版WebKitで、旧d19ad22aサーバー＋未変更の上流Webコア／通信実装との双方の役割、通常／不均等な処理速度でのWASM CPUデータ交換を確認。新8f509bdcサーバー＋本版2台でもWASM CPUの交換、保存抑止、切断復旧、正常終了を確認。両方向のデータACK、状態ACK、コマンドACK、参加ACKを故意に落として再送を確認した。公開中継は使わず127.0.0.1だけで実行。
- room-protocol.cjs：両ブラウザで、新旧形式、逆順／重複パケット、重複コマンド、旧64KiB制限を超える最大形式バッチ、不正な語・空／過大バッチ・順序差・負のACK、同一内容の再送、再送上限、待ち行列／同時送信上限、終了後の送信停止を検査した。大きいバッチの形式検査は模擬デバイスを使用し、製品のCelioDeviceの受信待ち上限16,384ワードを引き上げていない。
- FCEUmm：d9d7e141ベースにb6870c3eのMapper 176修正をバックポート。配布アーカイブの名前一覧と他のファイルは同一で、変更はfk23c.cだけ。保存フィールド・Webブリッジ・依存物・ライセンスは不変。元の権利通知と変更通知、対応ソースを同梱。別ディレクトリに配布ソースを展開し、Emscripten 4.0.15／CMake 3.31.6／Ninja 1.11.1で再ビルドしたJS/WASMが一致した。
- fceumm-update.cjs：自作のNES 2.0プログラムで旧コアのPRG／CHR切り替えの誤りを再現。修正版の起動・リセット、通常／拡張モード、CHR ROM選択、セーブ・ステートの往復が成功。旧新コア間のMapper 176ステート相互読込とセーブ保持、無関係のNROMステートのバイト一致も確認した。Chromium・PC版WebKitではアプリのアダプター経由でも修正とセーブ／ステートの往復を確認。core-container.cjsのFC／SFC／MD検査も成功。
- link-panel.cjs、privacy.cjs、multicore.cjsも両ブラウザで成功。通信番号のコピー・移動・終了保護、通常プレイの端末内保存と外部通信なし、各代替コアの実行・保存先分離を維持した。mGBA取得先と現行クレジットはpm-startへ更新し、従来の作者名と変更前ソースを保持した。
- テストは自作データのみ。ROM・セーブ・個人データ・新たなゲーム素材は配布しない。iPhone実機・公開中継のデプロイ版・実ゲームでの交換／対戦完了は今回検証していない。人数上限は2人で、多人数対応を実装済みとは扱わない。
- オフライン一覧・対応ソースZIP・配布一覧・レビュー対象を更新。同じmainコミットのValidate Web releaseの全件成功を確認してからPublish PalmoEMUを実行する。


## 0.3.16: 日本語の変更案内とモバイル操作（2026-10-12）

- 変更通知を英語のMarkdownへ直接誘導する表示から、日本語の更新履歴・移植箇所の要約へ変更。原文、権利表示、全文ライセンス、対応ソースは維持。クレジット画面の10月8日の固定文を現在の版の変更点へ置き換え、release-notes.jsonから履歴と同時生成する。更新画面からも履歴へ進める。
- build-release-notes.cjsをbuild-offline.cjsへ統合。現バージョンとの一致、日付と新しい順序、空の記録・重複、HTML生成の一致を検査。隔離した入力コピーで、バージョン更新だけでは失敗すること、古い表示を--checkで拒否すること、変更文のHTMLをエスケープすることを確認した。公開時のcheck-release.cjsでも同じ検査を行う。
- 日本語案内はChromium（Edge）・Windows版WebKitで、320/390pxの縦画面と844pxの横画面を表示し、画面キャプチャを確認。横はみ出しなし、詳細の開閉、ライセンス画面の最新表示からの移動、更新画面からの移動、本文の選択、NOTICES.md原文の取得と完全一致を確認。JavaScriptエラーと外部リクエストなし。
- Androidの引っ張り更新とスクロール伝播対策として、playerと、player表示中のhtml/bodyへoverscroll-behavior:none、ゲーム中のdialogへcontainを追加。CSSの:hasで表示状態に追従し、終了後は自動的に通常設定へ戻る。既存のtouch-action、iOSのジェスチャー補助、編集欄の例外と長押し対策は変更しない。追加のタッチリスナー・端末判定・履歴トラップはない。
- player-gestures.cjs、player-selection.cjs、touch-recovery.cjs、link-panel.cjsはChromium・PC版WebKitで成功。Chromiumではプレイ前／中／終了後、メニュー・通信欄でのCSS適用範囲、実タッチのピンチとスクロールも確認。ボタンの長押し・同時押し・連打、入力中断後の復旧、回転後の操作、選択・コピー・貼り付けの例外を維持した。使用データは自作ROM・素材のみ。
- 使用したWindows版Playwright WebKitではCSS.supports('overscroll-behavior','none')がfalse。このCSS検査だけは明示してスキップし、他の入力検査は実施した。Chromiumでは対応必須。Android/iPhone実機、Androidの更新アニメーション、Samsung Internet/Firefox Android、OS拡大補助の実機確認は未実施。一次資料と対策／非対象はMOBILE_INPUT_REVIEW.mdに記録。
- コア・依存物・素材・通信・保存処理は不変。オフライン一覧、対応ソースZIP、配布内容とレビュー記録を更新し、同じmainコミットのValidate Web release成功後に公開する。


## 0.3.17: 表示言語と画面構成の整理（2026-10-12）

- 設定へ「言語：自動／日本語／English」を追加。初期値は自動で、ブラウザの最優先言語が日本語なら日本語、それ以外は英語。明示した選択は端末内だけに保持し、ゲームを実行していない設定画面から現在のページを再読み込みする。他のタブのプレイを中断しない。
- `src/i18n/`へ翻訳・言語判定・静的ページへの適用を集約。ソース文言を翻訳してから利用者の値を差し込むため、ゲーム名・ファイル名・入力内容を翻訳しない。静的DOMの翻訳は起動時だけで、プレイ中のDOM監視や外部翻訳APIは使用しない。ワーカーには解決した言語を明示して渡す。
- 設定・ライブラリ・ゲーム詳細・スキン・ステートなど10画面を`src/views/`へ、共通行と設定部品を`src/components/`へ整理。保存容量の処理を設定一覧から分離。元の著作権表示を保持し、保存キー・通信形式・コアと素材のバイナリは変更しない。現在の配置と変更手順をARCHITECTURE.mdへ記録。
- `i18n.cjs`はChromium（Edge）・PC版WebKitで成功。英語／日本語／未対応言語の初期値、選択の保存と自動への復帰、設定内の各画面、プライバシー・ライセンス・変更通知・更新ページ、値の挿入順と利用者文字列の保持、オフラインの翻訳、明示した言語でのワーカーエラーを確認。320pxの補助ページと320/844/1024pxのステート画面で横はみ出しなし。
- 英語で自作GBカートリッジを起動し、手動ステートを保存。言語を変更しても検証用のROM・セーブのバイト列と日本語のゲーム名が完全一致。通信記録には同一サイトの静的GETと端末内Blobの読み込みだけがあり、外部翻訳通信なし。テスト用の要求監視では、WebKitが報告するBlob読み込みをHTTP送信と区別した。
- 両エンジンで`native-menu`・`state-ui`・`game-preferences`・`input-controls`・`room-link`の既存検査も成功。日本語メニュー、保存／削除の確認、画面サイズ、設定の個別保存、キー入力、ローカルの新旧Celioサーバーと公開実装の相互通信、切断時の保護を維持。今回の検証では利用者のROM・セーブや公開中継サーバーを使用しない。
- 既存UIテストのブラウザ言語を日本語に固定し、新しい言語テストでは個別に上書き。Windowsでブラウザ終了後に残るテストの待機を整理し、すべての検査と後始末が完了した後にプロセスを終了する。製品の終了・保存処理を変更するものではない。
- 相対モジュール参照258件を検査。英訳の差し込み位置・未翻訳文・生成済み変更履歴の整合性を確認し、変更履歴は今後も日本語と英語を対で追加する。全文ライセンス・著作権表示・対応ソースの原文は維持。
- iPhone/Android実機やOSのファイル選択画面は今回未確認。PC版WebKitをSafari実機検証とは扱わない。全件CIはChromium 57・WebKit 42スイートとLinuxの配布検査を対象とし、同じmainコミットの成功後にのみ公開する。オフライン一覧・配布一覧・レビュー記録・対応ソースZIPも更新する。


## 0.3.18: 主要言語の追加（2026-10-13）

- 中国語（簡体字・繁体字）、韓国語、スペイン語、フランス語、ドイツ語、ポルトガル語を追加し、日本語・英語を含む9種類から選択できる。自動設定はブラウザの優先リストから対応言語を選び、該当なしなら英語。Hans/Hantの明示指定、台湾・香港・マカオ、各言語の地域別コードを検査。
- 全辞書の1,036項目、差し込み位置、空訳・未完成文字列、ライセンス識別子と容量単位の保持を `check-i18n.mjs` で照合。全13項目の変更履歴も対応言語ごとに用意。原文ライセンス・作者名・URL・バイナリは変更しない。翻訳の作成方法と校閲の範囲は `LOCALIZATION_REVIEW.md` に記録。
- `languages.cjs` はChromium（Edge）・PC版WebKitで実行。7種類それぞれの初期表示、手動選択の保存、設定の320/390/844px表示、保存案内・スキン・入力・診断画面、プライバシー・クレジット・変更通知・更新画面を確認。設定と変更通知の画像も確認。利用者の名前・差し込み文字列を翻訳せず、HTTP通信は同一サイトの静的GETだけであることを検査。
- 英語と選択した追加辞書だけを動的に読み込む。辞書の取得失敗を注入し、英語表示で起動でき、次回読み込みで選択言語へ戻ることを確認。日本語のブラウザで韓国語を明示した場合にも、ワーカーのエラーが韓国語になることを確認。
- `languages-offline.cjs` は両エンジンで配信サーバーを接続不能にして実行。9種類すべての切り替えと再読み込み、スペイン語の変更通知、端末内の検証用ROM・セーブ・日本語ゲーム名の完全一致を確認。外部翻訳サービスやモデルは製品に含めない。
- 既存の `i18n`、`native-menu`、`state-ui`、`game-preferences`、`input-controls`、`room-link` も両エンジンで確認。通信検査は隔離したローカル中継のみを使用し、利用者のROM・セーブや公開中継には触れていない。
- 相対モジュール参照266件を検査。オフライン一覧、配布内容、対応ソースZIP、READMEとレビュー根拠を更新。全件CIはChromium 59・WebKit 44スイートとLinuxの配布検査を対象とし、同じmainコミットの成功後にのみ公開する。
- iPhone/Android実機での今回の確認、各言語の母語話者による全件校閲は未実施。PC版WebKitの成功をSafari実機確認として扱わない。

## 0.3.19: 翻訳の自動更新と登録漏れ検査（2026-10-13）

- 開発サーバーと通常ビルドへ翻訳同期を組み込み、UIの日本語と変更通知の変更を8言語へ反映する。原文が変わらない手修正は保持し、同じバージョンの変更通知の編集・行の追加・削除・並べ替えにも追従する。CI・公開処理は生成せず、検査だけを行う。
- 固定したGemma 4 e4bとOllama 0.32.6で、今回の4件のUI文言・2件の変更通知を8言語へ生成した。翻訳は原文と用途を照合して改善し、再実行で手修正が残り、モデルを呼ばないことを確認した。専門家・母語話者による全件校閲ではない。
- `localization-pipeline.cjs`成功。新しいUIと日本語だけの変更通知、同版編集・削除・並べ替え、1言語の欠落、原文のコピー、未登録の日本語／英語、動的なtr、Unicodeエスケープ、HTMLの引用符・属性・文字参照、JSON・CSS、差し込み位置を検証。コメント・正規表現・原文保持部分を誤って取り込まないことも確認した。
- 生成器の失敗・不完全な応答・不正なHTML・差し込み位置の不一致・並行編集で、既存の訳と記録が書き換わらないことを検証。ローカルの模擬モデルで外部URL・リダイレクト・異なるモデルdigestを拒否することを確認。実際の開発コマンドを隔離フォルダーで起動し、UIと変更通知の編集から8言語と履歴ページへの自動反映も確認した。
- `check-i18n.mjs`で9言語・各辞書1,040件・全変更履歴・原文ハッシュとAcornの固定内容を照合。新しい解析器は公式Acorn 8.15.0を使用し、MIT原文・AUTHORS・対応ソースを保持した。再梱包で除いたのは作業用リンク2件だけで、124件の通常ファイルとLICENSEの完全一致を確認した。配布検査の単体テスト9件も成功。
- `i18n`・`languages`・`languages-offline`・`update`・`privacy`をChromium（Edge）とPC版WebKitで実行し、10スイート成功。ドラッグ案内の7追加言語表示、設定・各補助ページ・通知の配置、オフラインでの9言語切り替え、更新待機・通信断からの再試行、検証用のROM・セーブの保持を確認した。英語・ドイツ語の変更通知の画像も確認した。
- 相対モジュール参照266件を検査。ブラウザは同一サイトの静的ファイルだけを読み、ローカルの翻訳モデルへ接続しない。日本語だけだったPWAの任意のdescriptionを除去し、アプリ名・アイコン・起動先は保持した。コア・スキンのバイナリー、保存形式、通信機能は変更しない。
- オフライン一覧、配布内容、対応ソースZIP、READMEとレビュー根拠を更新。全件CIはChromium 60・WebKit 44スイートとLinuxの配布検査を対象とし、同じmainコミットの成功後にのみ公開する。実機iPhone/Androidの今回の確認は未実施で、PC版WebKitを実機検証として扱わない。

## 0.3.20: 保存と操作の移植（2026-10-13）

検査対象・上流固定版・既存セーブとの互換性は [FEATURE_REVIEW.md](FEATURE_REVIEW.md) にまとめています。
DSVの実コア読み込み、追加履歴を含む一括バックアップ、メニュー再開後の入力、GPUの4象限・資源解放を検査しました。
ChromiumとPC版WebKitで新規2スイートと関連スイートを実行し、配布コアをソースから独立して再ビルドしたJS/WASMも一致しました。
公開条件はChromium 62・WebKit 46スイートとLinux配布検査の成功です。iPhone実機・物理センサーの確認は自動検査に含めません。


## 0.3.21: 標準スキンの十字キー（2026-10-13）

- 変更範囲と設計はMOBILE_INPUT_REVIEW.mdに記録。安全領域・配置基準・保存設定・外部スキンの座標・コア・保存形式は変更しない。新しい第三者素材や依存物は追加しない。
- Chromium（Edge）とPC版WebKitでdpad-feedback、touch-recovery、control-editor、player-gesturesの計8スイートが成功。押し位置のずれ、中央と斜め、全方向の境界、ドラッグ、キーボード、ゲームパッド、回転、配置編集と保存、長押しと同時押し、キャンセル後の回復を検査。WebKitの未対応overscroll CSSだけは既存どおり明記して除外。
- 独立レビューで隣の腕の端まで暗くなる描画を検出して修正。dpad-feedbackを両エンジンで再実行し、隣の腕の端の画素が変わらないことも確認。縦横の実際の描画画像を確認し、外枠・他のボタン・画面との重なりに変更なし。
- 隔離ブラウザと自作カートリッジだけを使用。通信監視で外部送信なし。実機iPhoneの押し心地・OSジェスチャーは未確認で、PC版WebKitの結果とは区別する。
- 9言語の変更通知、オフライン一覧、README、対応ソースZIP、配布内容とレビュー記録を更新。公開条件は同じmainコミットのChromium 62・WebKit 47スイートとLinux配布検査の成功。

## 0.3.22：追加操作・ZIP・映像と更新案内（2026-10-13）

- mGBA、DeSmuME、melonDSを配布ソースから独立して再ビルドし、JS/WASMを照合。mGBAでは無関係な親Gitリポジトリから版情報を取得する問題も修正。実行・保存形式を変えず、ソースアーカイブと再現用記録を更新しました。
- 自作64MiB ROMで旧mGBAのステート・セーブ、6MiBの最終フラッシュバンク、16MiB拡張RAM、従来1MiBセーブの保持を確認。両DSコアでも旧新版のセーブと双方向のステート読込を確認しました。
- DSの6言語と既定値、ARM7のSPIマイク標本による疑似息の開始・停止・reset・ステート読込、実画面からの操作と設定保持を検査。実マイクは使用しません。
- ZIPの正常追加、CRC不一致、格納範囲重複、展開上限、重複ID・既存セーブ保持、途中成功、WebKitのNDS保存経路を検査。利用者のROMを使わず、合成データだけで実行しました。
- GBA/GB/GBCの映像転送を実WASMで比較。校正時にフレームを実行せず、両転送方式の画素一致と解放を確認。LCD/CRT強度と共通／ゲーム別設定、停止中表示と再読込の保持も確認しました。
- 時計の初回適用、ローカル2Pへの引き継ぎ、振動の初回パルス、単一1Pの選択、切断・同名パッドの再接続時解除を確認。物理機器の振動やiPhone実機の操作感・性能は確認していません。
- ホーム・インポート・設定のダブルタップ抑止指定、通常スクロール／編集／ピンチの維持、ゲーム内の長押し・複数入力・回転をChromiumとPC版WebKitで検査。WebKitの未実装overscroll CSSだけは明記して除外しています。

- 更新フローの追加検査はChromium（83.9秒）・PC版WebKit（95.2秒）で成功。中央の「アプリの更新」とダウンロード／更新の段階、縦横の表示、即時ゲーム起動との競合、800msの起動確認上限、遅れて見つかった更新のプレイ終了待ちを確認しました。他タブ・ファイル選択・非同期保存・設定保存の保護、途中失敗とオフライン継続、再接続更新も確認し、更新前後の合成セーブが一致しました。既存の二段階の切り替えと版ロックは維持しています。
- 起動時にセーブ検証を8回の描画タイミング分遅らせても、復元完了までは実コアが0フレームのままであることを両エンジンで確認。復元後の最初のSRAM読み取りを実画素でも確認し、セーブがない通常起動も検査しました。
- 追加UIと変更通知を全8翻訳言語へ生成し、ZIPの自動解凍・更新待機・疑似息入力・前後10年の時計調整などの文意を修正。9言語・各1,113文言の登録、原文ハッシュ、差し込み位置、変更通知の整合性検査が成功しました。母語話者による全件校閲ではありません。言語選択後の自動再読み込みを待ってから次の読み込みへ進むようlanguagesのテストを修正し、全7追加言語を両エンジンで再検査して成功しました。
- 既存画面検査が非表示のフィルター強度行を幅0と誤判定したため、非表示要素だけを除外し、LCDで実表示した240px縦・844px横の検査を追加。state-uiは両エンジンで再検査成功。skin-orientationは検査と全クローズ処理の完了後にNodeを明示終了する形にそろえ、Chromiumの終了待ち問題を修正して再検査成功。製品コードを変更する修正ではありません。player-selectionの旧body=autoの前提も、アプリ画面はmanipulation、別のprivacy.htmlはautoという現在の仕様へ更新し、既存の編集・長押し・同時押しとともに両エンジンで成功しました。
- 全件の公開前検査はChromium 71・WebKit 51スイートとLinux配布検査を対象とします。同じmainコミットの「Validate Web release」の成功後にのみ「Publish PalmoEMU」を実行します。テストは隔離環境と合成データを使用します。WebKitの未対応OfflineAudioContextによる音声描画とoverscroll CSSの除外は明記し、実機確認として扱いません。
- README、9言語の変更通知、オフライン一覧、対応ソースZIP、配布一覧とレビュー記録を更新。新しい追跡・アクセス解析・ROMやセーブのアップロード処理は追加していません。実機iPhone/Android、物理ゲームパッドの振動、長期間の実ゲーム進行は今回の自動検査に含めません。

## 0.3.23：更新完了と変更点の案内（2026-10-13）

- 更新の再読み込み直後に「更新しました」と主な変更点を同じ窓へ表示します。変更通知の先頭3件を上限に、9言語の本文と同じ版の詳細リンクを生成します。初回利用では現在の版を基準として保存し、更新扱いの案内は出しません。既読の版を古い版で戻さず、同版の別ビルドや言語切り替えでも繰り返しません。
- Chromium（Edge）とPC版WebKitのrelease-notice検査で、旧0.3.22からの移行、初回と再訪、9言語、縦横の中央配置、閉じる・ヘッダー・Escape・詳細リンク、複数タブ、非表示・保存作業中の保留、オフライン表示を確認。全IndexedDBストアの合成データが不変で、外部送信がないことも確認しました。ゲームリンクを保ち、プレイ中と一時停止メニューには割り込みません。
- 実際のService Workerを使うupdate検査は両エンジンで成功。手動更新と自動更新の直後に案内が出ること、同時に複数タブへ表示しないこと、同じ版で再表示しないことを追加検査しました。既存の11段階の更新検査も維持し、ゲーム・設定・非同期保存・ファイル選択待ち、古いHTTPキャッシュ、ダウンロード失敗、オフライン継続、再接続時の更新と合成セーブ保持を確認しました。
- startup-inputとgame-navigationは両エンジンで成功。初期化中のファイル選択・設定復旧・ゲーム起動、ゲーム詳細の戻り先、保存と終了の処理を確認しました。既存テストが現行版のデータを事前作成する場合は、同じ版の既読キーもテスト内だけで設定し、旧版からの移行検査と区別しています。
- localization-pipelineは最新3件の上限、原文のHTMLエスケープ、9言語、版と詳細リンクの一致、古い生成物の拒否を検査して成功。翻訳登録は9言語・各1,115文言、相対モジュール参照299件の検査が成功しました。新しい案内の訳文も見直しました。母語話者の全件校閲とは扱いません。
- languages・languages-offlineも両エンジンで成功。各言語の設定と補助ページの配置、選択の保持、通信断での再起動と言語切り替え、翻訳済みの変更通知と合成データ保持を確認しました。
- 現行版の事前データを使うcovers・player-selection・rom-zip・skin-orientation・skin-compatibility・touch-recovery・startup-input、および保存キーを厳密検査するprivacyを両エンジンで再実行し、16件すべて成功しました。製品の初回・旧版移行の挙動は変更せず、検査の目的に合わせた初期データだけを調整しました。
- 新しい第三者依存物・素材・コアは追加していません。新規モジュールはAGPL-3.0-or-laterのWeb実装です。利用者のROM・セーブ・通信形式は変更せず、既読のアプリバージョンだけをURLパス別のlocalStorageとsessionStorageへ保存します。保存拒否時はメモリへ退避するため、再起動や別タブで案内が再表示される場合があります。
- README、公開手順、構成説明、変更通知、オフライン一覧、対応ソースZIP、配布一覧とレビュー根拠を更新。公開条件は同じmainコミットのChromium 72・WebKit 52スイートとLinux配布検査の成功です。iPhone・Android実機の今回の確認は未実施で、PC版WebKitの結果と区別します。

## 0.3.24：ROM移行・保存選択・入力・追加コア操作

2026-10-13。原本を変更しないROM更新、ROMだけの取り外し、ゲーム選択復元、個別ステート、入力確認・タッチ調整、DSのふた、GB/GBC端末内通信をまとめて検証しました。対象データは隔離したIndexedDBと自作の合成カートリッジ・セーブです。実際の利用者データは触っていません。

- `rom-update`（Chromium／WebKit）：確認前の無書込、同一ROM／別機種／元セーブ変更／プレイ中の拒否、他コアを含む追加先データの上書き拒否、保存途中の失敗による全体取消、旧セーブ・旧ステートと専用退避の保持、ステート非移行、ROMだけの取り外しと同一ROMの再追加、確認チェックボックスを経るUI。
- `backup-selection`（両ブラウザ）：選択したゲームだけの復元、現在／ファイルの日時、未選択データ・共通設定の不変、共通設定opt-in、ROMを取り外したゲームの復元、古い形式、データ退避と失敗時の非更新。
- `state-transfer`（両ブラウザ）：手動・自動の個別書出し、手動枠への読込、自動一覧の単一選択と削除操作の不在、ROM／コア不一致・破損・内包セーブhash・容量超過の拒否、キー衝突／容量不足での取消、他タブlock、新しい保存枠への追加、自動ロードしないこと。
- `input-test`（両ブラウザ）：ROMなしのキー・パッド・タッチ・同時押し、ゲームへ入力を送らないこと、閉じた後の解放、ゲーム別／共通設定、標準／追加スキンの入力範囲分離。320px縦、390px縦、844px横を確認。
- `nds-lid-core`／`nds-lid-browser`：DeSmuME 2015とmelonDSで、合成ARM7プログラムが読む実際の蓋状態、連続操作、リセット、セーブ保持を検証。ブラウザは両engine。保存済み0.3.23コアを使った旧→新／新→旧のステート相互読込も確認。melonDSは既存仕様でKeyInputをステートに含まず、読込時の蓋位置を維持します。
- `gb-link-core`／`gb-local-link`：GB/GBCの3byte双方向シリアル、内部clock担当交替、割込、通常／高速clockとCPU倍速混在、キャンセル・再接続、独立sav/state/RTC。ブラウザでも実WASMのRAFループで転送し、1P／2P切替・2段階確定・両保存の一括commit・中止復元・片側セッション不正時の全store非更新を確認。新しい外部送信がないことを検査。

mGBAとDSの2コアは、固定した配布アーカイブを新しい場所へ展開し、別ビルドディレクトリで独立に再ビルドしました。今回のブリッジと全JS/WASMが通常ビルドと一致し、SOURCES.jsonと各build-evidenceへ記録しています。DBバージョン、既存保存キー、ゲーム内セーブ形式、ステートABIの変更はありません。

実機iPhoneのファイル選択やタッチの操作感、実際の市販ゲームの通信・新旧ROMのセーブ互換性は、自動検証の結果には含めません。GB/GBCの通信対象は同じROMの2台分で、異なるROM間・オンライン・USBには対応しません。利用者のROMやセーブをGit／CI／配布ソースへ含めていません。


- カメラ追加前の全体の回帰検査はChromium 80・PC版WebKit 58、計138スイートを実行。GBを通信非対応としていた旧link-panelテストは、非対応機種のNESへ検査対象を変更し、両エンジンで再実行して成功しました。その他のスイートは全て成功しました。製品側の挙動を検査のために弱めていません。
- 9言語・各1,232項目を検査し、追加117項目と今回の変更通知を校閲しました。中央デッドゾーン、同一端末通信、引き継ぎと書き出し、セーブとステート、復元件数の誤訳を修正。再生成が手修正を保つこと、オフライン表示、更新直後の変更点の案内も確認しました。各言語の母語話者による全件校閲ではありません。
- 保存・巻き戻し・6MiB拡張セーブ・コア別保存先・旧新版ステート、GBAの既存Celio相互接続とローカル2P、標準／外部スキン、回転・長押し・連打・同時入力、入力欄の編集、更新待機と通信断、ライブラリ・各設定の回帰検査が成功しました。
- WebKitのOfflineAudioContextとoverscroll CSSが未対応のため、これらの実行検査は明示的に除外しています。Chromium側の音声検査は成功しています。PC版WebKitの結果をiPhone実機の確認として扱いません。
- 配布用README、9言語の変更通知、著作権・移植元・変更記録、コアの対応ソース、編集可能なソースZIP、オフライン一覧と配布レビューを更新。同じmainコミットの「Validate Web release」成功後にのみ手動の「Publish PalmoEMU」で公開します。


### 大容量ステートの保存停止対策

- 修正前の隔離Chromiumで、合成64 MiB ROM＋6 MiBフラッシュのステート23,466,064 Bとpaired save6,291,456 Bを使用。5件目（90秒相当）で単一IndexedDB値が148,798,685 Bとなり、上限133,169,152 BによるUnknownErrorを再現しました。origin quotaは約10 GiBあり、ディスク全体の容量不足ではありません。5分相当までの22回が同じ原因で失敗し、80秒時点のセーブと4件の復旧データが保持されていました。
- 修正後の`extended-save`はChromium（Edge）／PC版WebKitで成功。10秒間隔の5分相当30保存・15チェックポイントで、最新のセーブ、最新3件の復旧と各paired saveの実コア読込、直近5件のbattery履歴、既存手動ステートの不変と復元を確認しました。復旧配列の計測値は約89.3 MBで上限96 MiB以内です。実時間5分の実機耐久検査ではなく、仮想時刻を進めて実保存を30回実行する検査です。
- `save-history-limits`は両ブラウザで成功。大容量batteryの直近・5分間隔履歴、IndexedDBイベント内の同期QuotaExceededError、2Pの全保存取消、単一巨大ステート時のbattery保存と旧復旧データ保持、次の通常保存への復帰、外部送信なしを検証しました。`save-safety`でも旧DB移行、従来の5件保持、破損拒否、所有権・容量失敗、通信前後の保護、異常終了と通常終了が成功しました。
- DBバージョンと保存形式は維持し、手動ステートを自動削除しません。各自動履歴の件数と合計サイズを制限し、1件だけで96 MiBを超える自動ステートはbattery保存後に失敗を表示します。巻き戻しは別の8 MiB以内のメモリ専用機能で、保存領域へ書き込みません。


### カメラ・翻訳・配布の仕上げ

- カメラ追加後の影響確認はChromium 11・PC版WebKit 10の計21スイートで成功。保存／バックアップ、ゲーム別設定、メニュー、プライバシー、スキン、縦横配置、入力復帰、NDS配置を検査しました。
- カメラの独立レビューで見つけたプレビューの背景重なり、タッチ範囲拡張時の配置不一致、追加余白による既存ボタン位置のずれ、速度ボタンとの重なりを修正。最終画像確認で見つけた取り込みスキンの編集プレビュー非表示も修正しました。標準縦画面と取り込みスキンの編集画像を確認しています。
- 保存上限の追加文言と変更通知はローカル翻訳モデルがフランス語のプレースホルダー検査で停止したため、確認済みの訳を通常のsynchronize検査・原文ハッシュ更新処理で登録しました。既存の訳は保持し、原文ハッシュだけを手で変更していません。9言語・各1,234文言と変更通知の整合性、相対モジュール参照341件を検査して成功しました。
- 単一100 MiBのbatteryを保持したまま、次の小さなセーブを保存できることを両ブラウザで追加検証しました。1件を分割できないbattery履歴は96 MiB制限の例外として1件保持します。明示的なバックアップ復元では履歴を無言で間引かず、書込失敗時は元のデータを残す既存の全体取消を維持します。
- 最終の公開条件は同じmainコミットのChromium 85・PC版WebKit 63スイートとLinux配布検査の成功です。実機iPhoneの試験を行ったという意味ではありません。

- 最終`camera`検査も両ブラウザで成功。PNGのゲーム画素とnative寸法、DS上下2画面、入力中の撮影とフレーム継続、Enter/Spaceの誤Start・重複撮影防止、pointercancel、共通／ゲーム別設定、縦横・サイズ・透明度・リセット、外部スキン定義の不変、バックアップ、タッチ範囲24px時の実配置・編集・プレビュー整合、追加余白時の既存Aボタン2px移動、速度ボタン回避、不透明背景でも見えることを検証。12枚の画面画像を確認しました。実機iPhoneのOS保存UIは未検証です。

- 診断JSONの書き出しはChromium（Edge）とPC版WebKitで検証し、記録オン／オフ、記録ゼロ／削除後でも非空のダウンロードとJSONの構造・秘匿項目除外を確認しました。既存のROM・セーブは不変で外部送信はありません。通知はブラウザへ渡した時点を示す「ダウンロードを開始しました。」へ変更しました。アプリ内蔵ブラウザではダウンロード通知だけで実ファイルの保存成功とは判断していません。iPhone実機の保存先選択UIも未検証です。

- 最後の名称・案内変更を全8翻訳言語へローカル生成し、ボタンの移動と表示切替、ゲーム内セーブとステート、最大保持数の意味を校閲しました。9言語・各1,240文言と相対モジュール参照342件の検査が成功しました。

- 長押し移動を追加した最終`camera`検査はChromium（Edge）／WebKitで成功。400msの長押しと短いタップ、移動中の同時入力、回転・中断・フォーカス喪失・終了時の取消、保存失敗時の表示復帰、再読込後の座標一致を確認しました。別タブの配置リセット／他ボタン編集との競合、削除ゲームの非再作成、ROM・セーブ・他配置・共通設定の保持も確認。320px幅の新しい設定名と配置入口に横あふれはなく、移動中を含む計14枚の画面を確認しました。実機iPhoneでの操作感・OSの保存UIは未確認です。


### 0.3.24 公開前の保存負荷の追加確認（比較処理の改善段階）

- 6,291,456バイトのゲーム内セーブと23,466,064バイトのステートを自作GBAプログラムから作成し、隔離したChromium／PC版WebKitで同条件の変更前後を測定しました。比較用コピーを省き、コールバックによる全要素比較を通常のループへ変えました。全バイト照合は維持し、同じハッシュでも内容が違えば検出します。保存間隔・履歴・DB形式・事前コピー・保存失敗時の全体取消は変えていません。
- 同内容の通常保存の中央値はChromium 131→47ms、WebKit 173→125ms。4msタイマーの最大遅延は113→19ms、81→26msでした。内容が変わる通常保存も軽減しました。計測用データの結果であり、iPhone実機のFPSや全ゲームの改善率ではありません。
- 自動ステートを含む保存全体はChromium約439→368ms、WebKit約657→717msで一定の改善はありません。大きな履歴配列のIndexedDB読み書きが残るため、すべての保存時の停止を解消したとは扱いません。互換性のため今回DB構造は変更しません。
- 描画は合成画像でテクスチャ更新・固定GL設定を比較しました。画素は一致しましたが、WebKitの全体時間はLCD 1.92→2.00ms、CRT 1.92→1.92ms、xBRZ 3.17→3.17msで改善せず、変更を採用していません。mGBAは120回の描画コールバックに対して約60回だけ実行・描画し、一時停止中は予約を残さないことを確認。120fps補間やゲーム速度変更は追加していません。
- 8ce6c2dのCIでは、スクリーンショットボタンの配置入口を追加した後も外部スキンで設定入口を非表示と期待する旧検査が、両エンジンのskins／bundled-skinsで失敗しました。色選択は非表示で、入口はスクリーンショットボタン専用であることを検査する内容へ訂正しました。その他のスイートとLinux配布検査は成功しました。変更後の同じmainコミットで全件CI成功を再確認してから公開します。

- 通常保存比較の追加検査13回が成功しました。新しいバイト比較・保存容量上限・拡張セーブ・ROM引き継ぎ・一括バックアップ・選択復元はChromium／WebKit両方で、保存保護の既存検査はChromiumで確認。byteOffset/byteLength、ArrayBufferと旧配列、先頭・中間・末尾の差分、同じハッシュの異なる内容、引き継ぎ時の原本変更、セッション所有者不一致を検査しました。計測は履歴を6回の保存で準備後、条件ごとに4回、各試行の間に60msを空け、通常の中央値で集計しました。ゲームは一時停止した状態の保存単独測定です。
- 訂正したskins／bundled-skinsは両ブラウザで成功。標準スキンへの切替完了を待って色選択を確認し、取り込み／同梱スキンは色選択を表示せず撮影ボタンの配置入口を表示します。追加の保存最適化の変更通知も8言語へ生成後、意味と表現を確認しました。


### 保存処理のWorker化

比較処理の改善後も残るIndexedDBの負荷を移すため、自作64 MiB GBA ROMを動作させたA/B試作で確認しました。6 MiBのゲーム内セーブ、23,466,064バイトのステート、保持3件・計89,272,560バイト（約85 MiB）の復旧履歴を使い、同じ条件のメイン処理とWorker処理を交互に各6回実行しています。コアのスナップショット取得とハッシュ計算は両方式で同じです。

| ブラウザ／保存内容 | 各試行で最も長い描画間隔の中央値：メイン→Worker | 保存完了時間の中央値：メイン→Worker |
| --- | --- | --- |
| Chromium／同じゲーム内セーブ | 150→67ms | 379→414ms |
| Chromium／変更されたゲーム内セーブ | 167→50ms | 428→440ms |
| WebKit／同じゲーム内セーブ | 166→47ms | 698→682ms |
| WebKit／変更されたゲーム内セーブ | 175→51ms | 756→768ms |

保存完了までの総時間より、画面・入力処理を止める時間を減らす変更です。スナップショットのメッセージ複製はChromium約11ms、WebKit約16～17msで、返り値のバッファは切り離されません。保存後のハッシュ、セーブとステートの組、セッションと履歴件数が一致しました。合成プログラムとPC上の測定であり、iPhone実機の性能・発熱や全ゲームの結果ではありません。

安全設計では、成功応答を既存トランザクションの完了後に送り、結果不明時に同じ保存を再送しません。旧セッションを無効にする書き込みを終えてから次の保存へ進め、処理が遅れても旧セッションの保存を拒否します。根拠は[IndexedDBのトランザクション順序](https://www.w3.org/TR/IndexedDB/#transaction-scheduling)と[Workerの終了仕様](https://html.spec.whatwg.org/multipage/workers.html#terminate-a-worker)を確認しています。


- 製品のWorker単体検査はChromium／WebKit両方で成功。コピーしたバッファと順序、5ストアの一括取消、初期化失敗時の従来処理、通信障害・不正応答・タイムアウト時の非再送、旧セッションの待機中ジョブ拒否、遅延応答、非表示と復帰、終了待ちを検査しました。
- 統合後の保存系回帰14件（セッション失効・バイト比較・履歴上限・拡張セーブ・ROM更新・バックアップ・選択復元を両エンジン）とChromiumの保存保護が成功。実コアの5分相当30回保存・15回自動ステート、最新3組の復元と旧手動ステートの保持も確認しました。容量上限の検査はWorker外から実際の確定済みDBを読み、全90履歴のサイズを照合しています。
- 非プレイ中の一時的な取り込みはWorkerを無効にし、既存のトランザクションへ直接保存します。2 MiBの保存と失敗注入でWorkerを作らず、旧セーブ・ロック・更新待機の扱いが正しいことを確認。最終option追加後のWorker／失効検査4件も両エンジンで成功しました。独立レビューでは一時取り込みの終了経路を修正後に再確認し、追加指摘はありませんでした。
- 語句を増やす設定画面は追加せず、変更通知の保存改善を8言語へ同期・校閲しました。9言語各1,240文言と相対モジュール参照349件の検査が成功。実機iPhoneの操作感・性能・OS終了時の挙動を確認したものではありません。

- 最終製品コードでも同じ合成データで各条件6回を測定しました。モジュールの差し替えなしで`SaveProtection`から実際の`save-worker.js`へ保存され、測定中のメイン側IndexedDB書き込みはありません。最長描画間隔の中央値はChromiumで同内容66.65ms／変更内容58.45ms、WebKitで62ms／51.5msでした。上表の別実行のメイン処理基準値に対して改善を維持しています。実行環境はWindows、Edge 155.0.4283.45／Playwright WebKit 26.5、Node 22.16.0。バッファ保持、ハッシュ、セーブとステートの対応、履歴・セッション・正常終了も一致しました。Service Workerを無効にした隔離ブラウザで、利用者のデータは使用していません。


## 0.3.25：インポートのROM更新入口（2026-10-13）

- ChromiumとPC版WebKitで既存ROM更新検査を拡張して実行し、両方成功。ゲーム未追加時の無効化、4項目の順番、選択・確認・戻る・閉じるでのDB不変、ゲームの選び直しと選択したセーブだけのコピーを確認しました。別ゲームのセーブ・旧ROM・ステートの保持、既存メニュー経由の更新、既存の失敗時取消検査も成功しました。
- 320／390／844px幅で2列の順番と横あふれがないことを検査し、縦横の生成画像も確認しました。新しいUI文言と変更通知を8言語へ生成し、文意を校閲。保存のコピーと元データ保持の説明を維持しています。
- コア・保存トランザクション・保存形式には変更なし。利用者のROM・セーブやブラウザには触れず、隔離したブラウザで合成データだけを使用しました。iPhone実機の確認は含みません。公開条件は同じmainコミットの全スイートとLinux配布検査の成功です。


### 0.3.25追加分：トレーナーカード・クイックスタート（2026-10-13）

- `trainer-profile.cjs` の純粋関数検査成功。日付由来、無効値、同一ROMの単調累計、重複排除、削除／再追加、多段・枝分かれ・循環、代表ROM、異機種関連の拒否を検査。
- `trainer-card.cjs` は隔離ChromiumとPC版WebKitで成功。新規／既存プロフィール、名前の保存・空欄リセット・取消・エスケープ、参加日の固定、旧版削除後の集計と再追加、metadata保存失敗の全体取消を検査。metadata書込み拒否時もライブラリと集計を読めることを別ページで検査。320/390/844pxと長い名前の表示画像を確認、横あふれなし。
- `quick-start.cjs` は両エンジン成功。初期オフ、on/offの再読込み保持、合成GBの実コア起動とフレーム進行、詳細メニュー、ROM未追加、選択・キーボード、ARIA、既存セーブとROMの不変を確認。
- 既存 `rom-update.cjs` と `library-bulk.cjs` を両エンジンで実行し全4回成功。期待値は変更せず、旧データ保持・取消・競合・別コア／2P削除範囲の回帰を確認。Windowsテストドライバの残存handleは、全assertとfinally完了後に終了する隔離ラッパーで解消。
- 9言語1257メッセージの登録・置換と変更通知を検査し、新規訳のトレーナー用語・短い時間表記・セーブコピー／旧版保持の意味を校閲。原Swift 2ファイルは固定上流のバイトと一致、元ヘッダ保持。独立した静的レビューで見つかった読取り阻害は修正後に再レビュー。
- コア・バッテリセーブ・ステートの形式は不変。実機iPhoneでの確認は含みません。公開前に同じmainコミットの全153スイート（Chromium 88、WebKit 65）とLinux配布検査の成功を必須とします。

### 未公開：自動更新の復旧案内（2026-10-13）

- 失敗時は中央の案内から同じタブの手動更新画面へ進めます。「あとで」で閉じると、その起動中は更新候補が入れ替わっても再表示せず、次回起動で再確認します。手動更新の他タブ確認と、プレイ・保存・取り込み中の保護を維持します。
- 長いダウンロードや他タブ待ちを60秒で失敗扱いする処理を修正。待ち続けた場合は自動適用し、長い待機では続行操作も提供します。候補の正常な置換と短い属性通知のずれは再確認し、共有バージョンロックを維持します。切替前は「準備中…」、確定後は「更新中…」と表示します。
- `update.cjs` 全体は隔離Chromium（106.75秒）・PC版WebKit（111.53秒）で成功。旧タイマーの誤終了を負例で確認し、低速取得、候補置換直後の続行、複数タブ、実503失敗、失敗画面からの手動復旧、旧版のプレイと保存保持を検査。縦390×844・横844×390の失敗画面も両エンジンで確認しました。
- `diagnostics.cjs` は両エンジンで成功。更新のオンライン判定・Worker状態・表示段階だけを許可値として端末内に記録し、不正値・名前・URL・本文を除去、無効化と件数上限を維持します。`i18n.cjs` と9言語1260メッセージの登録検査も成功。
- 実機で報告された短時間の失敗原因は未確定です。60秒の誤終了や隔離ブラウザの置換競合の再現を、実機原因の特定として扱いません。この変更は未公開です。次回公開時に版・変更通知を更新し、そのコミットのCI成功後に公開します。

### ローカル開発：画像編集・撮影・ゲーム音付き録画（2026-10-13）

- `trainer-card.cjs` は隔離Edge・PC版WebKitで成功。プロフィール画像の保存・再読込み・初期画像への復帰・取消・不正ファイル拒否・名前と画像の一括保存を検査しました。
- `camera.cjs` は両エンジンで成功。既存カメラの撮影メニューから画像プレビュー・保存へ進む導線、一時停止時の撮影、長押し移動と既存入力を確認しました。
- `recording.cjs` はEdgeで実際のMP4/H.264＋AACを録画し、映像の変化・音声信号・720px上限・固定サイズ・NDS上下画面・3DS画面配置・2台の音声混合を検査。形式フォールバック、開始／終了失敗、取消、容量／時間上限、全画面移行、再録画と資源解放は模擬APIでも検査しました。
- `recording-ui.cjs` はEdgeの実録画で成功。同じカメラの開始／停止、プレビュー時のゲーム停止、保存・共有・共有取消・破棄確認、320px縦／横表示、中断／終了後の動画保持、未破棄動画による自動更新抑止を検査しました。生成したメニュー・録画中ボタン・動画プレビューの画像も確認しています。
- WindowsのPlaywright WebKitには録画APIがないため、WebKitの録画検査は非対応表示と模擬APIでの状態遷移です。実際の動画エンコードをWebKitで確認したものではありません。Safari向けにMP4を優先し、対応する端末ではファイル共有を提供しますが、iPhone実機の動作・発熱・OS終了時の保存は未検証です。
- `player-gestures.cjs` はEdge・PC版WebKitで成功。撮影パネル上でゲームのタッチ抑止を適用せず、動画操作と従来のゲーム操作を維持します。9言語1,290文言の登録・同期検査も成功。利用者のROM・セーブは使用していません。
- この追記はローカル開発の確認結果です。GitHubへのコミット・公開や全スイートCIの成功を示すものではありません。

### ローカル開発：ニックネーム入力とソフトウェアキーボード（2026-10-13）

- 入力中のシートをVisualViewportの高さ・スクロール位置に追従させます。`100dvh`だけではキーボードを除いた領域に収まらないため、編集期間だけ位置と最大高さを調整し、横画面で足りない場合はシート内をスクロールできます。選択範囲・入力内容・ページ全体のスクロールは操作しません。ピンチ拡大時は補正を外します。
- `input-dialog.cjs` は隔離Chromium・PC版WebKitで成功。縮小する高さと表示位置を模擬し、入力欄・保存操作、キーボードの高さ変更、スクロール通知、閉じた後に残る表示位置、選択範囲、ボタンへのフォーカス移動、保存・取消、横画面、リスナー解放、別シートへの影響なし、API非対応時を確認しました。
- 根拠：[WebKitのVisual Viewport説明](https://webkit.org/blog/9674/new-webkit-features-in-safari-13/)／[VisualViewport仕様・挙動](https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport)。模擬検査はiPhoneやSimeji実機のキーボード・日本語変換動作を再現したものではありません。利用者のデータは使用していません。
- 既存`trainer-card.cjs`もPC版WebKitで成功。ニックネームの保存・取消・再読込みと、プロフィール画像・集計の回帰を確認しました。

### ローカル開発：ROM更新時のカバー画像（2026-10-13）

- ROM更新トランザクション内で、元ROMの最新のカバー画像と出典メタデータをコピーします。更新先に手動設定済みのカバーがある場合は保持します。旧版・新版の関連が記録されている既存データも、一覧の読取り時にカバー未設定／自動スクリーンショットだけを補完します。外部画像取得や名前からの推測はしません。
- `rom-update-artwork.cjs`は隔離Chromium・PC版WebKitで成功。最新画像のコピー、更新先の手動画像優先、自動画像の置換、更新失敗時の一括取消、旧データの多段更新、循環・異機種・旧版欠落・無関係なROM、読取専用へのフォールバック、繰り返し時の追加書込みなしを確認。ROM・セーブ・ステート・復旧データの比較も一致しました。
- 既存`rom-update.cjs`にもカバーコピーの検査を追加し、両エンジンで成功。実際のインポートWorkerと確認画面を通し、保存済み更新先の拒否、旧セーブ保持・ステート分離・取消・ROM再追加を再確認しました。検査用画像はCanvasで生成した2×2pxの単色画像です。

### ローカル開発：PokemonStart旧セーブ変換とインポート後の復旧（2026-10-13）

- `start-save-migration.cjs` はNodeで成功。合成0.35.0暗号化50ボックス形式から0.42.3への20段階変換、手持ち・ボックス・既存データ保持、互換性変数と再開ワープ更新、RTC・原本・未選択スロット保持を検査。旧25ボックス形式、2スロット、保存番号の周回・混在、重複ID、破損・サイズ・版不一致の拒否、中断も確認しました。
- `start-save-ui.cjs` は隔離Edge・PC版WebKitで成功。実Workerの読取り・変換、新規ROMへの原子的保存、原本退避、更新先の進行保護、保存変更後の拒否、失敗時の取消、更新前バックアップからの再変換、元／変換後ファイルのダウンロード内容を検査。320px縦・390px縦・844px横で横にはみ出さず、生成画面も確認しました。ROM照合の入力はCRCだけを合わせた256バイトの合成データで、コアでは実行していません。
- `save-import-recovery.cjs` は隔離Edge・PC版WebKitで成功。読み込んだ新セーブと、旧自動復旧データの無効化を同じトランザクションで確定。空入力・容量不足・所有権変更で全体が取り消されること、新しい中断保存の前に異常終了しても旧セーブに戻らないこと、手動ステート・バックアップ・別コア・2台目のデータが保持されることを確認しました。主スレッドと実保存Workerの両経路を使用しました。
- 既存`rom-update.cjs`、`save-safety.cjs`もEdgeで成功。利用者のROM・セーブは読み取り／変更していません。0.35.0の実セーブ、実際のゲーム進行、iPhone実機での移行は未検証です。旧版・原本を保持し、ゲーム内の「つづきから」で確認する手順を用意しています。
- 提供ツールの作者はくりーぱー、PokemonStart開発者はonikoro334274-cellとして別々にクレジットしました。Browser ZIP内のHTMLは先に提供されたHTMLと完全一致し、Source ZIPの組立順で連結したENGINEとmanifestも一致しました。提供側の実セーブ・ネイティブ検証レポートは独立に再実行した結果ではありません。不要な編集機能やゲームの名称・画像データを除き、元ファイルに記載されていないライセンスを補っていません。これはローカル開発の確認で、公開・CI全体の成功を示すものではありません。
- 移行画面を「新版ROMを選ぶ → 引き継ぐ」に整理。追加のNode検査でファイル名の版抽出・正規化・曖昧な名称の拒否を確認。`start-save-ui.cjs`をEdge／PC版WebKitで再実行し、CRC優先の自動選択、ファイル名による補完、不明時だけ版選択欄を表示、詳細メニューへの集約、同じ0.42.3のROM再選択による更新前バックアップの利用を確認しました。実Workerの変換結果が直接適用APIへ渡り、ダウンロード不要であることはAPI境界のスタブで検証しています。
- `save-apply.cjs`はEdge／PC版WebKitで成功。独自の合成GBプログラムと実コアで、バイト列の直接適用／ファイル読み込みの共通経路、既存保存の退避、自動復旧の取消、別ゲーム・通信・重複処理・保存ロック競合の拒否、一時コアの例外時の解放、プレイ中の適用を確認しました。PokemonStartのCRC合成ROMはコアで実行していません。`rom-update.cjs`もEdgeで再確認しました。

### ローカル開発：PokemonStart 0.42.3の冒険の書2の機能判定（2026-10-13）

- 既存の互換性補正が0.40.0のハッシュだけに限定され、0.42.3は対象外でした。0.42.3の判定関数（CPU `0x090D9074`）も、2つの保存領域から先頭16バイトを読み、全て同じなら拡張保存非対応と判定します。別々の未使用領域でも内容が同じなら失敗するため、セーブの移行成功とは別に「最新のmGBA」の警告が出ます。
- ローカルROMのSHA-256 `6d2f904f681eab79f807e3e035a22cbc61eef78ef5e5fa404fcce68012019354`と、ROM offset `0x010D906A`の対象命令を確認。同ハッシュ・64MiB・対象命令・コアの6MiB対応を全て確認した場合だけ、実行用コピーの比較結果を補正します。元ROM・保存先ID・既存セーブはこの処理では変更しません。
- Unicorn 2.1.4で判定関数だけを分離実行し、保存領域の読取りは合成データに置換しました。未補正は同内容の領域で失敗／異なる領域で成功、補正後は双方で成功、必要なROM署名がない場合は補正後も失敗することを確認。ROM全体の起動やゲーム進行を検証した結果ではありません。診断スクリプト・実ROM・抽出命令列は配布に含めません。
- 拡張した`mgba-compatibility.cjs`はEdge／PC版WebKitで成功。独自64MiB合成プログラムと実コアで旧版／0.42.3の補正を個別に検査し、選んだ版の位置だけが変更されること、未知・改変ROMの除外、容量不足・能力APIなし時の除外、WASMメモリ成長・失敗時の解放、元ROM・保存先ID保持、旧／新ステートと6MiBセーブの保持を確認しました。実作品のROMとユーザーセーブはこの回帰テストには使用していません。
- 提供されたPokemonStart移行ソースのnative-gateテストは、この機能判定自体を成功するスタブへ置換していました。その上流テストの成功は冒険の書2の機能判定を保証しません。利用者の既存セーブ・ゲーム進行・iPhone実機は未検証です。古いステートには判定結果が残るため、ゲームを通常再起動して確認します。

### ローカル開発：互換性補正の版ごとの登録を廃止（2026-10-13）

- `mgba-save-probe.js`でThumbの命令構造と呼び出しを検証し、ROM全体のSHA-256・版番号・関数の絶対位置を条件から除きました。拡張カートリッジ署名、4組の保存領域比較、16バイトの読取りと比較、読込先・バンク選択・復帰経路を照合。候補が複数の場合、他の呼出元・関数ポインタ・末尾分岐から比較関数を共有する場合、命令や参照が合わない場合は変更しません。コアの6MiB対応確認は維持します。
- 分離レビューで、初期実装の読取関数の未検査区間と、比較関数への末尾分岐の検出漏れを確認し、検査を追加しました。最終検出器でもローカル0.42.3の補正位置を特定できています。元ROMは読取りのみ、利用者のセーブは使用していません。
- 同じ判定処理ならコードや定数表の配置、無関係なROM内容が変わっても対応できます。将来の異なる命令構造まで検証したものではなく、その場合は補正しません。セーブ変換で対応する保存形式・変換先の版とは独立した仕組みです。
- PokemonStartの移行画面に変換の理由を追加し、主ボタンを「セーブデータを変換して更新」に変更。選択肢の追加はなく、手動設定は引き続き「詳細」に格納。3文言を8言語に翻訳し、静的な同期・構文検査を実施しました。
- 最終実装の`mgba-save-probe.cjs`はNodeで成功。独自に組み立てたThumbプログラムで、関数・定数表の移動、無関係な変更への追従と、読取処理・分岐・署名・共有呼出し・複数候補の拒否を確認しました。`mgba-compatibility.cjs`も隔離Edge／PC版WebKitで成功し、本番コードを差し替えずに実mGBAで構造検出とロード、能力不足時の除外、失敗時の解放、元ROM・保存先ID・旧新ステート・6MiBセーブの保持を検証しました。これらの回帰テストには実作品のROMや利用者のセーブを使用していません。iPhone実機・利用者の実際のゲーム進行は未検証です。

### ローカル開発：PokemonStart更新時の変換要否（2026-10-13）

- 更新先0.42.3に限定して、既知の0.38.0〜0.42.3は変換不要、0.36.2未満は変換対象、0.36.2・0.37.0は未確認として分岐。根拠はPokemonStartの変更履歴commit `7563326f48f795d89b726a05ca1455d5bf9d7217`の0.42.3／0.40.0の保存互換性説明です。未知の移行元・移行先へ範囲を推測して拡張しません。
- 版名に加え、実セーブの全有効スロットの保存形式・ボックス数・暗号化・既知の内部版情報を照合。変換不要では通常コピーへ進み、保存直前にも検査します。未確認の変換は明示選択が必要で、通常コピーを選ぶ場合も作者の互換性案内の確認を残します。不一致や壊れた保存は適用しません。
- `start-save-compatibility.cjs`と既存`start-save-migration.cjs`はNodeで成功。対応境界・未知の新版・版名と内容の不一致・混在スロット・破損・原本不変、および0.35.0／旧25ボックス形式からの変換保持を確認しました。7つの新規文言を8言語に翻訳し、9言語1340文言の同期・登録検査も成功しました。
- `start-save-ui.cjs`は隔離Edge・PC版WebKitの実アプリで成功。変換不要な版のバイト列を変更しないコピー、未確認版の変換同意／作者案内を確認するコピー導線、旧版変換、版名と内容の不一致・混在スロット・破損の拒否を確認しました。元セーブとバックアップの保持、検査後の変更の拒否、失敗時の一括取消も検査。CRCだけを合わせた合成ROMをコアで実行せず、利用者のデータや外部通信は使用していません。

### ローカル開発：保存周期と容量不足時の通常セーブ保護（2026-10-13）

- 通常セーブの10秒周期と自動ステートの20秒周期を、起動後から双方120秒へ変更。手動・バックグラウンド移行・終了時は周期を待たずに保存します。保存中の自動要求を追加せず、失敗した保存の自動再試行を120／240／480／最大600秒へ延期。中断状態だけ失敗して通常セーブが保存できた場合は、通常セーブの120秒周期を維持します。成功後・新しいゲームの開始時に期限を設定し直します。
- ManicEMUのcommit `fbaeab79c214d5920bb51afa6f2d786fb2b12a58`では`AutoSaveGameDuration = 120`を確認しました。これは自動ステートの根拠で、通常のバッテリセーブを同じ周期で書き込む証拠ではありません。Webでは全セーブの取得・複製・書込みの負担を考慮し、通常セーブも120秒としました。突然終了時は最後の保存から最大約2分戻り得ます。保存失敗時はそれより古い保存になるため、保存状況の表示と書き出しを維持します。
- 一括保存が確定した容量不足の取消で失敗した場合は、同じスナップショットの通常セーブだけを一度保存し直します。既存の復旧履歴を削除せず、部分成功を表示します。結果不明のタイムアウトや応答消失では再送せず、セッション保護を維持します。
- `save-cadence.cjs`は隔離Edge・PC版WebKitで成功。合成時計で初回120秒、通常セーブ単独、段階的な再試行、中断保存失敗中の通常セーブ継続、手動保存、待ち行列の抑制、別セッション・逆行／不正な時計を検査しました。`save-worker-fence.cjs`も両エンジンで成功し、結果不明時の再送なし、所有権保護、終了・再起動を確認。既存`save-safety.cjs`はEdgeで成功しました。
- 拡張した`save-worker.cjs`もEdge・PC版WebKitで成功。確定した容量不足時の通常セーブ救済、復旧履歴保持、通常セーブも失敗した場合の原本保持、部分成功の表示、曖昧な結果や別種エラーを再送しないことを検査しました。
- 提供された診断ログには保存の容量不足と中断状態の保存失敗が記録されていましたが、プレイ中に突然停止した原因を断定できるログではありません。今回の変更は過剰な保存・再試行と保存の部分失敗への対処です。実機iPhone・利用者の実ゲームでの停止の再現検証、公開は行っていません。

### ローカル開発：復旧画面の通常起動ボタン（2026-10-13）

- 「通常どおり起動」をセーブ一覧のスクロール領域から外し、復旧画面の下部へ固定しました。手動／自動の切替、保存状況の展開、一覧のスクロールでも位置を維持します。起動・復元の処理は変更していません。
- `state-ui.cjs`は隔離Edge・PC版WebKitで成功。240×568、320×720、390×844、844×390でボタン全体の可視性・クリック可能性・44px以上の高さ・一覧との非重複を検査しました。通常起動後のゲーム再開と既存セーブ・復旧履歴の保持、再起動後の復旧も確認。従来の保存・削除・復元の回帰を通し、縦・横の生成画面も確認しました。利用者のデータは使用していません。

### ローカル開発：再起動時の一時停止表示と保存間隔の説明（2026-10-13）

- 終了時の一時停止状態が次の起動まで残っていたため、プレイヤーを表示する前に以前の一時停止表示と保存状況・FPS表示を消します。読み込み中・終了処理中は再開ボタンを表示せず、正常終了後は一時停止状態も解除します。終了に失敗した場合は実際の一時停止状態に合わせて再開ボタンを表示します。
- `visibility.cjs`は隔離Edge・PC版WebKitで成功。独自のGBA／NESプログラムで、正常終了後に同じROMを開き直し、実際の起動途中を待機させて表示を監視しました。古い一時停止表示が出ず、正常終了後には復旧選択が出ないこと、エミュレーションの再開、従来のバックグラウンド移行時の一時停止を確認しました。
- 保存処理を120秒へ変更した際に残っていた設定・保存ヘルプ・privacy.htmlの旧説明を「約2分ごと」に修正。8言語の関連訳も更新し、9言語1340文言の登録・同期検査を通しました。隔離Edgeで実際に描画された設定・ヘルプ・保存説明ページの2分表記も確認しました。

### ローカル開発：アプリ更新後のプレイ操作の継続（2026-10-13）

- ROM更新後の「新版をプレイ」などでアプリの更新を先に適用する場合、選んだゲームのIDと起動オプションを同じタブへ一時保存し、更新後に一度だけ起動します。「今は続ける」で更新を延期した場合も、保留していたプレイへ進みます。完了したROM・セーブの更新処理は繰り返しません。新リリースの案内は起動を妨げず、ゲーム終了後に表示します。
- `launch-continuation.cjs`はNodeで成功。保存タイミング、起動オプション、一度限りの消費、5分の期限、同じビルド・異なる配信パス・不正な記録の除外、保存領域を利用できない場合を確認しました。記録にゲーム名やROM・セーブの内容は含めません。
- 実Service Workerを使う`update.cjs`を拡張し、独自GBプログラムのROM更新とセーブ引き継ぎ、アプリ更新、新版の自動起動、終了後のリリース案内まで検査しました。`UPDATE_FLOW_ONLY=1`の更新フローは隔離Edge・PC版WebKitで成功。選択したゲームの一致、起動予約の消費、元・先のセーブ保持、延期時の起動、他タブのプレイ保護、設定保存待ち、更新失敗と手動再試行も確認しました。
- 先行した全体実行はEdgeで成功。WebKitは今回の新版起動まで成功しましたが、その後の別ケース（プレイ終了後の自動更新待ち）で一度タイムアウトしました。失敗時の状態出力を追加し、更新フローの再実行では同ケースを含め成功しています。`startup-input.cjs`もWebKitで成功。iPhone実機・利用者のROM／セーブは使っていません。公開は行っていません。

### ローカル開発：録画終了の待機表示と画質（2026-10-14）

- 停止を受け付けた時点でゲームを一時停止し、準備中のパネルを表示してから録画終了処理へ進みます。生成完了まで保存ボタンと閉じる操作を無効にし、失敗・開始中の取消・空の録画では準備中表示を片付けます。未保存動画による自動更新の保留と、明示的な破棄確認は維持します。
- 長辺360px以下の映像は最近傍の2倍拡大で圧縮し、GBAは240×160から480×320になります。映像ビットレートの要求値を2Mbpsから4Mbpsへ変更。最大30fps・長辺720px・5分／64MiBの上限は維持します。元の映像の解像度を復元する機能ではありません。
- 同じ開発用アプリ内ブラウザで18秒の合成映像・音声を測定。変更前は停止要求からプレビューDOM表示まで約6ms、変更後は約3ms、変更後のメタデータ読込みは約11msでした。別の隔離Edgeで実mGBA・独自GBAプログラム・2倍速・18秒録画を実行し、終了まで7.9ms、一時停止0.3ms、プレビュー処理0.5ms、動画480×320・18.2875秒を確認しました。実ゲームの負荷を再現した測定ではありません。
- 利用者の約20秒の待機は再現できておらず、原因や解消を断定しません。入力待ち・一時停止・エンコーダー停止・File生成・資源解放・プレビュー表示の時間を直近1回だけDOMに記録し、再発時に段階を切り分けられるようにしました。外部送信・永続保存・利用者のROMや動画の収集はしません。開いている利用者の未破棄動画とプレイ状態は維持しています。
- 最終のrecording-ui.cjsは隔離Edge・PC版WebKitで成功。終了処理を意図的に保留して、先行した一時停止、準備中表示、画面操作の継続、完了後の保存・共有、失敗時の表示と資源の解放、狭い縦横画面、未保存動画の更新保護を確認しました。追加テスト初回はテスト側がバックグラウンド停止後にゲームを再開し忘れていたため、実際の再開ボタンを操作するよう修正しました。
- recording.cjsも両エンジンで成功。EdgeではMP4の実際の再生・色変化・ゲーム音、2画面構成、2音声コンテキストを検査し、PC版WebKitでは非対応UIと模擬録画APIの状態遷移を検査しました。camera.cjsはEdgeで成功。iPhone実機の録画と負荷は未検証です。この記録はローカル検証であり、公開先CIの成功は別途確認します。

- その後、利用者が既存動画の保存と修正版への切替を確認したため、同じアプリ内ブラウザを0.3.26へ更新しました。利用者が選んでいたPokemonStart 0.42.5・mGBA Celio・2倍速でゲーム内の「つづきから」を開き、約31秒録画を実施。停止入力の待ち0.5ms、一時停止0.3ms、録画終了7.2ms、File生成0.5ms、資源解放0.3ms、プレビュー処理0.6ms／次フレーム1ms、MP4 480×320・30.910167秒・再生準備完了を確認しました。この実環境でも20秒待ちは再現せず、元の遅延原因の特定とは区別します。ROM・セーブ・動画・画面画像を公開物に含めず、テスト動画は利用者のタブに残しました。


### ローカル開発：動画保存の表示とファイル名（2026-10-14）

- 利用者から動画保存まで約2分の待機が報告されました。開発用アプリ内ブラウザの操作追跡では915,215バイトのMP4のローカル保存を確認しましたが、通常操作でのダウンロード完了時刻はページから取得できず、ブラウザ側の待機原因は未特定です。同ブラウザではshowSaveFilePickerが非対応でした。動画生成の約7msとは別の段階です。
- 対応ブラウザではshowSaveFilePickerで選択したファイルへ直接書き込み、close完了後だけ「保存しました」と表示します。取消では動画を残し、書込み失敗ではabortを試みて再操作可能にします。非対応時は通常のダウンロードを維持し、進行中に見える表示を「ダウンロード一覧を確認」に変更。60秒で破棄していた追加Blob URLを廃止し、プレビューと同じURLを明示的に閉じるまで保持します。ブラウザの保存完了を検知したという意味ではありません。
- 動画名へローカル日時を秒まで付加し、同じ秒の連続録画には連番を追加。ファイル名に使えない文字を除外します。準備中表示の重複と、通常プレビュー下部の操作説明も削除しました。
- API仕様の参照： https://developer.mozilla.org/en-US/docs/Web/API/Window/showSaveFilePicker 、 https://developer.mozilla.org/en-US/docs/Web/API/FileSystemWritableFileStream/write 。選択したローカルファイル以外へのアクセスや外部送信、ハンドルの永続保存は追加していません。
- 最終のrecording-ui.cjsはEdge／PC版WebKitで成功。保存先選択はテスト用応答に置換し、Edgeでは実OPFSの書込みとclose後の全バイト一致を検査しました。PC版WebKitは同APIがないため書込み部も模擬し、保存中表示、完了後だけ成功表示、取消、close失敗時の原本保持と再操作、従来ダウンロード経路を確認しました。recording.cjsは両エンジンで成功し、秒単位の名前と同秒連番、MP4生成・復号・音声（Edge）、失敗時の資源解放を再確認しました。OSの実保存ダイアログおよびiPhone実機の完了通知を検査したものではありません。
- 開発ブラウザのローカル実装を読取り確認したところ、AI操作中の通常ダウンロードを制限し、ブラウザ操作ツールで許可されたダウンロードを別経路で扱う実装がありました。今回も追跡付きの操作は1秒未満で保存先が返り、通常のクリック直後には新規ファイルを確認できませんでした。開発環境側の干渉を疑う根拠ですが、利用者が報告した2分の全区間や、最初の20秒の生成待ちを断定するものではありません。開発ブラウザの実装・保護設定は変更せず、通常のEdgeで録画／ダウンロード、保存先選択後の実ファイル書込みを別に検証しました。検査に用いたアプリ本体のコード・ログは配布物に含めません。

### 公開前CIの修正（2026-10-14）

- 最初の公開前CIでは録画関連の検査は成功しましたが、翻訳検査が失敗しました。作者名「くりーぱー」を未翻訳と誤判定していたため、翻訳対象外と明示した固有名詞を除外し、作者表記の完全一致も別途検査します。WebKitが報告する同一オリジンのメモリ内Blob読込みを、外部通信と誤判定していた検査も修正しました。GET以外と外部URLは引き続き拒否します。
- 初回読込み後のオフライン再起動では、新しいセーブ変換UIの静的依存2ファイルが初回キャッシュ対象外で、アプリの起動が止まる不具合を再現しました。既に配布対象の変換エンジンと定義ファイル（計約47KiB）を初回キャッシュへ追加しました。コア全体や他の任意機能を初回保存する変更ではありません。
- `i18n.cjs`・`languages.cjs`・`languages-offline.cjs`は修正後に隔離EdgeとPC版WebKitで成功。翻訳対象外のクレジット、外部送信なし、9言語のオフライン切替・再読込み、セーブとROMの保持を確認しました。オフライン試験は実際のHTTPサーバーを遮断し、Service Workerからの応答を検査します。言語選択が起こす再読込みの完了を待ち、次の再読込みとの競合も解消しました。

### 録画停止後の遅延の追加調査（2026-10-14）

- 利用者が区間を確認した結果、約40秒待ったのはダウンロードではなく、録画停止からプレビューまででした。先のダウンロード制限に関する推測では、この症状を説明できません。
- 同じ開発用Codex内ブラウザで、33秒の録画は終了処理6ms／プレビュー処理34,909msでした。追加計測版で利用者が44秒録画した際は、終了処理7ms／プレビュー準備解除とBlob URL生成の区間39,369ms、残りの動画ソース設定・表示・共有可否確認は各1ms未満でした。ゲームによる動画のエンコードが40秒続いていたという測定ではありません。準備解除とURL生成をさらに別項目として記録する計測を追加しました。
- 同じブラウザをツールから操作した53秒・9.2MBの録画では終了12ms／プレビュー1msで、利用者の手動操作と同じ遅延は再現しませんでした。利用者は現象をCodex内だけで確認しています。通常のEdgeで成功することと、Codex内の原因が確定・解消したことは区別します。
- URL登録をWorkerへ移す試作は、利用者の手動操作で8秒の待機期限を超え、プレビューが表示されなくなったため撤回しました。この試作と関連ファイルは公開物に含めません。既存のプレビュー表示・保存経路を維持し、ブラウザの保護や設定は変更していません。利用者が破棄を許可したテスト録画だけを閉じ、ROMとセーブを保持しました。
- 更新テストはCIで一度、通信復帰後のライブラリ表示待ちに失敗しました。ローカルEdgeの全シナリオ2回とPC版WebKitの同区間は成功。WebKitの別の更新適用待ちは一度失敗し、後半の単独実行では成功しました。未再現の原因を修正したとは扱わず、テスト内だけに直近40件のHTML／Worker版と失敗時の待機状態を追加しました。待機時間・検査条件・製品の更新処理は変更していません。
- 撤回後の最終コードで`recording-ui.cjs`はEdge／PC版WebKitとも成功しました。別の隔離Edge・実mGBA・独自GBAテストプログラム・2倍速による44.3014秒のMP4は480×320で再生でき、終了7.8ms、URL生成0.2ms、プレビュー0.5ms、ページエラーなしでした。これは利用者のゲーム進行やiPhone実機の検証ではありません。

### 0.3.27：iPhoneの動画保存と画面復帰（2026-10-14）

- 利用者から、iPhoneの公開版で「動画を保存」の完了直後にライブラリへ戻ったとの報告がありました。端末のイベントログは取得しておらず、OSによるページ破棄との区別は未確認です。コードでは動画のBlobダウンロードが同じ閲覧枠を使い、キャッシュ復帰時の`pageshow.persisted`ではゲームや録画の有無を問わず再読み込みしていました。
- iPhone／iPadではファイル共有対応時にネイティブの保存・共有シートを使い、成功・キャンセル・失敗のどれでもゲームと録画を保持します。キャンセル／失敗をダウンロードへ切り替えず、OSでの保存完了も推測しません。通常のダウンロード経路は`target=_blank`／`rel=noopener`でゲームのタブを置き換えない指定にしました。
- キャッシュ復帰後の再読み込みにも既存の更新可否判定を適用し、ゲーム・未破棄の動画・保存処理・編集が残る間は保留します。安全になった時点で再読み込みし、待機中に選ばれたゲームの起動要求も既存の継続処理で保持します。
- `recording-ui.cjs`はEdge／PC版WebKitで成功。iPhone・iPad・iPadOSのデスクトップUAを模擬し、共有シートの待機・成功・キャンセル・失敗、動画の保持、重複操作と更新の防止、ダウンロードへの意図しない切替がないことを確認しました。Edgeは実録画、Windows WebKitは録画APIの模擬です。
- `UPDATE_RESTORE_ONLY=1`の`update.cjs`はEdge／PC版WebKitで成功。実Service Workerと独自GBプログラムを使い、`pageshow.persisted`イベントを明示してゲームの保持・一時停止・再開、終了後もファイル処理がある間の再読み込み保留、完了後の再読み込みを確認しました。ゲーム保持の検査は通常の更新テストにも含めています。iPhone実機の保存シート・写真保存・メモリ負荷や、報告された操作の実機再現は未検証です。

## 0.3.28：PokemonStart更新先の固定条件を撤廃（2026-10-14）

- `start-rom-profile`：自作のThumb命令列で版の設定関数・最低対応セーブ判定を検査。関数の配置変更、未来の版、互換性境界の変更、曖昧な関数・異なるヘッダーの拒否を確認。ローカルの0.42.3／0.42.5 ROMも読み取り専用で照合し、どちらも最低対応版0.36.2を得た。ROM・利用者のセーブは変更・同梱していない。
- `start-save-update-range`：実アプリの更新画面・Worker・IndexedDBをEdge／WebKitで検査。0.35.0→0.42.5の変換、同じ境界を持つ将来版、0.40.0の無変換コピー、変換結果を読めない将来版の拒否、通常コピーによる迂回拒否を確認。両スロット・RTC・原本・更新前バックアップを検証。合成ROMをコアで実行しない。
- `start-save-compatibility`／`start-save-migration`：保存構造・暗号化・内部版・混在スロット・破損・中断・原本不変。新しいセーブを古い版として変換する操作を拒否。
- `start-save-ui`（Edge）：既存の変換・書き出し・互換コピー・不明版の確認・既存バックアップからの再選択・原子的保存の回帰検査。
- 変換後の0.42.5がまだゲーム内保存していない状態でも、次の更新では実セーブの中間版0.42.3を識別することをEdgeで確認。
- セーブ検証は合成データ。利用者の実セーブの進行やiPhone実機での今回の更新は未検証。解析可能な最低版条件は、将来の別種の保存構造・ゲーム内テーブル変更まで保証するものではない。


## 未公開：対応ソースZIPの生成とREADME・旧名の整理（2026-10-14）

- Web UIの対応ソースZIPをGitの管理対象から外し、検証・公開時に配布用フォルダー内で生成する方式へ変更。Git履歴は書き換えず、固定コアのソースアーカイブ・通知・ライセンス・公開ダウンロードURLは維持。
- `prepare-release.py`は手元の生成済みZIPをコピーせず、同じコミットのソースとワークフローから生成。配布一覧・レビュー記録・翻訳・オフラインマニフェストは自動承認・再生成しない。既存の全メンバー一致検査とアーカイブ内のROM・セーブ・認証情報検査を維持。
- `audit-content.py`の12テストが成功。ZIPのない取得直後からの生成、古いローカルZIPの除外、ライセンス・通知・ワークフローの同梱、開発出力とコアバイナリの除外、レビュー原本の不変、固定したファイル順と繰り返し生成の一致、生成後のソース変更・ZIP差し替えの拒否を隔離した合成ファイルで確認。
- 現在のアイコン説明・監査記録に残っていた旧名4か所をPalmoEMUへ修正。旧名のある更新メッセージ・ロック・通知キー、3DS開発設定、固定コアのビルド名、公開処理の排他グループ・出力マーカーは維持。過去の改名記録とコミットメッセージは変更しない。ゲーム実行・入力・セーブ処理の変更はない。
- ルートREADMEを概要・対応機種・基本操作・保存・更新・開発への入口に整理し、Web側READMEを機能別の詳細マニュアルに再構成。部分的な過去版の更新紹介は機能説明へ統合し、変更履歴は変更通知へ案内。コア登録、保存・バックアップ、撮影、フィルターなどの実装と照合して、古いNDSステート制限、バックアップ選択復元、クイックスタート、撮影操作、固定バージョンの記述を訂正。両README・公開手順・構成資料のローカルリンクと見出しへの参照63件を確認。
- 配布用フォルダーで`check-release.cjs`が成功。対応ソース全メンバーの一致、7,693ファイル／アーカイブ内項目と26アーカイブ、固定コアと対応ソースのハッシュ、通知・ライセンス・レビュー記録、オフライン対象、9言語、404個のローカルモジュール参照、インストール用アイコンを確認。実機iPhoneの新たな動作確認は行っていない。
- 今回はリポジトリの資料・生成処理の変更として登録し、アプリのバージョンと変更通知は変更しない。Pagesへの公開は行わず、新しいZIP生成方法は次回の通常公開時に使う。
- 旧セーブ変換のREADME表記を追加確認。`start-save-compatibility.js`と`start-rom-profile.js`では更新先ROM内の最低対応版を読み取って変換要否を決め、提供変換器の0.42.3形式を更新先が読めることを別途確認する。更新先ROMの固定と混同しない表現へ訂正した。`start-save-compatibility`と`start-rom-profile`の既存テストが成功し、最低対応版の境界・将来版の合成ROM・不明な判定処理の拒否を確認。実装と保存データは変更していない。

## 未公開：セーブ変換ツールの更新構成（2026-10-14）

- 提供エンジンと定義は `vendor/start-save-migrate/` に維持し、アプリ側の6モジュールを `src/start-save/` に集約。提供APIの入口、メタデータ読込み、対応レイアウトの条件を分離した。元の `engine.js`・`manifest.js` は変更前コミット53550feとバイト単位で一致する。現在のツール1.0.5・出力形式0.42.3を更新する変更ではない。
- 変換先の照合、対応版一覧、書き出す名前を提供定義／検証済み変換結果へ統一。未知のレイアウト・暗号化・版変数は拒否し、古いROMの確認済み互換性範囲を自動拡大しない。原本コピー、両スロット・RTC、保存先競合、更新前バックアップ、原子的保存と保存キーは維持する。
- `component.json` に作者・既存の許諾範囲、提供物と抽出ファイルのSHA-256を記録。新しい作者許諾や一般向けライセンスを推定しない。候補検査は候補JavaScriptを実行せず、API・構文・定義・ハッシュ・余分なファイルと版／出典の差分を確認する。検査通過は動作・完全互換性・公開許諾の承認ではない。抽出と意味のレビューは更新手順に明記した。
- `start-save-component.cjs`成功：次版を模した合成定義による表示用一覧・互換性判定への版の伝播、既存ROM範囲の維持、未知レイアウト／版順／API／ハッシュ不一致／余分なファイルの拒否、実行式入りmanifestの非実行、インストール済みファイルの不変を検査。
- `start-save-migration.cjs`・`start-save-compatibility.cjs`・`start-rom-profile.cjs`成功：段階変換、混在バンク、両スロット、RTC、原本不変、破損・不明版・中断の拒否、移動したROM判定処理を確認。合成データのみ使用し、利用者のROM・セーブは参照・変更していない。
- `start-save-ui.cjs`・`start-save-update-range.cjs`・`rom-update.cjs`は隔離Chromium（Edge）・PC版WebKitの両方で成功。実WorkerとIndexedDBによる変換・書き出し、互換セーブの無変換コピー、将来ROMの最低版条件、原本／バックアップ保持、保存先競合・ロールバック、ROM取り外し・再追加を確認。最初のChromium実行は全検査のPASS表示後にテスト用ブラウザの終了処理が停止したため、該当テストプロセスのみ停止した。再実行の3件は終了コード0で完了。ブラウザ共通コードは変更していない。実機iPhoneの確認とは区別する。
- モジュール参照410件と9言語の辞書・差し込み位置・変更通知の検査が成功。新しい翻訳文言・第三者依存物・コア・通信先は追加していない。公開前検査にコンポーネント検査を組み込み、オフラインマニフェスト・対応ソース・配布記録を更新。今回の構成整理ではアプリの版と変更通知を維持し、Pagesへの公開は行わない。

## 未公開：ソース全体の機能別整理（2026-10-14）

- src直下の87モジュールをcore・rendering・storage・library・skins・input・capture・link・updates・componentsへ移動。既存views・i18n・start-saveの分離を維持し、app.jsは連携の入口に残した。相対import、Worker、コア／画像／シェーダーの基底、Service Workerと手動更新の入口を更新。更新のURL範囲、ロック、保存キー、DBスキーマ、セーブ形式は変更していない。
- ROM取り込みとセーブ変換の一回限りのWorker呼出しをworkers/task.jsへ共通化。進捗、結果、取り込み件数付きエラー、通信／複製エラー、終了時のハンドラー解除をまとめた。継続的なセーブWorkerの直列化・遅延書込み遮断処理は変更していない。
- 通常import以外にWorker／importScripts／相対アセット／HTML入口と動的アセット基底を検査するcheck-modulesを追加。syntheticの欠損ファイル・パス逸脱・文字列誤検出を検査。診断は移動先の明示許可リストを使い、偽装した私的ファイル名を引き続き除外する。
- Node 23件、隔離Chromium（Edge）19件、PC版WebKit 19件の対象が成功。コアと変換、ROM／ZIP取り込み、セーブとバックアップ、スキン・入力・撮影、通信、更新・オフライン・9言語・診断・プライバシーを含む。初回のChromiumセーブ変換UIは検査後の終了で停止し、同じ状態を再現した。全検査と所有ブラウザのcleanupをawaitした後に終了コードを返す既存テスト群と同じ方式にして再実行し、正常終了を確認した。アプリ側に待機時間や終了回避は追加していない。
- WebKitのprivacyテストは、同名のGB／GBAからfirst()でGBを再起動していた。GBAのフィクスチャ名を別にして追加完了を待つよう修正し、両エンジンで成功。利用者のROM・セーブや公開通信サーバーを使用していない。
- 移動前後の比較で、既存ソースのパス以外の変更は上記Worker呼出しと診断許可リストだけと確認。固定コア・提供変換エンジン・原文対応ソース・シェーダーは不変。SOURCES.json、MPL通知、ライセンス監査とshader READMEのホスト側パスを更新し、著作権とライセンス原文は保持する。
- 構成説明とテスト案内を更新。対応ソースZIP・配布記録は通常の準備／検査手順で再生成する。アプリバージョンは0.3.28のまま、変更通知の追加とPages公開は行わない。実機iPhoneの検証ではない。

## 未公開：構成整理後のCI検査修正（2026-10-14）

- d8b5118のGitHub CI（run 38498546849）はChromium 1/3・WebKit 2/3のsystem-skins検査で失敗。テストが組み立てる動的importに旧src/mgba.js・src/retro.jsが残り、コア入力の観測準備で404になっていた。他の5ジョブと各ジョブの配布監査は成功している。前回のローカル61件にはこのテストが含まれておらず、全CIの成功確認が不足していた。
- テストの2つの読み込み先をsrc/core/配下の明示的なimportへ変更した。検査項目やアプリの動作は変更していない。テスト／スクリプトのほかのsrc動的参照も調べ、残る言語辞書の参照は移動対象ではないことを確認した。
- 修正後のsystem-skinsは隔離Chromium（Edge）・PC版WebKitで終了コード0。180通りのスキン配置、6機種の全ボタン・十字キー、縦横表示・入力解除・安全領域・機種ラベルを確認した。合成ROMのみを使用し、実機iPhoneの検証ではない。
- 対応ソース・配布一覧・レビュー記録を更新する。push後は同一コミットの全CI完了を確認する。アプリは0.3.28のまま、Pages公開は行わない。

## 0.3.29：バックアップ・早期保存・実行中の保護（2026-10-14）

- バックアップv2は旧v1の読込みを維持。選択したゲーム・最新セーブ限定・トレーナーカード・累計プレイ記録・ROM更新の関連と原本退避を対象とし、128 MiBを超える全体を番号付きファイルへ分割。読み出し計画はメタデータのみ、各パートは必要なレコードだけ取得する。復元前データは同じIndexedDBトランザクションで退避・更新し、失敗時は全体を取り消す。合成135 MiBとプロフィール・ROM更新・v1を含むbackup-enhancements、既存backup／backup-selectionはChromium（Edge）とPC版WebKitで成功。
- 独立レビューで見つかった、2要素の旧START版文字列、同じ分割セットの完了後／途中プレイ後の再復元、結合する履歴の96 MiB上限を修正し、回帰テストで確認。手動ステートや無関係のゲームは自動削除しない。
- mGBAの保存書込み収束を軽量ネイティブカウンターで観測。約1秒の安定待ち・最短5秒間隔・失敗時の再試行抑制により、ゲーム内セーブを先に永続化する。インポート・ステート復元・巻き戻し・リセットは世代を切り替える。2分のフォールバックと復旧ステートの周期、通信中の抑制、既存の保存所有権を維持。全ゲーム共通の「保存完了」通知ではなく、突然のOS終了を完全に防ぐ機能ではない。
- mgba-save-completionのネイティブGB/GBC/GBA・フレームカウンター巻戻し検査、実MGBACore→SaveProtection→IndexedDBのsave-completionと既存save-cadenceは両ブラウザで成功。save-safety／save-worker-fence、6 MiBセーブ・64 MiB ROM・大きなステート、GB通信・変更前バイナリとのセーブ／ステート互換性も成功。独立した2つの展開・ビルドからJS/WASMが一致した。
- runtime-toolsはWake Lockの拒否・未対応・保留リクエスト中の停止再開、任意計測・256件上限・停止時間除外・別コアの除外・ゲーム終了後の参照解放を検査。runtime-tools-browserはChromium／PC版WebKitで実コアの起動・描画計測・一時停止・終了・診断表示、390px幅、生成した全診断ソースパスと私的ファイル名の除外を検証。Wake Lock API自体はテスト用に置き換えており、実機OSの許可を検証したものではない。
- relay-settingsとupstream-watchのNode検査、relay-configの両ブラウザ、既存link-panelが成功。既存のデフォルトサーバーに加え、明示的に選んだWSSオリジンを設定。変更だけでは接続せず、接続中の変更・曖昧なURLを拒否する。上流の実メタデータ照合は更新候補4件・失敗0件、提供変換器は公開フィード未確認として手動確認を表示。候補ソースは取得・実行・採用していない。
- 対応ソースの監査／梱包12テスト成功。新しい検出workflowも対応ソースと公開検査のハッシュ照合へ追加した。
- テストは隔離したブラウザと合成ROM／セーブで実施。利用者のデータ・公開通信サーバーは使っていない。今回のiPhone実機、最大容量の実端末処理、長期ゲーム進行は未確認。Google連携は今回実装していない。

## 0.3.29 外部レビューの独立再確認（2026-10-14）

提示された旧版のレビューをそのまま採用せず、現行コードで発生条件を確認しました。

- メニューで一時停止した後の背景化で保存が省略される経路、および保存後の終了失敗時に閉じたコアを再度保存し得る経路を修正。終了前の保存失敗では動作中のコアを維持し、リソース終了段階へ進みません。
- 起動前にも保存履歴の検証・原本書き出し・復元へ到達できるようにしました。復元はゲームのロック、読み直し、トランザクション内のバイト比較、原本退避と置換の原子性、旧writerの無効化を行います。破損hashを更新して正常扱いする処理はありません。
- 一括バックアップの厳格な検証は維持します。新しいゲーム選択により正常なゲームだけを救出でき、破損記録は専用画面から原本として書き出せます。未知のコアや壊れた記録を黙って破棄して成功扱いにはしません。
- mGBA系と端末内通信の一時停止でAudioContextを休止します。自動再開とユーザー操作の競合はモックで確認し、Chromiumの実音声回帰も確認しています。デスクトップWebKitにはAudioContextがないため、iPhone実機のダッキングやゲームパッドのみの初回解錠の改善を実証したとは扱いません。
- CSPをwasm-unsafe-evalに限定。Chromium・デスクトップWebKitの実CSP下で、JavaScript文字列評価の拒否とWASMコンパイルの成功を確認しました。両ブラウザで複数コアとスキン互換性の回帰も成功しました。
- 録画の硬いメモリ上限で全チャンクを捨てる経路は、通常の上限手前の停止と区別されていることを確認。欠損コンテナを正常な動画として出力する変更は行いません。
- 自動storage.persist要求、AudioWorkletへの全面変更、Share Target、サーバー側の部屋番号変更は別の設計・実機/サーバー検証が必要な候補です。今回の不具合として断定せず、未実装とします。package全体のmodule形式変更は生成コード/既存CommonJSへの影響があるため行いません。

実機iPhoneの操作・OSの終了挙動・実ROM全般の互換性は自動テストとは別で、今回直接確認していません。

### 追加回帰の結果

`pause-exit` / `audio-lifecycle` / `save-rescue` はChromium・デスクトップWebKitで成功しました。メニュー保存が遅延している間に再開し、再び背景化する操作も別の保存として処理します。復旧テストでは通常の起動経路とステートからの起動経路の両方で、破損原本の完全一致、ロック解放、復旧画面の維持、履歴復元後の再起動を確認しています。

`update-safety` は両ブラウザで成功しました。旧版workerが新版のコア/vendorを古いキャッシュへ混入させないこと、手動install失敗が「最新」にならず再試行できること、11.2秒のactivate遅延でも準備済みページが解除されないこと、skipWaiting拒否時だけabortで戻れることを確認しました。部分取得済みの検証済みキャッシュはChromiumで再利用を確認。WebKit検査環境は失敗workerのキャッシュを残さないため、この場合は安全な再取得を確認しています。完了済みキャッシュをフレームごとに再ハッシュする処理はありません。

新しい配布にはバージョンごとのファイル整合性とworkerのビルド識別子が含まれます。change/cancelイベントが来ないファイル選択は、次のページ内操作で選択中フラグを解除します。単なるfocus復帰だけでファイル選択が終わったとは判断しません。

既存の `update.cjs` 全体もChromium・デスクトップWebKitで成功しました。取得失敗、複数タブの保護、更新の継続、ファイル選択取消イベントがない場合を含みます。最終の翻訳校正後に9言語・1,430文言とモジュール参照、生成済みオフライン対象の一致を確認し、プライバシーの実ブラウザ回帰も成功しました。

### CIで検出した検査用構成の追従漏れ

初回CI（38546838019）のlocalization-pipeline検査は、仮プロジェクトへ新設の診断ソース生成器をコピーしていなかったため失敗しました。テスト用のコピー対象・runtimeフォルダー・workerのビルド識別子を実際の開発構成に揃え、ローカルの全翻訳パイプライン検査は成功しました。既存の検査項目は維持し、アプリ本体は変更していません。公開には修正後の同じmainコミットでの全CI成功を改めて要求します。

同じ初回CIのstate-uiでは、メニューで追加された非同期保存と、削除操作の保存不変チェックの比較起点が競合しました。修正前のChromiumで再現し、実SaveProtection.queueを待機して不要なメニュー再表示を除去した後、Chromium/WebKitとも成功しました。保存内容・時刻・理由・復旧データの完全一致検査は維持しています。

WebKitのupdate-safetyでは更新後の画面とlocalStorage保持の検査後、controller.stateの通知待ちがCIで停止しました。ローカルでは未再現ですが、新しく取得したregistrationのactive状態と、active/controller双方からの新版バージョン応答、旧キャッシュの退役を確認する検査へ変更しました。状態確認を削除せず、11.2秒のactivation遅延や保存保持の検査も維持し、Chromium/WebKitとも成功しました。これらは検査側だけの変更で、アプリ本体の保存・更新コードは変更していません。

2回目CI（38549301096）のrecording-uiでは、録画停止パネルが見えた直後の準備中表示を、完了後の「中断」表示として検査していました。メニュー／背景化の2経路でaria-busy=falseを待つよう修正し、既存の一時停止・中断表示検査を維持しました。Chromium実録画とWebKitの録画モックは両方成功しています。録画本体のコード変更や固定秒数の待機追加はありません。

### Worker有効化完了前の画面遷移の修正

2回目CIでもWebKitのupdate-safetyが同じ箇所で停止したため、検査側だけの問題という判断を見直しました。activateを遅らせたローカル再現では、controllerchange直後に遷移すると、新ページのWorker状態がactivatingのまま残りました。Worker内部のclients.claimとactivate本体は完了しており、単に待機時間を増やす方法では解消しませんでした。

手動・自動更新とも、現在のcontrollerがactivatedになるまで旧ページを保持し、その後に再読み込みする共通処理へ変更しました。更新準備中の操作抑制と版のロックを維持し、Workerの置換では古いリスナーを外します。アプリに固定時間の待機や新しい設定は追加していません。

修正後のupdate-safetyと既存update.cjs全体は、ChromiumとPC版WebKitの両方で終了コード0です。意図的にactivationを保留し、500msの間に手動画面・自動更新の両タブが遷移しないこと、有効化後の状態・実行版の一致、旧キャッシュの退役、セーブ保持を確認しました。11.2秒の遅延、失敗からの再試行、オフライン復帰、ROM更新後の起動引き継ぎも維持しています。helperの有効化済み・controller未取得・redundant・置換・解除も検査しました。これはデスクトップWebKitでの再現で、過去の実機iPhoneの報告と同一原因だったとは断定しません。

## 0.3.29後の未公開修正：コア読込・バックアップ・起動音声・入力取得（2026-10-14）

公開済み0.3.29とは分けて、次回公開向けの4点を修正・検証した。今回はバージョンと公開中の変更通知を維持し、commit・pushだけを行う。Pages公開は実行しない。

- `core-load-failure.cjs`（新規）：実Service WorkerのSRI不一致から503を発生させ、mGBAのWasm、Retro・NDSのscript、jgenesisのmodule読込失敗を検出。実アプリで更新画面へのリンクと利用者操作による再読み込みを確認。失敗後のゲームロック解放、ROM・ゲーム内セーブ・履歴の不変と再起動を検証。通常のHTTP 503にも同じ回復手段を示し、不正ROMを更新失敗へ誤分類しない。強制リロードは追加していない。
- `backup-errors.cjs`（新規）：直接・準備・分割書き出し・取り込みのハッシュ不一致、未知コア、重複、準備後の変更でゲームを特定。同名かつIDの大部分が一致する場合も完全IDで識別する。名前は端末内のライブラリから読み、HTMLとして解釈せず画面へ表示。Error属性・診断へ名前/IDを入れない。原本不変、正常なゲームだけの選択書き出しも検証。
- `audio-activation.cjs` / `audio-startup.cjs`（新規）：実際のPlayクリックの同期処理でAudioContextを作成・resumeし、IndexedDBとコア読み込み後も同じ1個を引き継ぐ。更新待ち・キャンセル・起動失敗・終了の解放、音声拒否/保留と明示タップでの再試行、一時停止時の非表示を確認。実GBコアのセーブ内容、音声有効化前後のセーブ・履歴・復旧記録をバイト/ハッシュ比較。ボタン押下時のtransform競合も修正し、force clickを使わず検証。
- `ui-navigation.cjs`（新規）：ゲーム中・入力割当中・非表示中はUI側getGamepadsを呼ばない。復帰時に押しっぱなしを基準状態として消費し、誤決定・戻る・方向リピートを防ぐ。実GBコアのbeforeFrame取得とA入力の到達を確認し、メニューを開くとUI操作が再開する。非表示中にrAFが来ない場合とdestroy後の停止も検証。

上記5本と既存の `audio-lifecycle`、`backup`、`backup-selection`、`save-rescue`、`pause-exit`、`visibility`、`quick-start`、`game-navigation`、`input-controls`、`launch-continuation` はChromium/EdgeとWebKitで成功。既存 `pitch-audio` もChromiumで成功。合成ROMと新しい隔離ブラウザ保存領域を使い、利用者のROM・セーブ・ブラウザは変更していない。音声ポリシーの拒否/保留は制御可能な模擬AudioContextで確認したもので、実機iPhoneやゲームパッドだけでの音声解放を保証する結果ではない。

9言語・1435文言の検査、モジュール/資源リンク検査、差分検査に成功。新しい依存物・コアバイナリ・保存形式・クラウド通信・権利条件は追加していない。生成訳と新規コードをレビューし、配布一覧、対応ソースZIPの生成、オフラインマニフェストとレビュー記録を次回公開候補の内容へ揃える。

## 0.3.30：マップ切り替え・ROM読み込みメモリ（2026-10-15）

上記92f354eの未公開修正を取り込み、今回の変更と合わせて公開する候補。

- mGBAの既定ログがBIOS/DMA処理ごとにJavaScriptへ大量出力していた。合成ROMの30フレームで旧版6,645件を再現し、ネイティブ側で低優先度ログを抑止した。警告・エラーは各読み込み8件、致命的エラーは保持する。実ゲームの同一状態420フレーム比較では、CPUを1倍に固定して比較した旧版と修正版で映像・PCMハッシュが一致し、セーブ書き込み通知は0だった。平均フレーム処理はEdgeで約4.60→1.62ms、PC WebKitで約3.95→2.22ms。全ゲーム・実機iPhoneの性能を保証する測定ではない。私有のゲーム・セーブ・映像は配布物に含めない。
- 別の要因として、Celioの既定2倍CPUをブラウザ側が1倍に上書きしていた。拡張カートリッジのハードウェア署名から自動選択し、通常ROMは1倍、対象は2倍にする。ファイル名・ゲームバージョンには依存しない。明示した1/2/4/8倍、通信中の1倍制約と通信終了後の復元を保持する。利用者から開発版の同じマップ切り替えで「改善した」と回答あり。実機iPhoneでの修正後確認はまだない。
- MPLブリッジに所有権移譲付きROM読み込みを追加し、同じ64MiBのデータをWASM内で二重保持しない。合成64MiB ROMの読み込み後の線形メモリ容量は155.875→98.25MiB。これはWASMの確保容量であり、ブラウザ全体の常駐量ではない。終了で容量が縮まないこと自体はリークと判断しない。無効ROM・正常ROM・終了を繰り返して容量が増え続けず、旧コピーAPIと同じ描画になることを検査した。
- 既存の構造解析による拡張セーブ判定補正は、コンパイル済みコアの容量を確認して一時コピーに適用し、1回だけ読み込む。保存ROMとハッシュは不変。旧ブリッジへのフォールバック、不足/不明容量、類似コードの拒否、移動したコード、失敗時の解放、旧新ステート・6MiBセーブを検査した。新しい版・名前の固定条件は追加しない。
- 終了したアダプターのWASM参照を解放する。保留された音声resumeがアダプターを保持していても大きなヒープを残さず、遅れてコア初期化が完了しても再起動しない。終了は冪等。音声のサンプル、音量、倍速処理は今回変更していない。
- `mgba-memory`、`mgba-logging`、`mgba-save-completion`、`mgba-peripherals`、`gb-link-core`、0.3.29バイナリからの`core-upgrade`成功。PC WebKitの`audio-activation`、`mgba-compatibility`、`cartridge-options`、`gb-local-link`、`rom-import`成功。合成ROM・隔離ブラウザを使用。
- Chromium/Edgeでは`audio-activation`、`audio-startup`、`audio-lifecycle`、`core-load-failure`、`mgba-compatibility`、`cartridge-options`、`gb-local-link`、`rom-import`、`pause-exit`、`runtime-performance`、`multicore`、`link`、`module-links`、`i18n`成功。既存の音声モックにdisconnectがないケースも安全に終了するよう修正して再検証した。配布検査は9言語・1435文言、448モジュール参照、33資源リンク、7,794ファイル/アーカイブ項目を確認し、ROM/セーブ混入なし。
- ピン留めしたソースアーカイブの別展開・別ブリッジ/ビルドディレクトリで独立して2回ビルドし、JS/WASMが一致した。MPL改変ソース・手順・ハッシュを同梱し、保存形式、state互換ID、第三者アート、ライセンス、配信先は変更しない。

iPhone 15 Pro Maxで「追加時と起動時にメモリを確保できない」という報告は未再現。通常のROM追加WorkerはmGBAを生成しないため、両方を同一原因と断定しない。今回の負荷削減によって、その報告が完全に解消したとは扱わない。

### 自己監査による追加修正・公開保留（2026-10-15）

- 5be003cの変更も含め、所有権移譲、起動と終了、継承コア、CPU設定、ログ、保存互換性、公開手順を分担して再監査した。Fableの監査結果を確認し、必要な修正と再検証を終えるまでPagesへの公開は保留する。配布チェックの成功やレビュー記録のreadyは、この公開保留の解除を意味しない。
- 強制的にWASMのメモリ拡張を拒否すると、mGBAは16MiBの拡張RAMが未確保でも初期化成功を返していた。必要なGBA RAM・VRAM・音声バッファを確認し、不足時はROMを実行する前に終了・解放する。所有権移譲APIは不足を-1で返し、ブラウザは既存のメモリ不足メッセージを使う。旧コピーAPIの0/1契約は維持する。形式不正とメモリ不足を混同しない。
- `mgba-allocation`は修正前の成功誤判定を再現し、修正後は3回の失敗と終了、失敗後のCPU非実行、メモリ拡張を許可した再試行と描画を確認。`mgba-compatibility`はEdge・PC WebKitで-1の表示と所有権消費1回／呼出側二重解放なしを確認した。個々のVRAM／音声確保失敗を別々に注入した検査ではない。
- 終了処理の途中で例外が出ると、後続のネイティブ・音声解放に到達せず、二度目の終了も早期returnしていた。各解放を独立して実行し、参照を必ず外した後に最初の例外を返す。NDS・jgenesisの追加リソースにも同じ扱いを適用した。新規`core-teardown`は修正前の不具合を再現し、Edge・PC WebKitで各段階への例外注入、全解放、二重解放なしを確認。
- NDS・Retro・jgenesisは非同期初期化中に終了しても、後からコアを接続できた。初期化直後に中断を検出し、ROMを読み込まず終了する。遅延したfactoryで再現し、両ブラウザの`core-teardown`で確認。既存mGBAの中断保護を維持する。
- 追加修正後のネイティブ`mgba-memory`、`mgba-logging`、`mgba-save-completion`、`mgba-peripherals`、`gb-link-core`、公開0.3.29からの`core-upgrade`が成功。容量削減は155.875→98.25MiBで維持。`audio-activation`はEdge・PC WebKit、`audio-lifecycle`と`gb-local-link`はEdgeで成功した。
- 残存範囲：上流の小さい構造体などには今回のガードより前の未検査mallocがある。全OOM処理の修復や、報告されたiPhoneの完全解消は確認していない。公開対象外3DSにも既存の動画解放例外でWorker終了を飛ばし得る構造があり、今回の公開コア修正には含めていない。セーブの形式・原本・ハッシュ・保存先は変更しない。

### Fable監査（92f354e対象）と最新実装の照合（2026-10-15）

提供された監査の対象は92f354eで、5be003c・3be1848のメモリ／終了処理修正を含まない。以下は提供本文を現行ソースと照合した結果であり、Fableが最新版を承認したという記録ではない。

- 旧二重ROMコピーの指摘は妥当。現行はコンパイル済み容量の確認→一時ROMの構造補正→所有権移譲1回の順。指摘にある「補正前後でowned-loadを2回呼ぶ」変更ではない。旧ABIの2回読み込みは引き続きコピー式なので、呼出側の一時バッファを先に解放しない。原本不変・失敗時消費・旧ABI・移動した補正構造を回帰検査している。155.875→98.25MiBは合成64MiB ROMで実測した線形メモリ容量で、iPhoneの実常駐量ではない。
- `_malloc`が0のときの文言はWASM側の確保失敗を示すが、報告者の物理RAM不足や特定WebKit不具合まで確定しない。現行生成glueの拡張試行は1.2/1.1/1.05係数の3回で、毎回要求量以上を選ぶ。独立した4回目の「要求量ぴったり」試行はない。新guardは必要なコア初期化領域の未確保も同じメモリ不足メッセージで扱う。
- 通常の取り込み・ROM更新・提供セーブ変換はmGBAを生成しない。取り込みのRangeErrorには不正長などもあり、無条件にメモリ不足へ分類しない。既存診断のimport/startup区分と許可済みスタック位置で発生段階を確認する必要がある。報告者の追加時エラーは未再現。
- モジュール再利用は候補として残す。現在は終了時の参照を外してGC可能にする設計で、GC時刻自体は保証しない。常設プールは約100MiB級ヒープをライブラリ中も保持し、ネイティブ例外後の再利用禁止・GB同端末2台の所有者と選択・GBAの別インスタンス通信を含む設計が必要。一律singletonをそのまま採用しない。
- 保存検証`verify()`の2コピーは1回の独立スナップショットへ統合する。検証待ちで元recordが変更されても、検証した同じbytesを返す。通常保存の境界コピーは借用バッファとの分離契約が必要で、Workerへの単純transfer化は容量失敗後の同一セーブ再試行や返却結果をdetachし得るため維持する。保存形式・DB・世代フェンスは変更しない。
- 起動失敗中にネイティブcloseも例外になると、コア参照自体を解放できても起動画面とゲームロックが残ることを隔離ブラウザで再現。失敗時の各後始末を継続し、元の起動エラーを保持する。保存セッションの終了が失敗した場合には、未完了のフェンスやロックを強制解除しない。
- 180msを超える音声キューの破棄は無制限な予約を防ぐ処理。`playbackRate`を上げる案は音程維持済み出力の音程も変え、予約時刻との整合が必要なため今回は採用しない。音声サンプル、WSOLA、音量、再生速度、停止動作は維持し、既存の任意計測に超過破棄・サンプル数・先行時間・超過時リセットの集計だけを追加する。PCMやROM名を記録・送信しない。
- 音量の短い補間は操作時クリック低減の候補だが、連続した音質全般の改善やCPU負荷ゼロは未実証。AudioWorklet・ネイティブ再サンプリングも別の実測が必要。未保存の録画とBlob URLは明示的に閉じるまで保持する設計で、メモリ節約のために未保存動画を自動破棄しない。
- 参照された[WebKit 269937](https://bugs.webkit.org/show_bug.cgi?id=269937)は2024年の報告で、同年5月にGigacage拡大の272171へ統合されている。269777・221530もそこへ集約された旧報告であり、今回のiPhone症状の確定根拠や現行Safari共通の300MiB上限として扱わない。[Web Audio仕様](https://webaudio.github.io/web-audio-api/#dom-audiobuffersourcenode-playbackrate)も参照して音声提案の影響を区別した。

追加検証：`save-safety`は旧版で検証と返却データの不一致を再現し、修正後Edge・PC WebKitで元配列／record.bytes／record.hashの待機中変更、部分ビュー、旧配列、原本不変、破損拒否が成功。`core-load-failure`は旧版の画面／ロック残留を再現し、両ブラウザで元エラー保持、終了済みロックの解放、未解決フェンスの保持、終了再試行後の再起動と元ROM／セーブ／履歴の不変を確認した。Edgeの`save-rescue`、`launch-continuation`も成功。`runtime-tools`と両ブラウザの`runtime-tools-browser`で任意計測を確認。追加の音声計測は通常予約・超過・無効時・消音・一時停止・通信の選択コアを区別し、再生スケジュールは変えない。PC WebKitで実音声波形を検査できない場合は、制御時計による計測経路の検査と実波形の検査を区別する。

最終`pitch-audio`はEdgeの30波形ケースと両ブラウザの計測・UI検査に成功。PC WebKitはOfflineAudioContextがないため波形だけSKIPした。これで提供された旧版監査の照合と上記の必要な修正・対象回帰は完了した。公開前には、追加修正を含む同一コミットの全CI成功を改めて確認する。iPhone実機のメモリ障害の解消やFableによる最新版の承認を意味しない。

### Fableによる4613e19の再監査と最終補強（2026-10-15）

Fableから92f354e→4613e19の45ファイルを照合した再監査結果を受領した。ROM所有権、必須起動領域の確保失敗、保存検証、例外時の終了、ログとCPU／通信制約の整合を確認し、合成ROMの線形メモリ155.875→98.25MiBと`mgba-allocation`を独立実行で再現したとの報告。Emscriptenの再試行回数についても前回記述を訂正している。以下の低リスク2点をこちらで再現し、補強した。

- GBへの誤適用境界：64MiBの合成ROMに対象Thumb構造と拡張署名を残し、ネイティブがGBとして受理するヘッダーにすると、以前のJavaScript判定だけがGBA補正を選んだ。共有判定を固定版ネイティブのraw GBA入口条件へ揃え、先頭分岐命令とBIOS分岐表の除外も確認する。通常GBで自然に発生したという報告ではなく、意図的な境界入力での再現。元から対象外の署名欠損unfixed ROMを新たに対象へ含めない。
- 終了待ち通信の保持：通常終了はタイマー・イベントを解除するが、プラットフォームが閉鎖中socketや保留中のUSB処理を保持すると、`linkIO`の閉包も旧モジュールを保持し得た。モジュールを直接捕捉せず、終了で参照を外すアダプターを介して操作する。終了後のreadは0、write／mask／切断は無操作、再接続は既存エラーとし、遅延イベントも無効にする。通常終了後の恒久リークや、新ゲームへの誤操作が確認されたという意味ではない。

`core-teardown`の旧版RED→修正版Edge・PC WebKit PASSを確認。生存中の通信操作と終了後の旧export呼び出し0回、遅延イベント不配信を検証した。別のEdge診断では、socket callbackを保持したまま旧モジュールがGCされることを3回確認したが、GC時刻を本番の保証にはしない。`direct-link`は両ブラウザ、`gb-local-link`と参照版とのlegacy `room-link`相互運用はEdgeで成功した。modern relayを含む全体検査は最終コミットのCIで確認する。

別担当による読み取りレビューでも、固定ネイティブとの識別条件、live時のProxy選択、GB端末内通信の別API経路、閉鎖後の参照寿命に重大な指摘なし。ネイティブ再ビルド、通信プロトコル、セーブ形式、保存ROM、第三者資産の変更はない。Fable結果待ちの条件は満たされた。公開はこれら最終補強を含む同一コミットの全CI成功を条件とし、iPhone実機のメモリ不足解消は引き続き未確認として扱う。

`mgba-save-probe`は旧判定で新negativeが失敗し、修正版で成功。`mgba-compatibility`はEdge・PC WebKitとも、既存GBAの補正と移動した構造の補正を維持し、上記2種類のGB境界入力ではnative platform=GB、CPU自動1倍、一時ROM全体と保存原本のSHA-256不変を確認した。

### 0.3.31: 更新ダウンロードの再試行と自動復帰（2026-10-15）

「更新が多いと更新できませんでした／手動で更新になる」という報告を調査した。自動更新の60秒タイマーは「今は続ける」を表示するだけで、ダウンロードを中断しない。元実装では1ファイルのfetch失敗でinstall全体が失敗し、その後に正常な候補が取得されてもfailed状態が自動反映を止め続けていた。実端末の通信切断・ブラウザ内部の制限・容量不足のどれが最初の失敗を引き起こしたかは未確定。

- installと明示的なオフライン保存では、通信拒否・408・429・5xxの一時エラーを最大3試行、1秒／3秒の間隔で再取得する。fetchがSRI不一致とネットワーク失敗を区別しない場合もこの上限を適用する。応答として取得できた404等、Cache Storageの容量／書込エラーは再試行しない。通常プレイ中のfetchの挙動は変更しない。
- 取得成功済みの同一ビルドの検証済みキャッシュを利用し、完全に取得・検証した候補だけ切り替える。SRI、リダイレクト拒否、現在の版の保持は維持する。ブラウザ自身が失敗workerのキャッシュを保持することまでは保証しない。
- 接続復帰や次回の更新確認で正常な候補が届けば、プレイ・保存・編集・他タブなど既存の安全条件を満たしたときに自動反映へ戻る。「あとで」「今は続ける」は訪問中の延期として維持する。常時再試行ループやダウンロードの全体タイムアウトは追加しない。
- 新規`update-download`は元コードで失敗、修正版で成功。503／fetch拒否の再試行、回数と待機上限、未解決fetchにタイマーなし、SRI条件、404／容量エラーの非再試行、通常fetchの分離、検証済み部分キャッシュと旧版の保持を確認。
- 新規`update-recovery`は実Service Workerと隔離HTTPサーバーで検証。単発503と接続切断から失敗表示なしで自動更新し、永久失敗では旧版とIndexedDB内の保存sentinelを保持する。同一revision修復後の自動復帰、安全条件待ち、2種類の明示的延期もEdge・PC WebKitで成功した。元コードでは単発失敗とfailed状態の残留を別々に再現した。
- Edgeではサーバー応答を実時間61秒以上保留し、「ダウンロード中」のまま手動失敗へ移らず、応答後に自動反映することを確認。通常CIとPC WebKitでは表示補助タイマーだけ短縮する。実iPhoneの長時間ダウンロードを再現したという意味ではない。
- 既存`update-safety`は両ブラウザで成功。新しい再試行中にブラウザのsoft-updateが先行できるため、テスト用503の注入をrevision公開と同時にした。旧shellと新coreの混在拒否、再試行後の保存維持、遅いactivationの保護という期待値は変更していない。

変更は独自AGPLのWeb更新処理・回帰検査・説明と9言語の更新内容に限定する。ネイティブコア、第三者資産、ライセンス、ROM／セーブ／ステート形式、DB、通信プロトコル、権限と外部送信先は変更しない。公開前には、この修正を含む同一コミットの全CI成功を確認する。


追加の待機競合：既存の長い`update`回帰をPC WebKitで実行すると、取得済み候補・ページ1枚・入力／保存待ちなし・全probe／prepare応答成功でも、排他版ロックを取得できず待機が繰り返されることがあった。failed状態は通っていない。ページが共有ロックのcallbackをresolveした直後にreadyを通知し、LockManagerのrequest Promise完了を待っていなかった。ロックとpreparedのsnapshotを固定し、取消handler／timerを先に設定してから解放完了を待ち、同じ準備状態と候補がまだ有効なときだけreadyを返す。取消済みの古い待機はreadyを返さず、既存の再取得・取消処理を維持する。

実Web Locksの共有callback解放を250ms遅らせた隔離ブラウザ回帰では、修正前は10秒後も旧版で待機を繰り返し、修正後は正常に切り替わった。既存のバージョンロックを省略したり他タブの安全条件を緩和する修正ではない。

追加の`update-recovery`はEdge・PC WebKitで、250msの解放待ち、初回2.5秒の解放待ちによるprepare timeoutと取消、初回lease拒否を検査し、すべて成功した。期限切れ／拒否のケースでは共有leaseを再取得した後に更新が成功し、保存sentinelも不変だった。独立した差分レビューで、準備状態とleaseのsnapshot、取消後の古いready防止、拒否時の復旧を再確認した。
## 未公開: メモリ確保・取り込み失敗の診断強化（2026-10-15）

0.3.31 / `92268b6` を基準に、アプリのエラー文だけでは判定できなかった失敗箇所を記録する。実機での原因特定やメモリ不足の解消を意味しない。アプリの版と変更通知は据え置きで、公開前に更新する。

- `error.allocation` は許可した用途・理由、確保要求のバイト数、処理直前のWasm線形メモリ容量、ROMサイズ区分だけを保持する。ROM読み込み、セーブ・ステートの取り込み、チート名・コードを区別する。例外の名前・意味、入力バイト列、既存の確保／解放手順は維持する。
- `_malloc` の0返却と例外、`web_load_owned` の-1返却は別の理由とする。内部初期化のどの割り当てが失敗したかは取得できないため、後者の`requestedBytes`は`null`。ROM容量を失敗した内部割り当てのサイズとは扱わず、`memory.grow`失敗の原因も断定しない。容量を取得できなかった場合も0ではなく`null`とする。
- `error.importContext` は取り込みの処理段階とROMサイズ区分だけ。例外名は既存の記録を維持し、コア確保の失敗とは分ける。ZIPは中のROM容量を推測せず不明扱いとする。Worker・ROM・セーブ・ファイル名・生のエラーメッセージへの参照を診断へ残さない。
- 新規モジュールは元のWeb実装と同じAGPL-3.0-or-later。ネイティブコア、第三者素材、保存スキーマ、通信先、依存関係は変更なし。直近5件・記録オフ・削除・手動書き出しを維持し、保存済み診断も許可項目だけへ再検査する。

対象検証はChromium（Edge）／PC WebKitの両方で`diagnostics`、`mgba-compatibility`、`core-teardown`に成功。診断テストで0返却・例外・内部初期化失敗・取り込み失敗を注入し、確保前の容量の保持、入力原本、呼び出し元、例外の同一性、二重解放の防止、終了後も数値だけ残ること、不正な保存内容の除外、再読み込み・JSON書き出し・記録オフ、通信なしを確認した。

互換性検査は元ROMの同一性、6MiBセーブ、旧／新ステート、GB誤適用境界も確認。`worker-task`、`module-links`、`check-modules`、9言語の`check-i18n`も成功。iPhone実機は未確認。以前の監査で見つけた`update-recovery`の開始条件・終了処理の安定化は、この診断変更には含めていない。


## 未公開: 新しいセーブの旧ROMへの引き継ぎを拒否（2026-10-15）

0.3.31 / `92268b6` からの診断強化と同じ未公開変更。公開は保留し、コミット・pushだけを行う。版番号・変更通知は公開時にまとめて更新する。

- PokemonStartのセーブ内の検証済みバージョンが、識別できた更新先ROMより新しい場合を `downgrade` として拒否する。最低対応版の解析ができない場合も、ROM版が判明していれば逆方向と分かる。「未確認」の承認で通常コピー・変換へ進む経路を閉じた。
- 画面の変換／書き出しを無効にして理由を表示し、未確認チェックとコピー入口を出さない。保存直前に元セーブと実ROMを再検査し、Workerからの変換要求も拒否する。ファイル名・指定した元版で新しいセーブを古い版と偽っても、既存の内容照合で止める。
- 既存の旧版を開く機能や更新前バックアップ、通常のファイル取り込み、保存形式・コア・変換エンジンは変更しない。新旧が未特定の場合を版番号だけから推測しない。新版への通常コピー／変換と同版の検査を維持する。
- 拒否文言は既存のローカル翻訳生成経路で8言語へ生成し、用語を確認・修正した。9言語の登録漏れ・原文ハッシュ・差し込み位置の検査に成功。新たな依存関係・権限・通信先・第三者ファイルはない。

Chromium（Edge）／PC WebKitの `start-save-update-range` で、合成の0.46.0セーブから0.42.5／0.45.1への引き継ぎを画面・保存処理・Workerの3段階で拒否した。既存の更新先と未追加の更新先、強制的な承認フラグ、偽った元版も検査し、元／先のライブラリ・ROM・6MiBセーブと更新前バックアップがバイト単位で不変であることを確認。旧版→新版の変換、互換コピー、未知の新版形式拒否も同じテストで成功した。これは自作のROM命令・セーブによる検査で、PokemonStart v0.46.0実ROMの判定コードを解析・動作確認したものではない。

既存 `start-save-ui` は両ブラウザで成功し、旧セーブの変換／書き出し、正常な引き継ぎ、バックアップ利用、不一致／混在スロット拒否を維持。`start-save-compatibility`、`start-rom-profile`、`start-save-component`、`start-save-migration`、`worker-task`、`module-links`、`check-modules`、`check-i18n`も成功した。診断強化の `diagnostics` は両ブラウザで再実行し、記録オフ・安全なJSON書き出し・既存データ保持・外部送信なしを確認した。iPhone実機でのメモリ不足の原因特定・解消確認は未実施。

`start-save-update-range`はChromiumで全アサーション成功後にNodeの終了が残る場合があった。所有ブラウザと一時ファイルの後処理を完了してから、既存`start-save-ui`と同じ明示的な終了方法に統一した。アプリの保存処理やタイムアウト条件を変更するものではない。診断の追加変更を含む`mgba-compatibility`と`core-teardown`も両ブラウザで再実行して成功した。

## PokemonStart更新通知と0.47.1の互換性判定（未公開、2026-10-15）

0.3.31 / `0f3907a` からの未公開変更。コミット・pushまでを依頼され、Pages公開と公開版番号の変更は保留する。

- PokemonStartの公開Git treeを固定URLで取得し、数値順で配布版を比較する。ライブラリ／インポートの通知と、既存ROM更新への導線を追加した。通知用のファイル名照合を保存互換性の根拠にはしない。
- 既定の自動確認は非プレイ時に行い、1時間の結果保持、連打制限、失敗時の間隔、オフライン、通知を閉じる操作と停止設定を用意した。取得失敗を「最新」と判定しない。画面には必要な操作と短い案内だけを出し、キャッシュ等の説明はREADME／プライバシーへ移した。
- 新しい外部通信は固定の公開メタデータGETのみ。CSPとSWでパスを限定し、SWはCookie・認証情報・参照元・追加ヘッダーなしに要求を作り直す。POST・クエリ・別パス・パッチ取得は許可しない。ROM、PKS、セーブ、利用者の登録名やハッシュは送信しない。
- 提供されたPokemonStart v0.47.1 ROMを端末内で読み取り、従来のインライン比較が上下限の判定関数へ変わったために最低対応版が取得できなかったことを再現した。新しい呼び出し・符号なし比較・拒否分岐・合流先・版との上下限一致を検査し、最低0.36.2／上限0.47.1を取得する。未知または矛盾したコードでは引き続き停止する。バージョン名だけで許可しない。
- 0.40.0の有効なセーブは変換せずコピーする。対応できない更新先で承認チェックを出す誤誘導と、全無効ボタンに待機カーソルを表示していたCSSも修正した。保存形式・コア・提供変換エンジンは変更していない。

検証結果：

- Chromium（Edge）とPC WebKitの `start-updates-browser` が成功。通知、既存ROM更新との往復、停止・再開、再読み込み、閉じた通知、新版、通信失敗、オフライン、非プレイ条件、320/390/844pxで横あふれなしを確認。前後のIndexedDB全6ストアの内容一致を検査した。
- `start-save-update-range` が両ブラウザで成功。新しい上下限方式の合成ROMで0.40.0→0.47.1の両スロット・時計情報を含む無変換コピーと、0.35.0→0.47.1の必要な変換を検査した。原本・退避原本の一致、古いROMへの拒否、偽った承認／版情報の拒否も維持した。
- 既存 `start-save-ui`、`security-policy`、`privacy` が両ブラウザで成功。元セーブ保持、通常保存・ステート・書き出し、CSP、SW／HTTPの書き込み拒否に回帰なし。
- `start-updates`、`start-rom-profile`、`start-save-compatibility`、`start-save-component`、`update-download`、`module-links`、`check-modules` が成功。取得サイズ制限、メタデータ検査、同時確認・制限・再試行、未知の比較や上限不一致の拒否を確認した。
- 別の隔離ブラウザで実際のSW／CSP／GitHub CORSを通し、両ブラウザとも公開メタデータから0.47.1を取得した。ローカルのROM・セーブはこの通信に使用していない。
- 9言語の文言・プライバシー説明を確認して修正し、`check-i18n`とオフライン生成の整合性を確認した。

実ROMについては静的な判定処理の読み取りまで。利用者の実セーブの変更・iPhone実機での引き継ぎ・長期のゲーム進行確認は行っていない。ROM・パッチ・HTML展開ツールのコード・検証出力はGit／配布物へ含めない。PKSの組み込み許諾は今回の機能と分離し、未組み込みのままとする。


## 全翻訳の言語校正（未公開、2026-10-15）

`18522cb` の翻訳辞書と変更通知を日本語原文に照合し、英語、中国語（簡体字・繁体字）、韓国語、スペイン語、フランス語、ドイツ語、ブラジルポルトガル語を校正した。各辞書1,460項目と19版・69項目の変更通知を読み、計1,975の辞書項目と132の変更通知を修正した。用語・文意・UI文脈の機械支援によるレビューであり、人間の母語話者による校正やライセンスの公式訳としては扱わない。

- ゲーム内セーブ／ステート／バックアップ、取り込み／保存／復元、通信の部屋と相手、否定・対応可否、容量・件数を区別した。透明度は実装の値を確認し、不透明度を意味する誤訳を修正した。言語ごとの敬称と操作名を統一し、将来の生成に用いる用語集も更新した。
- 原文キーと順序、差し込み変数、単位、作者・ライセンス名を検査した。日本語の変更通知・版番号・日付は不変。アプリの保存処理、入力処理、DB、コア、ライセンス原文、通信先を変更していない。
- `i18n` と `languages` はChromium（Edge）・PC WebKitで成功。言語の初期選択、手動切り替え・再読み込み後の保持、設定・ダイアログ・変更通知・プライバシー・ライセンス・更新画面、320/390/844px幅、変数展開、Workerへの言語継承、辞書取得失敗時の復旧、利用者データ保持を確認した。
- `localization-pipeline` は成功。原文変更の検出、手修正の保持、全言語生成、原文ハッシュ・変数の検査、失敗時の原子性を確認。`build-offline` はモデルによる再生成なしで成功し、校正結果を維持した。`check-i18n` は日本語を含む9言語・各1,460項目・変更通知で成功。

実iPhoneでの表示および母語話者によるユーザビリティ評価は未実施。版番号は0.3.31のまま、コミット・pushまでとし、Pages公開は保留する。

追加の隔離表示確認では、PokemonStart更新通知を8言語・320/390/844pxでChromium／PC WebKitに表示し、新版の見出し、操作ボタン、横あふれなしを確認した。英語・中韓・欧州言語のスクリーンショットも確認した。初期の検証では起動完了前の状態投入と、Windows WebKitの複数コンテキストに対する合成ファイル取り込み待ちで失敗したため、更新完了案内の既読状態を設定し、隔離DBに合成のライブラリ情報を用意して表示を検証した。取り込み待ちの根本原因やiPhoneでの再現を確認したという意味ではなく、今回の校正にアプリ処理の変更は追加していない。

Git監査は79コミット・2,466のpath/blob組・652の作業ツリー候補をネストしたアーカイブ込みで確認して成功した。作業用の校正スクリプト・表示確認用データ・画像は配布物へ含めない。

## 0.3.32: 起動時の音声維持と操作による再試行（2026-10-16）

公開版iPhoneで、初回のROM追加後に起動すると無音、ゲームメニューの開閉で音が出るという報告を受けた。Playの操作内で開始した音声を初期化途中のセーブ復元待ちでsuspendし、非同期処理後にresumeする経路と、通常入力が保留中のresumeを共有して再試行しない経路を確認した。実機の音声状態・OS側の原因までは取得していない。

- 復元中はエミュレーション・入力・予約サンプルを止め、表示中の初期化だけ準備済み音声セッションを維持する。MGBACoreの継承コア、NDS、開発用3DSへ反映。通常のメニュー・背景・通信・終了時のsuspendを維持する。
- 動作中の画面への実際のpointerup／keydownは保留・拒否状態の音声を再試行できる。合成入力・キー連打・ミュート・非表示・起動中・終了中・ダイアログを除外し、専用の音声有効化ボタンとの二重再試行を防ぐ。ポーリングや常時再試行は追加しない。
- 制御した音声再開条件で修正前のセーブなし／あり両方に初回無音→実クリックによるメニュー閉鎖で復帰を再現。修正後のaudio-startup全5ケースはEdge・PC WebKitで成功。通常メニュー、実タップでの保留解除、合成入力拒否、専用ボタン、同一contextの解放、セーブhash不変を確認した。
- audio-lifecycleとaudio-activationは両ブラウザで成功。startup-input、pause-exit、core-load-failureはEdgeで成功。独立した差分レビューで通常停止と入力伝播を確認。自作GB音声プログラムの実Web Audio出力はEdgeで非ゼロ振幅を確認し、起動時のresume→suspend→resumeがresumeだけになった。
- PC WebKitは実AudioContextがない環境の制御ダブルであり、iPhone実音声の確認ではない。Safari全般でsuspendが許可を失わせるという断定や、全端末での解消を保証しない。

公開直前に別PCの0f3907a・18522cb・d48402fを取得し、診断・セーブ逆方向引き継ぎ防止・PokemonStart更新通知と新しい互換性判定・翻訳校正を保持したまま統合した。上の「未公開／公開保留」は当時の記録で、2026-10-16の利用者による公開依頼により、この版へまとめて公開する。今回の音声差分はその固定メタデータ通信へ変更を加えず、ROM・セーブ・ステート・DB形式、ネイティブコア、第三者ライセンスも変更しない。公開には統合コミットの全CI成功を必要とする。


## 0.3.32追記: セーブ変換ツール0.48.0版の統合（2026-10-16）

公開をいったん保留した後、利用者から更新ツールの組み込み・不具合修正・音声修正と合わせた公開の依頼を受けた。提供HTML1.0.8を実行せずにJSON抽出して旧1.0.5と比較した。埋め込みENGINEはMANIFESTを除いて同一で、版定義だけ58件から70件へ追加。0.48.0定義は技1006・道具869だが、検査には旧PROFILE上限1004・858が残っていた。移行元の定義ごとの上限へ修正し、新IDを許可しつつ旧版と範囲外の検査を維持した。

- 現行の変換専用ESMへ数値定義だけを取り込み、既存の旧バンク検証・暗号化・チェックサム・両スロット・RTC・原本保持を維持。版の省略表記も定義から正規化する。
- 提供ツールの0.42.6以降は保存stamp更新だけで、新しい再開補正を実装していない。手元の0.44.0 ROMを読取り専用で確認し、再開処理0x090E17E4が保存stampにより補正を分岐すること、0.42.5なら実行され0.44.0/0.48.0stampなら省略されることを確認した。ROMは実行・変更していない。
- 出力の上限を最新版番号だけで決めず、再開補正の定義を持ち、実際の更新先ROMの最低対応版〜現行版に収まる中間出力を選ぶ。現行定義の最大は0.42.5。互換な新しいセーブは無変換で保持し、未知の最低対応版や中間出力を受け入れないROMでは変換を停止する。Worker、ROM更新の最終保存、結果のstamp検査、via記録へ同じ出力を伝える。
- 0.42.5/0.44.0の実ROMで、再開位置の有効判定がbankだけでなくbank/mapの16bitを検査することも確認し、提供コードの判定漏れを修正。合成データでbank=0/map非ゼロ/x=y=0のケースを検証する。
- 0.48.0のROM実行や長期進行、利用者セーブの変換、iPhone実機での今回の動作は検証していない。提供元のsaveSampleTestedは作者の記録であり、こちらの実動作結果には数えない。0.48.0定義の追加を理由に、未知のゲーム形式を無条件に許可しない。

音声修正はaudio-startup（各5ケース）・audio-lifecycle・audio-activationの計6実行をEdge/PC WebKitで再確認し成功した。通常のROM更新はrom-updateを両ブラウザで確認し、原子的保存・原本/バックアップ・占有/競合/古い計画の拒否を確認した。セーブ変換の追加回帰と公開前CIの結果は下記に記録する。


追加回帰結果: start-save-component・start-save-migration・start-save-compatibility・start-rom-profileは全て成功。start-save-ui・start-save-update-rangeはEdge/PC WebKitの両方で成功。旧0.42.3向け20段階、0.48.0向け0.42.5中間出力22段階、両スロット・未選択スロット・RTC・原本・バックアップ不変、新しい技1005/持ち物868の許可と1006/869の拒否、旧版の上限保持、キャンセル・破損・未知の互換性・ダウングレード拒否を確認した。bank=0/map=9/x=y=0は旧述語で補正漏れ、修正後に補正されるRED/GREENを独立した合成データで確認した。

最終レビューで、推測された移行元を手動訂正しても初回のtargetReadyが残りボタンが無効になるケースを発見し、分類後のUI可否を再計算するよう修正。ファイル名から0.48と誤推定された未刻印0.35セーブを正しく選び直す→変換・保存まで、両ブラウザで通過した。合成ROMの実行は0回、利用者データの外部送信は行わない。独立レビューの指摘解消を確認済み。公開前にはこの統合コミットで全7ジョブのCI成功と配布内容の検査を必要とする。


## 0.3.33: PokemonStart 0.48.0の互換範囲の読取り修正（2026-10-16）

前版の0.48.0回帰は合成ROMの上限定数をliteral命令だけで作っており、実際のコンパイラ出力を再現できていなかった。利用者提供の0.48.0（SHA256 a6d133d0efc28254a8e575bbcf08cd32741f4bbe862985e6101f92b441417ffb、CRC32 2280790316）を読み取り専用で調べ、旧実装のversion=0.48.0 / minimumSaveVersion=nullを再現した。ファイルを変更・公開物へ同梱していない。

範囲判定は下限の除外値0x2401をliteralで取得するが、上限0x3000を同一レジスタのMOVSとLSLSで構成している。比較・戻り値・Continueを無効化する経路を独立レビューでも確認し、受理範囲は0.36.2～0.48.0であることを確認した。範囲述語の定数読取りにこの等価な表現を追加し、レジスタ・後続の符号なし比較・戻り値・メニュー制御経路・唯一性の検証を維持する。バージョン番号やCRCで結果を例外指定せず、確認チェックによる検査回避も追加しない。

実0.48.0で修正前の失敗と修正後の最低対応版0.36.2を確認。実0.42.3・0.42.5・0.44.0の判定結果と全入力ファイルのハッシュ不変も確認した。実0.48.0から得た互換範囲に対する合成0.35セーブの変換は0.42.5中間出力を維持し、両スロットと原本保持を確認する。ゲーム側の再開補正を飛ばす0.48stampへの強制書換えは行わない。互換な0.42.5は無変換、新しい0.49セーブは逆方向更新拒否となる。

命令列はテスト用に独自作成した等価なfixtureで回帰検証する。レジスタ違い・不一致の上限・比較やreturn変更・矛盾した下限・範囲外の値では許可しない。Edge/PC WebKitのROM選択→Worker判定→変換または無変換コピー→原子的保存で、旧版・バックアップ・両スロット・RTCの保持を確認する。未知条件や既知の非互換、ダウングレードに同意だけで進めないことも維持する。

ネイティブコア、変換エンジン、第三者素材・ライセンス、DB・セーブ形式、通信先は変更しない。利用者ROMの実行、実セーブの変更、iPhone実機の操作はこの修正検証に含めない。公開は当該コミットの全CI成功後に行う。


## 翻訳の差分校正手順と0.3.32／0.3.33の再確認（未公開、2026-10-16）

基準は `7f24231`。前回校正済みの `d48402f` からの全差分を確認し、各言語1,460項目の辞書と既存変更通知が維持されていることを確認した。新しい変更通知6項目×8言語を音声開始・タップ再試行、変換ツール、実ROMの互換性判定、旧ROMへの引き継ぎ拒否、診断の変更に照合して校正し、33項目を修正した。日本語の原文・版・日付、保存処理・入力処理・コア・第三者原文は変更していない。

- `AGENTS.md` と翻訳・生成・公開手順に、自動翻訳を下書きとし、担当エージェントが全言語の差分を校正してから検証・コミットへ進む条件を記載した。処理や表示場所が変わった既存文言も対象とし、CIや生成ハッシュを文意の校正済み証明とは扱わない。
- `build-offline` は翻訳モデルの再実行なしで成功し、手修正を保持した。`check-i18n` は9言語・各1,460項目・変更通知・変数の検査に成功。校正のために生成状態や原文ハッシュを書き換えていない。
- `release-notice` はChromium（Edge）／PC WebKitで成功。更新時の案内、既読・言語変更、全9言語、縦横表示、詳細リンク、オフライン、複数タブ、プレイ中の割り込み防止、既存の合成ROM・セーブ等の不変を確認した。
- 追加の隔離表示確認で、0.3.32／0.3.33の全48翻訳文が修正済みJSONと完全一致することを両ブラウザで確認した。320/390/844pxで横あふれとページエラーなし。変更通知と更新完了ダイアログのスクリーンショットも確認した。検証データ・スクリプト・画像は配布物に含めない。

これはエージェントによる言語校正とPCブラウザ検査であり、人間の母語話者や実iPhoneによる確認ではない。版番号は0.3.33のまま、コミット・pushまでとし、Pages公開は保留する。


## 2026-10-16: 0.3.33の独立再点検（未公開）

基準コミットは91a797ce63563de65ee5114732bc604aec8b3218。保存・ROM更新/変換、アプリ更新・取り込み、音声・入力を独立して調査し、次の4件を再現して修正した。利用者のROM・セーブ・既存ブラウザーの保存領域は検証に使わず、隔離コンテキストと自作の合成データを使用した。

- 起動時のメタデータ保存を待つ間、ミュート/低音量が未適用で既定0.7のゲインが使われる。音量をコア作成直後、音声の有効化/ROMロードより前に設定。audio-startupの自作GB音源・制御したAudioContextで修正前の非零PCM/誤ゲインを確認し、両ブラウザで全7ケース成功。実iPhoneの音声許可を証明するテストではない。
- オフラインで開いたPokemonStart更新画面が、オンライン復帰後もオフライン表示/確認ボタン無効のままになる。接続変更で状態を描画し直し、当該ダイアログを開いた状態も通常確認の対象へ含める。プレイ中・自動確認オフ・再試行間隔の制約は維持。start-updates-browserは両ブラウザで修正前失敗・修正後成功、start-updatesも成功。
- 取り外し済みの登録済みSTART更新先に、正しいROMを選んでも未対応判定になる。選択ファイルの検証済み情報を使用し、変換成功後の適用直前に同一ハッシュのROMだけを再追加する。選択/変換セーブの書き出し/古い検査結果の拒否では変更しない。start-save-uiは両ブラウザで全件成功。最終のセーブ書込みは既存applySaveの検査/履歴保護へ渡す。
- プレイ中のセーブ読込みでDBへの保存が失敗すると、CPUは旧状態・RAMだけ新セーブになっていた。実IndexedDBのQuotaExceededError注入で修正前を再現。読込み前の状態を揮発メモリーへ退避し、コアのrestore/resetまたは確定した保存失敗では元へ戻す。保存結果不明、または復元自体の失敗時は再保存せず終了する。save-applyは両ブラウザで原本/履歴不変、部分復元失敗、reset失敗、保存済みだが応答喪失を模擬した結果不明、復元失敗時の終了/排他解除まで成功。multicoreも両ブラウザでjgenesis5機種・VBA-Next・melonDSのsave/reset/失敗時原本保持を確認した。

周辺の再検証はChromium（Edge）・PC WebKitでrom-update、save-safety、save-import-recovery、backup-errors、save-rescue、update-safety、touch-recovery、player-gestures、save-worker-fence、save-byte-comparison、security-policy、audio-lifecycle、pause-exit、ui-navigationが成功した。Node系はmodule-links、worker-task、start-save-component、start-save-migration、start-save-compatibility、start-rom-profile、mgba-allocation、mgba-memory、update-downloadが成功。メモリ値はWASM線形メモリーの合成条件であり、端末全体の使用量や実iPhoneの問題解消を示さない。

UI原文・翻訳辞書・変更通知・版番号、既存の保存形式・DBスキーマ・第三者ライセンス・通信先を変更していない。新しいapply-saveモジュールも対応ソース/オフライン配布/診断パス一覧へ含める。実iPhone/Android、長時間の実ROMプレイ、全ての商用ゲームの互換性は今回の確認範囲外。コミット・push・Pages公開は今回の点検では実施しない。


更新回復テストの補足: update-recoveryの最初の全9ケースは全アサーション通過後に実行プロセスが残った。別実行では初期確認とテスト内の版切替が競合し、更新候補待ちで失敗した。製品コードの更新不具合と混同せず、初回update完了/pending=0/installing・waitingなしを待ってから新版を用意するfixtureへ修正し、ブラウザー/HTTPサーバー終了後に成功・失敗の終了コードを返す。修正後はChromium/PC WebKitの全9ケースが成功し、どちらも終了コード0。通常の更新・保存ロック・延期・通信失敗の回復処理は変更していない。

最終のbuild-offlineは新規翻訳生成なしで366ファイル/59.5 MiBを生成。check-i18nは9言語・各1,460項目・変更通知、check-modulesは463 import/33 resource-worker link/7 asset base、module-linksは成功した。Git内容監査は84コミット・2,565 path/blob組・654作業ツリー候補をネストしたアーカイブ込みで検査し成功。配布内容・対応ソースZIPとレビュー記録を更新し、check-releaseで一致を確認した（7,814項目・26アーカイブ、対応ソース・全言語・CSP・レビュー記録）。今回の記録はコード/配布物の確認であり、追加の法的許諾を取得したことや実機検証済みであることを意味しない。


## 2026-10-16 local START maintenance and update-check recovery (unpublished)

- Independently checked the official PokemonStart repository at 2cf8e7e5dd3142834e894af0c2d76f0ba8f456d4. Its tracked files are README, changelog and the 0.49.0 PKS; no game source or numeric save-ID table is published there. No incompatibility notice was found, but absence of a notice is not compatibility proof.
- Read-only inspection of the locally supplied 64MiB 0.49.0 ROM returned version 0.49.0 and minimumSaveVersion 0.36.2 with the unchanged native reader. Separate Thumb inspection checked the lower/upper predicates, Continue rejection branches and version writer. File hashes before/after matched. No user ROM/save entered the repo, browser tests or network requests. New-ID limits, actual save/reload and iPhone gameplay remain unverified; see scripts/start-save-migrate/ROM_REVIEW.md.
- Separated the existing migration-only extraction template, named author-derived local modifications and original build/check tooling. The generated engine differs from the previous runtime only by a generated-file comment; supplied 1.0.8 manifest and executable behavior remain unchanged. Source/definition hash pins and required unique anchors make replacement/rebase an explicit review step.
- start-save-component, start-save-migration, start-save-compatibility, start-rom-profile, start-updates and module-links passed. Coverage includes reproduction, changed template/definitions, malformed or missing patches, unknown compatibility rules and rejection of downgrade transfers.
- start-save-update-range passed in isolated Chromium (Edge) and desktop WebKit. Synthetic 0.49.0 destinations exercise unchanged compatible copies, required older conversions, originals/backups, both slots and RTC. This does not use the supplied actual ROM for gameplay tests.
- Reproduced the update failure using public metadata only: anonymous API returned 403, fixed official raw README returned 200 and identified 0.49.0. The new fallback retains API cooldown, migrates old failed-check cooldown state and validates matching title/PKS versions without fetching the PKS. Stale or ambiguous fallback metadata is rejected.
- start-updates-browser passed in isolated Chromium and desktop WebKit: 403 fallback, old failed state recovery, notification display, unchanged synthetic library/save/state records and bounded responsive layouts. Node SW request checks reject alternate paths, query/fragment additions and writes for both allowed metadata endpoints. Both engines also passed security-policy: JavaScript string evaluation remains blocked, WebAssembly remains permitted.
- Existing Japanese and eight translated result/error messages were reviewed against the fallback behavior; no new UI strings, translation catalogue edits or app release-note text were introduced. No native core, storage schema, user save migration, third-party license change or PKS integration was made.
- Local working tree only. No version increment, commit, push or publication is performed for this follow-up. Physical iPhone/Android checks remain separate from desktop WebKit/Chromium tests.


## 0.3.34: 0.49.0提供定義と別PC修正の統合（2026-10-16）

別PCのd7e6f68をfast-forwardで取り込み、こちらのテスト差分は退避・復元して両方の回帰を保持した。前節の音量・セーブ保護・取り外し済みROM再指定・配布情報再確認の修正も今回の変更通知に含める。元の利用者データや既存ブラウザの保存領域は変更していない。

提供HTMLのSHA256はdffa63e76abf9f9bac865e24643139bd09f8ef3927a26a0dc37b5bf0be7df795。静的なJSON抽出で、1.0.8から1.0.9への変更が0.49.0定義とPROFILEデータであり、PROFILE/MANIFESTを除いた処理は同一と確認した。既存70版とnativeCompatibility、保持するcharMap/boxPointersも同一。新定義は種族1506・技1006・道具869、v23/50箱/SaveCrypt、stamp0x3100。素材や編集用データは取り込まず数値定義だけを追加した。作者・PokemonStart開発者のクレジットと既存の限定許諾記録を保持する。

別PCで分離したテンプレートと5つのPalmoEMU補正を個別に確認して維持し、定義の固定ハッシュのみを更新した。生成されたengine.jsはd7e6f68からbyte不変。0.42.5までの確認済み中間変換、互換な保存の無変換コピー、未知条件と逆方向更新の拒否は変えない。README取得の固定通信先と監査文書の記載の不一致も修正した。

- Nodeのstart-save-component、start-save-migration、start-save-compatibility、start-rom-profile、start-updates、check-modulesが成功。候補/改ざん/生成再現性、種族1505の受理と1506の拒否、技/道具上限、古い版の上限維持、両スロット・16byte RTC・原本保持を確認した。
- Edge/PC WebKitのstart-save-update-rangeとstart-save-uiが成功。合成0.49 ROMへの0.35変換、0.40/0.48コピー、0.49から0.48へのUI/Worker/commit拒否、原本/更新前バックアップと両スロット/RTC保持を確認した。取り外し済みROM再追加の別PC回帰も保持して成功した。
- 8言語の新規変更通知40項目を独立校正。build-offline/check-i18nで9言語・各1460項目と変更通知の整合を確認。release-noticeはEdge/PC WebKitで成功し、全言語、初回/更新/再表示、詳細、オフライン、隠れたタブや作業中の延期、複数タブ、既存の合成ユーザーデータ不変を検査した。生成経路はLOCALIZATION_REVIEW.mdに記録した。 実0.3.34の通知上位3件と変更履歴の全40訳が校正済みJSONに一致すること、全9言語・320/390/844pxで横あふれ・ページエラー・外部通信がないことを両ブラウザで確認し、スクリーンショットも確認した。

このチェックアウトには実0.49 ROMと実セーブがないため、その実行・再保存は今回の検証に含めない。別PCの読み取り専用のROM互換範囲の記録はROM_REVIEW.mdを参照し、実プレイ検証と混同しない。iPhone/Android実機も未検証。ROM・セーブ・HTML原本・名前/画像等のPROFILE素材は配布物へ追加しない。公開はこの変更を含む同一コミットの全CI成功後に行う。


## 2026-10-16 CI fixture follow-up (publication held)

The full CI run for d7e6f680a1d472e558af719684add456927ed86f exposed a missing prerequisite in localization-pipeline: its disposable development application copied build-offline.cjs but omitted the newly required scripts/start-save-migrate/build.mjs and its pinned source/definitions. This failed before translation started (MODULE_NOT_FOUND), rather than identifying a save/runtime or translation-content defect. The fixture now copies the real migration source/check and distributed component directories, preserving the production validation instead of stubbing or bypassing it.

The corrected localization-pipeline passes locally, including actual development startup, unchanged translations, all eight language outputs after authored UI/release-note edits, local-only model routing, malformed provider responses and atomic failures. Only the test fixture and its distribution/source review records change; no UI wording, locale catalogue, runtime behavior, save data, native core, endpoint or license change is introduced. Publication remains held; this follow-up is for commit/push and CI verification.

## 2026-10-16 update asset reuse (local, unpublished)

Baseline is 7596bf18d90938ac665ffebe7b2e6e9f31fb2cb4 (0.3.34). Independently checked the supplied design review against the worker, coordinator and manifest generator. Version-isolated caches, fetch SRI and existing page/version leases remain. No game database, save format, core binary, third-party asset, permission or network endpoint changes are introduced.

- Reuse rehashes actual decoded response bodies against the new manifest; metadata alone never authorizes executable bytes. New per-cache metadata records the manifest, active/full state and predecessors. Legacy migration conservatively covers the full set, but copies verified matches without network retrieval. Fully offline installations stay complete. Other updates cover shell, previously cached assets and changed/new optional assets, preserving unchanged unused assets as on-demand. The additional changed-asset set closes the install-snapshot race for offline availability after activation; it does not make changed server files usable by an old worker.
- Natural activation and coordinator-driven activation share network-free late-asset reconciliation, claim and predecessor-only retirement. Quota during carry-over keeps verified fallback caches, with idempotent retirement on a subsequent app-version handshake. A newer candidate and unrelated caches are not deleted. A failed install leaves the old active version and synthetic save bytes intact.
- Actual install QuotaExceededError is recorded separately from download failure, with a bounded 30-minute retry delay and an explicit manual retry. A later network failure clears the prior quota explanation. Storage estimates are optional diagnostic metadata, not proof that a safe deletion or reservation is possible. If metadata itself cannot be persisted, backoff cannot be guaranteed. Old and new app resources can temporarily occupy storage together; user ROMs/saves are never evicted by this logic.
- Reproduced failed-install retry loss in desktop WebKit when copied entries were only matched/re-put. Recommitting the verified independent body with delete/put fixes the regression; only candidate entries are replaced, not the active cache. This observation does not establish the internal WebKit cause. Gzip-encoded cached assets also survive copying with correct decoded bytes and transport headers removed.

Validation completed on isolated Chromium (Edge) and desktop WebKit: update-delta, update-safety, update-recovery and the full update suite. Cases cover corruption, transient failure/retry, held transfers with numeric progress, legacy migration, fully offline preservation, late old-cache additions, natural offline activation, quota fallback/cleanup, explicit retry, subsequent network failure, newer-candidate preservation and unchanged IndexedDB sentinel save bytes. Existing update tests additionally cover playing/paused/other tabs, settings and file-pickers, async operations, stale HTML, superseded candidates, delayed activation, deferred updates, queued preferences and release-change notices. The update-delta suite is registered in the normal Chromium and WebKit CI selections. Node update-download, module-links, check-modules and check-i18n pass. No user's browser profile, ROM or save was used.

An isolated loopback HTTP measurement used the actual baseline distribution fully cached and the working implementation at build 27508f24dafea085. The complete app-file set was 62,433,431 bytes (59.5 MiB). The worker reused 359 of 367 planned assets and downloaded eight. Counted HTTP response bodies, including worker/manifest checking, were 248,277 bytes (about 0.24 MiB); the app-asset subset was 169,909 bytes. The baseline manifest build was 179a6bdec25b40f7. Both browser engines produced these byte counts. This is not a measurement of production compressed traffic, HTTP headers, partial user caches or iPhone hardware, and it does not promise a particular update duration. Later documentation/inventory edits change the build and a small number of text bytes. Screenshots and measurement fixtures stay in ignored work output, not the distribution.

The real locale catalogues, progress formatter and stylesheet were checked in all nine languages at 320×568 and 844×390 for progress and storage-failure/manual-update/later states, with screenshot inspection. Actual automatic/manual flows also passed the update suites. Existing translations were proofread for this context; no new UI/release-note text was generated. See LOCALIZATION_REVIEW.md.

Physical iPhone hashing latency, memory pressure and actual network savings remain unmeasured. An old worker requesting a changed, never-cached core after deployment still rejects new bytes with SRI/503 and requires an app update. No immutable old binaries or additional corresponding-source releases are added. The first migration cannot determine the old cache's completeness and uses the conservative full target; an installation made full by migration continues to preserve full offline coverage. Old-page progress support is likewise not retroactive. Version remains 0.3.34 for this uncommitted local work; commit, push and publication are not performed in this optimization task.


## 2026-10-16 保存画面・読み込み量・UIの統合見直し（未公開）

基準は7596bf1（0.3.34）。Claudeの公開版調査とローカル調査を実コードで照合し、再現した問題と操作上の重複をまとめて修正した。iPhoneのメモリ不足原因を特定・解消したという判定ではない。利用者のROM・セーブ・ブラウザープロファイルは変更せず、隔離したテスト用DBと合成データを使った。

- ステート一覧は本体を全件保持せず、画像・日時・容量等の索引だけを読む。既存coverCatalogsの予約領域へ派生情報を置き、セーブ本体と同じトランザクションで更新する。DB版、保存キー、バイナリ形式は変えない。旧データはキーだけを照合し、不足した索引だけ初回に補う。読み込み・書き出しの直前に選んだ本体の世代とハッシュを再検査する。旧タブの同じキーへの上書きは一覧に即時反映されない場合があるが、古い選択を無検査で適用しない。
- 画面終了時にDOM、イベント、選択とバックアップ検査プランを解放する。バックアップのゲーム選択にはセーブ本体を読まず、操作対象が決まってから読み込む。TrainerCardは変化した記録だけを書き戻す。終了時のカバーは最大辺320pxへ縮小し、PNG/WebPの小さい方を選ぶ。スクリーンショットやステート画像の原画像は縮小しない。
- 複数ROMの追加はファイル単位で失敗を扱い、他の正常ファイルを継続する。結果には失敗したファイルと未試行数を残す。保存容量等の共通エラーでは無理に続けない。キャンセルや失敗で既存のセーブを削除しない。
- メニューのステート保存、ゲーム内セーブ、保存履歴の名前を区別した。メニュー経由の新規ステート作成は直接実行し、誤操作しやすいスキンの保存には確認を残す。ROM更新と取り外しをゲーム詳細の前方へ移し、削除を別の控えめな区分へ分離した。セーフモードは常時利用可能なまま表示の強さを抑えた。ROM更新から新ROM選択へ直接進み、更新確認の補助操作は折りたたむ。
- バックアップ画面を保存/復元に分け、任意設定を折りたたみ、各段階の主操作を絞った。復元前の退避ファイルは存在するときだけ表示する。復元完了を再読み込み前に表示し、分割ファイルの続行も維持する。書き出しは準備後の明示的な保存/共有ボタンからOSへ渡す。OSでの保存完了、共有、通常ダウンロード開始、キャンセルを区別し、完了を確認できないブラウザー経路で保存済みと断定しない。
- オフライン準備は登録ゲームの選択コアと、実際のスキン表現選択器・画面比率・縦横/全画面/余白候補で必要になる同梱画像を優先する。端末名によるiPad画像除外はしない。全機種を保存する入口と既存の保存済み資産は維持する。著作権表示/ライセンス原文は先行保存から外さず、開発文書3点だけを先行対象から外す（配布物と全量保存には残す）。クレジットから辿るREADMEは初期保存にも残す。
- 日本語起動時の英語辞書、変換画面を開くまでの変換エンジン実行読み込みを遅延させた。変換定義のmanifestと翻訳欠落時の英語代替は維持する。実検証で英語WebKitのROM追加が辞書読み込み中のWorker初回要求を失う問題を再現したため、ページだけが初期辞書を待ち、Workerは受信処理を先に登録して各要求内で言語を準備する方式へ修正した。

Chromium（Edge）とPC WebKitの双方で、storage-catalog、state-ui、state-transfer、backup、backup-selection、backup-errors、backup-enhancements、backup-lifecycle、file-export、rom-import、rom-update、rom-update-artwork、trainer-card、native-menu、privacy、ux-review、offline-selectionが成功した。索引の旧データ補完・範囲限定・原子的書き込み/復元/削除・選択した世代とハッシュの再検査、画面終了後の処理無効化、親プランを保持した書き出し、復元完了の明示、途中失敗後のROM取り込み継続、不要なコア/画像の未取得と選択コアの実オフライン取得を確認した。OSの保存/共有APIは合成応答による境界検査を含み、実iPhoneの保存先選択を操作したものではない。

保存と操作の回帰は両ブラウザでsave-safety、save-apply、save-history-limits、save-import-recovery、save-completion、save-rescue、input-dialog、input-controls、ui-navigation、touch-recovery、player-gestures、browser、extended-save、multicore、nds-browser、start-save-ui、start-updates-browser、upstream-features、diagnosticsが成功した。合成の通常セーブ・拡張セーブ・複数コア・変換/無変換コピー・旧版原本/履歴保護を検査し、ユーザーの実セーブは検証対象にしていない。

新規51文言を全8翻訳言語で文脈校正し、1511項目/言語の変数と用語を検証した。i18n、languages、languages-offlineが両ブラウザで成功。i18nでは英語ROM取込・save-workerの初回初期化と実保存・変換Workerの英語応答を確認した。選択言語取得失敗時の英語代替、両辞書取得失敗時の日本語退避、設定と既存データの保持も検査した。ux-layoutは9言語を含む18条件、各9画面の162表示/エンジンを検査し、代表画像を目視した。320px、390px縦、844px横、768pxライト表示を含む。ヘッダ上端の本文透過とタブ切替時のスクロール残留を修正後、両ブラウザの代表4条件を再確認した。人間の母語話者による校正・実iPhone/iPad/Androidの表示確認ではない。

更新の再利用処理と選択オフライン保存は同じマニフェスト/SRIを使い、update-delta、update-safety、update-recovery、update-downloadが両ブラウザで成功した。キャッシュ不整合、通信失敗、容量不足、遅延取得、旧版の完全保存、起動中/別タブのデータ保護を維持する。新規6テスト（storage-catalog、file-export、backup-lifecycle、ux-review、offline-selection、ux-layout）を通常のChromium/WebKit選択へ登録した。

ネイティブコア、第三者素材、許諾条件、通信先は追加・変更していない。原著作権・ライセンス・対応ソースの導線を保持する。版番号と変更通知は公開をまとめるため現状の0.3.34のままとし、今回の作業ではコミット・push・Pages公開を行わない。公開前には予定版への版上げ/変更通知と、その最終コミットでのCIが別途必要。実機のメモリ不足、ハッシュ所要時間、更新所要時間を今回のPCテストだけで解消・改善保証したとは扱わない。


最終の全体updateテストはChromium/PC WebKitで成功した。Chromiumの初回はrevision13の故意503後の失敗ダイアログ待ちだけタイムアウトしたが、同一fixtureでの全体再実行は125.4秒で成功、WebKitは142.9秒で成功。独立した初期版→更新版503の観測5回も成功し、各回は初回を含む3取得、installing→redundant、hold解除から約5.4秒で失敗表示を確認した。最初の全体経路固有の原因は確定せず、製品不具合を修正したとも、原因が解消済みとも断定しない。タイムアウトやアサーションを緩和していない。


## 2026-10-16 スクリーンショットの撮影日時（未公開）

写真がゲーム名だけのPNG名になることを確認し、録画の既存ファイル名生成を共有した。撮影時の端末日時（秒まで）と同秒の連番を付け、保存/共有の再試行では同じ名前を使う。画像本文、解像度、フィルター、PNGエンコード、セーブ/DB/録画処理は変更していない。通常GBAの240×160と補正後キャンバスのPNG保存をコードで確認し、動画の整数倍拡大/非可逆圧縮設定と区別した。新規UI文言・翻訳キーはなく、既存の保存/共有表示の意味も変わらない。

cameraとrecordingはChromium（Edge）/PC WebKitの双方で成功。GBA/DSのPNG寸法と画素、日時名、別撮影の名前、失敗後の同名再試行、共有、撮影中の入力/フレーム進行、録画名の秒/連番を検査した。PC WebKitの実録画APIが無い範囲は既存の非対応/模擬API検査であり、実iPhoneの保存・録画確認ではない。公開・コミット・pushは保留したまま。


## 2026-10-16 未公開変更全体の独立再レビュー

写真の命名だけでなく、更新キャッシュ・保存索引・バックアップ・取り込み・起動と操作・翻訳・画面寿命を再確認した。外部レビューの指摘は修正の根拠として鵜呑みにせず、コードと隔離ブラウザで照合した。

- 旧タブが同じキーを索引更新なしで上書きすると、分割書き出しが異なる履歴を選び、分割復元が直前の新しいセーブを退避しない場合を再現した。バックアップの計画・世代確認・継続判定だけはreadonlyで原本から概要を再作成する。一覧の軽量索引と同一トランザクションの現行書き込みは維持する。storage-catalogの旧writer回帰は修正前失敗、修正後はChromium/PC WebKit成功。backup-enhancementsも両方成功。
- activate時に容量不足でactiveメタデータの保存まで失敗すると、以降の旧キャッシュ回収が止まる場合を再現した。app-versionから実際にactiveなworkerの版を照合してメタデータを修復し、検証付きの回収を再試行する。旧worker・waiting worker・新しいcandidateの境界をupdate-deltaで検査し両ブラウザ成功。
- 変換エンジンとREADMEを初期shell保存へ戻した。遅延実行とオフライン取得は別に扱う。offline-selectionは初回shell保存だけでサーバーを停止し、初めてのGBA追加、元ROM bytes、engine import、READMEのService Worker応答まで両ブラウザ成功。旧形式から全体保存へ移行した端末は次回以降もその範囲を保持する。未使用ファイルの自動削除・縮小は行わず、通信削減とディスク/再ハッシュ削減を同一視しない。
- コアや保存データの読み込み途中にMENU/終了を操作でき、未完成コアへの保存や、背後のゲーム再開になる経路を再現した。読み込み表示以外のplayer操作をinertにし、メニュー/終了/ショートカット/定期保存も起動中を除外する。launch-controlsは実ロード/保存検証の保留、古い終了ハンドラ、二つの定期保存、失敗後の操作回復を確認し両ブラウザ成功。保存bytes・履歴は不変。通常の起動後は抑止を解除する。
- ステート削除待ちに閉じると完了後に画面が再び開く問題を、既存transferで処理中の閉じる/キャンセル/Escapeを抑止して修正した。また、catalog読込待ち→MENU→ゲーム終了→完了の経路で、画面DOMがnullへ戻ると古いクイック読込/一覧が開く問題を再現し、要求元ゲームとコアの所有者確認を追加した。state-uiの実IDB待機と実アプリ終了回帰を含め、両ブラウザ成功。別画面へ移っただけの一時停止は再開操作を残し、勝手な自動再開は加えない。
- 戻る/閉じるだけの全幅灰色ボタンを文字ボタンに揃え、救出の復元と原本書き出しを区別し、ステート編集の全選択・書き出しから危険操作の赤色を外した。二択確認のキャンセルと実行は維持した。操作入口や保存形式を削除していない。

ux-layoutを救出・カバー・ゲーム情報にも拡張し、9言語を含む18条件・各12画面の216表示/エンジンで成功。代表画像を目視確認した。native-menu、save-rescue、file-export、start-save-ui、rom-updateも両ブラウザ成功。追加の表示整理に新規文言はなく、既存8言語を文脈校正してスペイン語の戻るラベル1件を自然な表現へ修正した。全体の既存1511項目/言語の検査を維持する。これは人間の母語話者や実iPhoneの確認ではない。

旧記録の索引初回補完の実機負荷、実iPhoneの容量・描画・更新所要時間は未測定。OSへの書き出しは準備後の明示的な保存/共有を維持する。復元の完了表示は明示的な再読み込み前に出す。既存操作の互換性を優先し、報告の任意提案を一律には採用していない。コピーされたリポジトリ直下の外部報告書4点は未追跡のまま保全し、アプリ配布や対応ソースZIPに加えていない。コミット・push・公開は実施していない。

## 2026-10-16 カバーの表示範囲調整（未公開）

ManicEMUの同一固定版のGameCoverModifyView / ImageFetcherで画像選択後に編集画面を開く動作を確認した。Web側は独自Canvas実装で、正方形の表示範囲をドラッグ・ピンチ・拡大スライダー・矢印キーで調整し、明示的な保存でのみカバーを更新する。既存画像の再調整にも対応する。出力は最大512px・元の切り出し寸法を超えない正方形WebP。元画像の二重保存や通信、DB形式変更、第三者画像・新たな編集ライブラリの追加はない。

coversはChromium（Edge）/PC WebKitで成功。合成色帯画像の実ファイル選択→移動/拡大→保存画像の寸法・画素を確認し、ROM・ゲーム内セーブ・履歴・ステートが不変であることを検査した。取消、容量例外注入、遅延デコード中の閉鎖、壊れた画像、再読み込み後の保持、外部通信なしも確認した。二指・pointercancel・リサイズ・disabled・disposeは合成PointerEventと実描画で検査した。これは実iPhoneのピンチ試験ではない。

独立レビューで、矢印キーがメニューのナビゲーションへ伝播して画像からフォーカスが外れる問題を再現し、処理した矢印だけstopPropagationして修正した。両エンジンで実キー操作のフォーカス保持を確認。独立した実DB書き込み保留でもClose/Cancel/Escapeの抑止と完了後の解除、取消時のcanvas縮小、更新ガード解除、遅延bitmap破棄を確認した。小画像・再調整では元の解像度に限界があり、保存前の元画像は保持しない。

全体再レビューの追加確認として、quick-start、audio-startup、6コアbrowser、update-safety、update-recoveryもChromium/PC WebKitで成功。Chromiumのbrowserは一度GBC追加待ちでタイムアウトし、同じテストの再実行は成功した。原因は未確定で、テスト条件は緩和していない。実iPhone、既存利用者データ、公開環境には操作していない。

カバー調整を加えたux-layoutは9言語・18条件・各13画面、234表示/エンジンでChromium/PC WebKitとも成功した。320px・390px縦、844px横、768pxライト表示を含む。日本語・ドイツ語のカバー調整と横画面を目視し、横画面は画像と保存操作を同時に見られる2列配置へ改善した。

最終の横画面CSS変更後、日本語・フランス語・ドイツ語の844×390を両エンジンで再検査し、各39画面で成功した。横画面でもカバー全体・倍率・保存/キャンセルの同時表示を確認した。

## 2026-10-16 保存履歴とヘッダーナビゲーションの整理（未公開）

保存履歴の画面名を入口と同じ「ゲーム内セーブ・保存履歴」に統一した。原本書き出しには既存の書き出しアイコンと通常の文字色を使い、移動だけの操作と区別する。ゲーム詳細の子画面ではヘッダーを「‹ 戻る」にし、救出・カバー・ゲーム情報/その他/コア変更の末尾の重複する戻るを省いた。トップのゲーム詳細や本当に閉じる画面は×、二択確認のキャンセル/実行は維持する。直接インポート/エクスポートの既存入口は保持した。

sheetの戻り先は画面交換と閉鎖で更新/解放し、ゲームを起動した時点でも破棄する。最初の回帰検査で見つけた「プレイ前のステート一覧から起動すると古い戻り先が残る」経路を修正した。保存中の閉じる禁止、Escape、ゲームパッドの戻るも同じcloseSheetの保護を通る。保存形式・保存処理・ROM/core/通信先は変更していない。

リポジトリ直下の外部レビュー4件は `work/external-reviews/2026-10-16/` へ移した。移動先がこのリポジトリのwork配下であること、元が未追跡で移動先に既存ファイルがないこと、移動前後のSHA-256一致、Gitのignoreを確認した。内容は保全し、配布物と対応ソースZIPには含めない。

Chromium（Edge）/PC WebKitでnative-menu、save-rescue、covers、rom-updateが成功した。実ステートからの再開でシートが閉じること、復元確認のEscapeが履歴へ戻りセーブを変更しないこと、起動時の破損救出から正常起動までを確認。ux-layoutは9言語・18条件・234表示/エンジンで成功し、日本語390pxとドイツ語320pxの書き出しアイコン・ヘッダー・折り返しを目視した。実iPhoneは未確認。版番号/変更通知は0.3.34のまま、コミット・push・公開は行っていない。

## 2026-10-16 メニューの重複整理とROM選択（未公開）

外部レビューを現在のローカルコードと照合した。ゲームメニューのショートカットと同じ操作は一覧から省き、非表示のショートカットは一覧に残す。保存入口は「ゲーム内セーブ・保存履歴」へ集約し、ゲーム詳細の同画面には不足していた読み込みを追加した。正常な書き出しは既存の鮮度・ハッシュ検査と通常ファイル名を維持し、破損/非対応記録は元bytesをoriginal名で救出できる。独立レビューで見つけた非対応coreId＋不正hashの再表示ループを修正し、専用回帰を追加した。

ROM更新・分類・お気に入りの重複するフッターを省き、確認画面は×とキャンセル/実行の組にした。ROM更新の戻り先はゲーム詳細・インポート・更新通知の実際の入口を保持する。単体削除、取り外し、診断消去、ステート削除の確定ボタンを既存の枠線表示へ統一。設定の重複注記を削除し、保存ヘルプは3項目と短い復旧注意、診断の詳細は折りたたみに移した。ステート取込は小型のアイコン付き操作とし、処理・無効条件は維持。ゲームメニューを翻訳対応し、未プレイ/空一覧を簡潔にした。既定ニックネームは維持する。

追加のユーザー報告に対応し、ROM更新を開くだけでOSファイル選択が始まるchooseNowを廃止した。「新しいROMを選ぶ」だけがpickerを開き、先に更新確認/戻るを操作できる。ファイルinputのcancelがdialogへバブルし画面を閉じる問題は、dialog自身が発生元の場合だけ閉じることで修正。旧listenerを隔離ページへ差し戻した再現では、空選択＋bubbling cancelでシートが閉じ入力DOMも消えた。修正後は同じシート/入力DOMと全保存記録を保持し、再選択・引き継ぎ・戻るが成功する。これはDOMイベントによる再現で、OSのネイティブ選択画面や実iPhoneの試験ではない。4173の実レスポンスでも自動picker除去とcancel guardを確認した。

Chromium（Edge）/PC WebKitでnative-menu、library、rom-update、save-rescue、save-apply、nds-browser、multicore、extended-save、languages、start-updates-browser、ux-review、diagnostics、state-ui、state-transfer、ui-navigationが成功した。default/部分/全非表示の操作入口、実セーブ/ステートの保存・取込・再開、旧saveの退避、容量エラー時の不変、6MiBセーブ/64MiB合成ROM、正常/破損/非対応原本書き出しを含む。旧MENUタイトル期待を更新し、更新通知検査のoffline待ちはcheckingと区別して文面到達も待つよう修正した。

9言語のux-layoutは18条件・360表示/エンジンで成功。最終ヘルプ見出しも9言語で再確認した。13新規文言の8翻訳言語を校正し、既存保存・戻るの文脈も確認した。保存形式、コア、vendor、ライセンス、通信先、DBスキーマは変更していない。版番号/変更通知は0.3.34のまま。コミット・push・公開は行っていない。


## 2026-10-16 PokemonStart 0.50.0形式変換（未公開）

公式PKSに同梱された「セーブデータ移行ツール.html」を静的に取り出し、旧→L形式の処理を別vendorへ組み込んだ。管理者から今回の組み込み・Web公開の許可確認を受け、従来くりーぱー版と出典を混同せず記録した。逆変換と値の丸めは組み込んでいない。公式処理に対して原本コピー・破損拒否・カウンター周回・非配置領域保持・再検証を加え、差分をREADMEへ明記した。正常な合成0.49両スロットは原HTMLのforward出力とバイト単位で一致した。元HTML/PKS/ROMを配布物には含めない。

提供された0.50.0 ROMのSHA-256は確認前後で不変。実ROMの版/最低版と新形式必須ゲートを読み取り、version 0.50.0 / minimumSaveVersion 0.36.2 / saveFormat Lを確認した。原ROMの実行、実セーブでのゲーム継続、iPhone実機の操作は検証していない。検証用ROMはすべて独自合成で、ブラウザ検査はcore実行を拒否する。

独立レビューで旧/L混在が旧形式側の検査から漏れる経路を再現して拒否を追加した。0.38.1未満で0x31ffの更新ガードが既存7変数の初期化を飛ばすことも確認し、従来の検証済み補正を先に適用する。版番号/ID上限の推測追加はない。0.49→0.50の公式変換はそのまま使い、既存Lはバイト同一、古いROMへの引き継ぎは拒否する。

Node検査: start-save-format（独立した3000枠・全ボックス/ページ境界・高レベル・空枠・非ボックス領域・両スロット/RTC・128KiB拡張・カウンター整合/周回・overflow・破損/取消）、start-save-format-host（0.22/0.35/0.36.2/0.38.0/0.40/0.49連結・1MiB+RTC・進捗・混在/将来stamp/逆戻り拒否）、start-save-format-component、start-rom-profile（新しい形式ゲートの20負例を含む）、既存start-save-migration / start-save-compatibility / start-save-componentが成功した。check-modules / module-links / check-i18nも成功。

隔離Chromium（Edge）/PC WebKitでstart-save-format-browser / start-save-ui / start-save-update-range / offline-selectionが成功した。画面→Worker→ROM更新の原子的保存、旧セーブとバックアップの不変、両スロット0x31ff、変換済みセーブの再検査、無変換コピーの偽装拒否を確認。初回shell保存だけで配信元を停止した状態でも、新しい形式変換器を含む依存モジュールが利用できた。Chromiumの新規テスト初回は全アサーション成功後の終了待ちがタイムアウトした。所有ブラウザ/一時ファイルの後始末後に終了する既存テストと同じ終了処理へ揃え、両エンジンで再実行し成功した。アプリの変換失敗とは区別する。

版番号と変更通知は公開待ちの0.3.34から変更していない。コミット・push・公開は行っていない。

新規クレジットを実licenses.htmlでChromium（Edge）/PC WebKit・9言語・320px、計18条件で確認した。見出し/リンクの翻訳一致・折り返し・横はみ出しなしを確認し、両ブラウザの日本語/ドイツ語4枚を目視した。サイズエラーは同18条件でfacadeの返値が翻訳と一致した（実トーストの表示検証ではない）。隔離コンテキストと専用サーバーを使用し、利用者の保存領域は操作していない。


## 2026-10-16 CI用翻訳検査の依存物補完

0.50形式コンポーネントのチェックを通常ビルドへ追加したため、localization-pipeline.cjsの隔離開発環境にもscripts/start-save-formatとvendor/start-save-formatが必要になった。旧fixtureではcheck.mjs欠落で初回ビルドが停止することをローカルで再現した。実ビルドの検査を省略せず、2ディレクトリをテスト用コピーへ追加し、実開発コマンドの起動・全8翻訳言語の更新・変更通知生成まで成功した。アプリ/変換処理/翻訳文言は変更していない。

## 2026-10-16 初回CI失敗の追従修正（未公開）

29bf0a6 の Validate Web release（38886498047）で見つかった検査側の追従漏れを修正した。features は選択範囲のオフライン準備完了文言、rom-zip は短時間のtoastから結果シートへ変わった部分成功UIを検査する。成功したROMの表示・元セーブの保持・送信なしの検査は維持。library-bulk は削除された保存本体に対応する正確な索引40件を削除期待へ含め、他ゲームの原本・索引・共有カタログの全snapshot比較と失敗時の原子性検査を維持した。選択ゲームと同じキーの共有カタログもcanaryとして追加した。

録画検査は、実MP4をHTMLVideoElementへ再生して短時間だけAnalyserを読む方法から、実ファイルの音声をOfflineAudioContextで復号する方法へ変更した。検査時間帯（指定位置から最大480ms）と非無音の閾値0.02を維持し、100ms以上の音声サンプル存在も要求する。動画decode、画素、解像度、接続後始末の検査は維持。本体は変更していない。ローカルでは旧検査も成功し、CI当時の欠測自体は未再現であり録画実装の不具合が解消したとは主張しない。録画接続の切断、全無音化、2コア目のみ無音化の隔離route fixtureはいずれも修正後の検査で失敗し、前半音声だけでは通過しないことを確認した。

localization-pipeline と features（Chromium）、rom-zip・library-bulk・recording（Chromium/PC WebKit）が成功。Windows WebKit はネイティブ録画未対応で、録画は非対応処理と決定的lifecycle検査に限る。実iPhoneの確認ではない。アプリ本体、保存形式、翻訳文、第三者入力はこの追従修正で変更していない。公開は引き続き保留。

同runのWebKit 1/3は33検査成功後、最後のux-layoutで8表示条件まで成功して全体25分上限に達した。個別検査の失敗ではなく、シャードの偏りによる中断だった。実測所要時間（未完了のWebKit ux-layoutは290秒で見積もり）で3/4/5分割を比較し、5分割へ変更した。最長の試験部分はChromium約18.2→11.8分、WebKit約25.6→11.2分の見込みとなる。検査集合、各検査の300秒上限、ジョブ25分上限、公開条件は維持する。ジョブ準備時間やCI負荷を含む速度保証ではない。

## 2026-10-16 0.50.1変換ツールとぼうけんのしょ2（未公開）

提供HTMLを実行せず静的復号し、pureなSaveCrypt/LFormat部分を確認してforward writerの予備bank/sector-16処理を採用。原HTMLのDOM・UI・ダウンロード処理は実行も組み込みもしていない。許可/クレジット/改変範囲/ハッシュを更新し、従来の厳密検証・RTC/非配置領域/未選択枠の保持・0x31ff・L形式のno-opを維持した。旧出力で生の4組のflash比較が失敗する回帰を先に再現し、修正後に成功した。

独自合成の両スロット、counter 0/1/2/7/0xffffffff、空に近い/全box使用の10組は、確認済みpure宣言のみを隔離VMで実行した提供0.50.1 forward出力と全bytes一致した。ネットワーク/ファイル/DOM/動的コード生成はその比較に渡していない。原本/RTCと全3000枠、実box pageとしてのsector 16を上書きしないことも検査した。検証用HTML/復号ソースと比較スクリプトはwork内に置き配布しない。

Nodeでstart-save-format、start-save-format-component、start-save-format-host、start-rom-profile、mgba-save-probe、start-save-migration、start-save-compatibility、start-save-componentが成功。0.50.1および合成将来版0.51.0でも既存の形式/下限確認で移行でき、変換器更新が版番号固定に戻らないことを検査した。逆戻り・破損・混在・未確認形式の拒否は維持する。

Chromium（Edge）とPC WebKitでstart-save-format-browser / mgba-compatibilityが成功。ROM更新画面→Worker→0.50.0/0.50.1への原子的保存、原本/バックアップ/両枠、変換済みデータの再検査と不正な無変換コピー拒否を確認。0.50.1の移行履歴はto=0.50.1・via=0.50.0が正しく、追加テストの当初のto=0.50.0期待を修正した。アプリの移行履歴は変更していない。

提供実0.50.1 ROMはreadStartROMProfileが0.50.1/下限0.36.2/Lを認識し、出荷WASMと本番loaderが既存補正を起動前の一時ROM1byteだけに適用。原ROMハッシュ不変、ゲームフレーム0。空/旧変換結果への構造・容量限定補正は残し、新しい補正や利用者セーブの自動書き換えは加えない。合成ROMの実コア検査でGB・変化した命令・未対応容量への誤適用、メモリ増加/解放、旧ステートと6MiBセーブの保持も確認した。実セーブのゲーム継続、実iPhoneの操作は未確認。

UI訳の追加・変更はなく、既存の校正済み8言語を維持。版番号/公開変更通知は変更せず、コミット・push・公開はこの作業では行っていない。


## 2026-10-16 再監査対応：公開保留と0.3.35の準備

baf659eに対する外部監査を、ローカル0.50.1対応を含めて照合した。別コンポーネントの許諾確認不足と、版番号0.3.34据え置きによる変更通知未表示は両方確認。管理者は改変・オフライン配布・改変ソース公開の範囲を作者へ未確認と回答した。RELEASE_REVIEWをblockedとし、SOURCES/NOTICES/LICENSE_AUDIT/README/componentの現行状態を揃えた。過去の未公開記録は履歴として維持し、従来のくりーぱー版の許可とは区別する。

公開コマンドはstart-save-format/check.mjs --publicationを必須とする。各許諾範囲をtrue/false/nullで区別し、全範囲の確認と日付・確認記録が揃わなければ停止する。start-save-format-componentで欠落/未確認/拒否、確認記録欠落、readyフラグでの迂回、CLIの拒否を検査し成功。実check-release.cjsもNOT READY FOR PUBLICATIONで停止した。これは意図した公開ブロックであり、公開検査全体の成功とは記録しない。通常のローカル構文・ファイル・変換契約検査は継続可能とする。

package/変更通知を0.3.35へ更新。0.50.1変換、選択オフライン保存、取得済みファイル再利用、保存一覧と保護、書き出し/取り込み結果、カバー調整、スクショ日時、メニュー整理を実差分に基づき6項目へまとめた。8言語の自動翻訳と独立校正後、Chromium（Edge）/PC WebKitの実0.3.34→0.3.35通知・履歴を9言語3サイズで検査し成功。release-notice全回帰も両エンジン成功。check-i18n、check-modules、build-offline --check、audit-contentの12回帰も成功。利用者のブラウザ保存領域は操作せず、実iPhoneの検証とは扱わない。

追加の任意UI整理候補は変更していない。独自実装への置換はまだ行わず、現在のエンジンを自作へ帰属変更しない。この構成の許諾が揃うまでコミット・push・公開を行わない。

最終のローカル配布候補では7874ファイル/アーカイブ内項目・26アーカイブを検査し、ROM/セーブの混入なし、対応ソースZIPと作業ツリーの一致を確認した。候補内の公開コマンドも許諾未確認を理由に停止した。公開合格とはせず、blocked/openItemsを維持する。

## 2026-10-16 0.3.35：許諾確認後の整理と公開候補

管理者から「クレジットに記載してたらOKって」「セーブデータの変換ツールにすでに開発者として記載済み」の追加回答を受領。直前に説明した改変・組み込み・オフライン配布・GitHub/ZIPの改変ソース公開を、既存クレジット維持の条件付きで確認した記録とする。作者メッセージの独立閲覧や一般ライセンス付与とはしない。既存のPokemonStart開発者名とプロジェクト/ツール出典を保持し、重複や推測の個人名は追加していない。前節の許諾保留はこの回答で解消した。

監査のUI候補7点に対応：確認×を非表示、設定名と画面ボタントグルを統一、ライブラリの重複コントローラー入口を削除、ゲーム詳細の重複「…」を直接お気に入り操作へ変更、保存履歴画面を共通化、未使用訳111キーを除去、取り込みタイルの冗長説明を削除。必要な未追加時の理由表示、クイック保存の誤操作確認、自動保存の切り替えは維持。READMEの設定名と操作手順も更新した。

共通保存履歴は読み出し時に選択したデータの整合性と最新状態を再検証する。プレイ中は既存の一時停止中セーブ適用/ロールバック経路を使い、変更前の退避と復元後チェックポイントを維持。起動前は既存のゲームロック・原本退避・原子的復元を維持する。閉じた画面へ遅い検査結果が戻らない世代管理も追加。ROM/セーブ/DB形式・コア・通信先・配布素材の変更はない。

隔離Chromium（Edge）/PC WebKitでnative-menu、game-navigation、library、state-ui、save-rescue、save-apply、ux-review、input-dialog、ui-navigation、game-preferences、save-import-recovery、rom-update、start-save-format-browser、ux-layoutが成功。確認取り消し、破損/変化した履歴の拒否、書き出しバッファの独立性、遅延した履歴画面のキャンセル、復元の一度だけの確定、元セーブ/別ゲーム保持、容量不足/ロック/書き込み失敗、終了と再開を確認。初回library/表示テストの古い×操作期待をキャンセル/Escapeへ修正した。Chromiumのgame-preferences初回はローカルのブラウザ指定不足で未実行だったため、Edgeを明示して成功。途中停止したWebKit native-menuは全体を再実行して成功した。

0.50.1変換は前節の独立合成10例・実ROM読み取り検証を維持。Nodeのformat/component/host/compatibility/component検査と、両ブラウザの変換画面→Worker→原子的保存を再検査した。生成物/モジュール/翻訳/配布内容/対応ソースの検査は、同じ候補から生成して照合する。実iPhone、実ゲームの長時間継続、一般のROM互換性はこの検査の対象外。公開はこの候補コミットのCI全件成功後に行う。

同じ共通画面を使うextended-save/privacy検査に残った旧ボタン指定2箇所も更新し、Chromium/PC WebKitで全検査に成功。6MiBセーブの読み込み・バックアップ・手動ステート保持、64MiB合成ROMによる5分相当の保存容量制限、外部送信なしの比較は削除・緩和していない。本体・訳文の追加変更はない。

5628e34のCIで、画面ボタンをオンで表示する仕様へ統一した際の旧操作がresponsive-skins/nds-skin検査に残っていたことを確認。layout-sizingを含む3本の操作をオンで表示・オフで非表示へ揃え、Chromium/PC WebKitで全6検査に成功。非表示時の全画面表示・編集済み画面位置・NDSタッチ座標・再表示を検査し、既存の比較を削除していない。その他のCI8ジョブは成功。本体・翻訳の追加変更はない。

## 2026-10-16 オフライン準備済みボタンの修正（未公開）

d602285で必要資産が既にキャッシュ済みの場合、「オフライン用に準備」のまま無効化されることを確認。準備済みは「完了」で閉じ、未取得時は従来どおり必要資産をダウンロードする。全ファイル取得後も成功結果から完了状態を反映する。確認中・取得中の連打防止、古い検査結果や閉じたシートへの反映防止、失敗時の再試行は維持。機種を手動選択する機能は追加せず、変更通知の不正確な表現も訂正した。

offline-selectionはChromium（Edge）/PC WebKitで実Service Workerを使い、初回から準備済みの画面に有効な「完了」が出て、押しても追加ダウンロードせず閉じることを確認。既存の選択資産のみのキャッシュ、配信元停止後のコア取得、初回ROM追加も成功。features（Chromium）は初回の確認待ち、必要資産の取得後/再訪の完了操作、オフライン再起動と64MiB合成ROM/別機種の起動を確認。ux-layoutは両ブラウザで日本語・ドイツ語、320px縦/844px横の各80画面を検査し成功。訂正通知・履歴の9言語3サイズ（54表示/エンジン）も成功。個人データは扱わず、すべて隔離した合成データで実行した。今回は開発環境への修正までで、コミット・push・公開は行っていない。

## 2026-10-16 PokemonStartのクレジット補足（未公開）

PokemonStartのcontributors APIでonikoro334274-cellとliru55を確認し、0.50.1公開コミット62ebfdded673b10fa4450b94494166da8147d2bdの作者がliru55であることを照合した。画面のゲーム開発・協力クレジットにliru55を追加し、ルート/配布/両移行コンポーネントのREADME、NOTICES、出典メタデータを揃えた。既存の64MB mGBAとmGBA Celio Webの帰属、くりーぱー作ツールの作者、別の0.50系ツールの個人作者未確認という記録、許諾範囲は変更していない。

build-offline内の両コンポーネント検査・ハッシュ照合とcheck-i18nが成功。隔離Chromium（Edge）/PC WebKitで9言語ずつ、幅320pxの表示・リンク・旧作者保持を検査し、横はみ出しとページエラーなし。日本語/ドイツ語画像を目視。エンジン・ROM・セーブの処理は変更しておらず、ユーザーデータは扱わない。コミット・push・公開は行っていない。

## 2026-10-17: 0.3.36候補・PokemonStart 0.53形式（公開保留）

0.53.1提供HTMLを静的復号し、W形式の前方向変換を別出典コンポーネントへ追加。旧→L→W、Lの0x31ff/Wの0x34ff、形式/下限/上限の構造確認、破損/逆変換拒否を実装。新コンポーネントのソースハッシュ・契約・改変記録を更新し、既存の許可とクレジット条件を維持。原HTML/ROM/セーブ/画像は配布しない。

Node: start-save-format / start-save-format-host / start-save-format-component / start-rom-profile / start-save-compatibility / start-save-migration / module-links が成功。合成全3000枠、技の4つの上位6bit領域、metadata、旧版補正、両枠、未選択枠、RTC、非配置領域、カウンター周回、破損/cancel/downgrade拒否、将来版/再配置/条件反転を検査。既存L回帰も維持。提供公式ツールと20合成ケースおよび実0.42.3→W変換が全bytes一致。

実ROM 0.53.1で旧probe補正なし・6MiB変換セーブ取込後、2700frameでぼうけんのしょ1から町の画面へ復帰した。原ROM/セーブはハッシュ不変。提供実セーブのbox個体は0/しょ2未使用であり、その領域は独立合成試験で検査。ゲーム全体・実iPhone・通信は未確認。詳細根拠はscripts/start-save-migrate/ROM_REVIEW.md。

Chromium（Edge）とPC WebKit: start-save-format-browser（実UI→Worker→原子的保存、0.50.0/0.50.1/0.53.1、原本/バックアップ/2枠保持、不正copy拒否）・offline-selection・release-notice成功。準備完了後の無効ボタン修正と正式アカウント名によるクレジット整理も含む。8言語24訳は自動下書き後に別エージェントが校正し、両ブラウザで9言語の通知/履歴各54条件を検証。build-offline/check-i18n成功。人間母語話者とiPhone実機は未確認。

利用者の指示はコミット・push・CI確認まで。Pagesの公開は実行しない。

## 2026-10-17: 0.3.36候補の再監査・変換画面と性能

97491aaのCI全11ジョブ成功後、画面と実際の処理の境界を再監査した。変換本体が対応している0.50.1以降のL形式セーブでも、画面の古い固定一覧に版がないため変換ボタンが無効になることを、0.50.1→0.53.1の実画面操作で再現。Workerによる形式・版・移行先の検証結果を操作可否の根拠へ統一した。未確認の移行先、偽った元バージョン、逆戻り、無変換コピーの拒否は維持する。0.50.1/0.52.0から0.53.1への画面→Worker→原子的保存、元セーブとバックアップの保持をChromium/PC WebKitで確認した。

同一ROMに対するセーブ確認でROMを2回読み出し・解析していたため、1要求内だけ小さな解析結果を共有し、大きいROMバッファは保持しないようにした。保存済みROMが識別不能な場合と、取り外されて存在しない場合の区別を維持し、外部から渡された楽観的なプロフィールで前者を上書きしない。変換結果と原本スナップショットは、処理を終える専用Workerから所有権移転する。6MiBセーブでは2本のメッセージ複製と原本の追加6MiBコピーを除去するが、通常保存の再送・保護用コピーは変更しない。両ブラウザでROM読出し1回、独立した2バッファのtransfer、受取データのハッシュ、元のIndexedDB/バックアップ不変を検査した。実プロセスの最大RSS減少量は未計測。

ROM解析は、既存の認識条件が取り得るThumb命令の先頭バイトで候補を絞る。ROM全領域の探索・複数候補の拒否・下限/上限・形式・分岐方向の確認は省略しない。start-rom-profileとstart-save-compatibilityの全回帰に成功。提供ROMの解析結果も変更前後で一致した。

隔離した64MiB合成ROM/6MiBセーブの同一ROM確認を、旧/新Workerと解析器を交互に比較。ウォームアップ除外の各3回中央値はChromium 3640.5→1747.4ms、PC WebKit 3433→1705msだった。Worker起動・IndexedDB・検証を含むこの確認処理の測定であり、ゲームのFPS改善やiPhone実機の速度を保証する数値ではない。解析器だけのNode測定では提供ROMの約462→264msを確認した。

プレイ側はフレーム処理、入力、音声キュー、自動保存の実装を点検。runtime-performanceは両ブラウザで30/60/120/144Hz・1/2/5倍、描画回数、入力順序、一時停止/終了、画素転送/メモリ拡張を確認した。音声の波形/音程/時刻/キュー上限はChromiumで成功。PC WebKitはOfflineAudioContext未対応のためその音声試験を実行していない。ゲームパッド処理は合成計測で削減余地があるが絶対時間が小さく、今回変更しない。通常保存は既存の変更検出・120秒の定期処理・処理中の重複防止を保持した。

新しいUI原文・変更通知は追加していない。実iPhone、長時間の実ゲーム・通信は引き続き未確認。公開は保留する。

start-save-uiの全回帰もChromium/PC WebKitで成功。実Workerでの書き出し、適用前の原本・バックアップ、取り外したROM、変化したセーブの拒否、途中失敗のロールバックを含む。build-offline/check-i18nも成功し、未校正の新規訳は発生していない。

## 2026-10-17: アプリ更新の再確認・キャッシュ処理の整理

変更のないファイルの内容をSHA-256で検証して再利用し、未使用・未変更のコアは取得しない既存の差分更新を再確認した。変更された追加ファイルは旧画面から途中で必要になる可能性があるため、従来どおり切替前に準備する。自動更新はダウンロード時間だけで失敗扱いにしない。60秒後の「今は続ける」は更新を離れる選択肢であり、ダウンロードの打切りではない。設定からの明示的なオフライン保存には別途、進捗応答の60秒タイムアウトがある。今回はその仕様を変更していない。

更新準備は前版のCacheハンドル・キー一覧・リリース情報を一度だけ取得し、対象決定と再利用で共有するよう整理した。存在しない候補ファイルの個別照会を省くが、再利用する実データのハッシュ検証・破損時の再取得・部分ダウンロードの再検証は維持する。保存済み件数はキー一覧1回で確認し、全ファイルのResponseを順次取得する処理を除いた。ROM・セーブの保存領域には触れない。

update-downloadで400ファイルを再利用するケース、保存件数確認で本文を開かないこと、削除済みファイルの検出を追加した。update-delta / offline-selection / update-safetyはChromium（Edge）/PC WebKitとも成功。途中失敗の再試行、破損キャッシュ、旧版混在拒否、容量不足時の保護、旧タブによる後着ファイル、自然なオフライン切替、10秒を超える切替待ち、セーブ不変を含む。既存の取得並列数4とファイル完全性検証は変更していない。

400個×2KiBの合成ファイルを再利用するPC Chromium計測（交互実行、ウォームアップ除外の各3回中央値）では準備238.6→215.4ms、保存状況確認53.5→6.5ms。通信を伴わないこの条件の測定であり、公開サイトのダウンロード時間やiPhone実機の速度を示さない。ネットワーク転送量の削減は今回追加した機能ではなく、既存の差分更新による。

## 2026-10-17: CIで検出した更新失敗表示の再調査

ed76194のCIは10/11成功、Chromiumのupdate試験で失敗案内の表示待ちがタイムアウトした。同じ全体試験のローカル再実行は成功したため、CIログだけから通知順序を断定していない。一方、登録情報のinstalling属性が先に消え、Worker自体のstatechangeが後から届く順序を制御した追加試験では、更新候補を捨てて案内を閉じてしまう現行処理を確実に再現した（修正前はopen:falseで失敗）。

登録情報が一時的に空でも、追跡中のWorkerがinstalling/installedなら状態が確定するまで追跡を維持する。後から届く失敗通知、差替え候補、利用者の「今は続ける」操作と既存の共有ロックを保持する。UI原文、通信・保存形式、タイムアウトは変更しない。

修正後のupdate-recoveryはChromium/PC WebKitとも全10ケース成功。追加した通知順序のケース、恒久失敗の表示、同一版の修復再試行、延期操作、長いダウンロード待ち、共有ロックの完了・取消・失敗を確認した。公開は引き続き保留する。

## 2026-10-17: 部屋番号共有中の待機と0.3.36の公開準備

利用者から今回の改善の公開まで明示的に許可された。以前の「公開保留」はこの依頼により解除された。公開サイトは作業中の取得で0.3.35、今回は未公開だった0.3.36のセーブ変換・軽量化・更新修正と合わせる。mainへのpush後、同じコミットのCI成功を確認してからPagesを手動実行する。

部屋への参加とゲーム内通信の開始を分離。共有のためのblur/hidden、非同期バックアップ中の背景化、相手の参加イベントが重なる場合も開始を保留する。受信確認は返しつつ、先着コマンド32件・順序復旧済みパケット512件まで保留。既存の順序・重複・内容検証は維持し、切断・中止・上限超過でキューを破棄する。戻るとデバイスを準備し、CPUは従来の再開操作で再開する。開始失敗時に再開処理がCPUを動かしてしまわないようガードした。ローカルのゲーム通信開始後の背景化は切断・通信前への復旧を維持する。

room-link / room-protocolはChromium（Edge）とPC WebKitで成功。変更していない旧／新Celioサーバーをループバックで実行し、自作GBAプログラムの実WASM CPU同士で、背景ホストへの参加・復帰後の交換、切断後のCPU/セーブ復旧、正常終了時だけの結果保持を検証。旧上流Web版との双方の役割と不均等速度の相互接続も成功。プロトコル検査では重複参加のACK、保留コマンド／データの一度だけの順序付き適用、キュー上限、背景化でのモード要求停止、復帰時の一度だけの要求、キャンセル後の再開禁止、通信開始後の背景化を追加。通信にROM・セーブ・ファイル名を送らない既存検査も成功。

link-panel / visibilityは両エンジンで成功。バックアップ中に別アプリへ移った参加側も部屋を維持し、一時停止を保つこと、ゲーム開始コマンド後の背景化では復旧することを確認。通常のGBA/NES背景停止・再開・終了直後の再起動も維持。新しい公開中継への接続・負荷試験やiPhone実機のOS停止は検証していない。OSによるブラウザ停止やサーバー側タイムアウトで接続が切れる制約は残る。無期限待機や実ゲームの交換・対戦成功は保証しない。

新しいUI3文＋通知2文の8言語40訳をAI下書きから独立エージェント校正（12訳修正）。既存24訳を維持。build-offline / check-i18n成功。日本語＋8言語で通信パネルと実際に生成された更新通知／全5項目の履歴を、両エンジン・幅320/390/844pxで確認。文字一致、折り返し、ボタン到達、ページエラーと画面検証中の外部要求なし。日本語／ドイツ語の狭幅スクリーンショットも目視。人間母語話者確認ではない。

第三者のコード／コア／ライセンス全文／スキン／接続先は追加・差替えなし。MPL派生通信ファイルの変更日とNOTICESに今回の変更を記載し、元の権利表示と対応ソース提供を維持。提供ROM・セーブ・HTMLや作業用テスト出力を配布に含めない。


## 2026-10-19 128 MiB準備と大容量ROMのメモリ最適化（未公開）

対象はbaf659e上のローカル変更。受け入れ容量をrom-capacity.jsに集約し、通常取り込み・Worker直呼び・ZIP展開前・ROM更新・コア起動を検証した。現在のGBA64 MiB、VBA32 MiB、mGBAのABI/コアID/保存先/セーブ容量を維持し、128 MiBは未対応のまま。ROM上限、ZIP/パッチの作業予算、WASM容量を分けた。同梱の32/64 MiBマッピングを128 MiBへ変えるには上流コアの別レビュー・ビルド・境界検証が必要である。native/vendor、元コンポーネント、許諾、通信先は変更していない。

新規32 MiB超GBAはBlobで保存し、起動時は4 MiBずつnativeの所有権移譲用バッファへ読み込む。合成64 MiB ROMで16回・最大4,194,304バイトを確認し、元の配列入力と第2バンクの画素が一致した。WASM容量は両方式とも98.25 MiBであり、今回nativeメモリを減らしたという主張ではない。新規保存のBlob化はChromiumで実際に確認。PC WebKitはBlobのIDB保存がUnknownErrorとなるため従来配列へ安全に戻ることを確認し、Blobの小分け起動自体は同じFileを直接渡して検証した。したがって、そのWebKitで通常起動の全量JS配列が減ると主張しない。iPhoneのBlob永続化可否・実際のピークメモリ・GC・起動時間は未測定。既存配列レコードを自動変換する処理もない。

rom-memoryは読み取り失敗/短い読み取り/キャンセル、待機中heap差し替え、実MGBACoreの読み取り中close、native呼び出しゼロと解放1回、128 MiBの確保前拒否を検査。IDBへのBlob書込みUnknownErrorは原子性を保って配列で1回再試行、QuotaExceededErrorは再試行せずROM/ライブラリを残さない。大容量ROM更新も実取り込みWorkerを使い、元ROM・セーブ・手動ステート・更新前バックアップ・新保存先の一致を検証した。

STARTホストの同期検査は通常ビューを読み取り専用で借用し、共有メモリと非同期移行の防御コピーは維持。6 MiB+RTC・両slotの合成0.49保存で、検出の累積大容量割り当ては102.34→96.34 MiB、互換性検査は277.03→271.03 MiB。これは累積値であり同時使用量・RSSではない。Workerは同一ROMの重複読み取りを2→1回にし、ROM生bytesを識別helper外へ保持しない。変換結果と独立した原本を転送し、通常6 MiB保存では原本コピー約6 MiBとメッセージclone約12 MiBを省く。オフセット付きビュー・ArrayBuffer・共有メモリ・途中で呼出元が書換えた入力・RTC・原本hash・偽profile拒否を回帰検証した。上流変換エンジン自体は未変更。

成功した検査：
- Node: module-links、check-modules、check-i18n（9言語1537キー）、mgba-memory、mgba-allocation、mgba-save-probe、core-upgrade、start-save-memory、start-save-migration、start-save-compatibility、start-rom-profile、start-save-format-host、start-save-component、start-save-format-component。
- Chromium（Edge）/PC WebKit: rom-capacity、rom-memory、rom-import、rom-update、rom-zip、upstream-features、mgba-compatibility、launch-controls、core-teardown、save-byte-comparison、extended-save、audio-startup、gb-local-link、start-save-format-browser、start-save-worker-memory。

最初のrom-memoryは新規保存が必ずBlobになる検査を置いていたためPC WebKitで失敗した。実際の既知フォールバックを明示的に検査し、小分け読込は省略せずFile入力で検証するよう修正し、両エンジンで成功した。利用者のROM/セーブ/ブラウザプロファイルは使わず、合成データと隔離コンテキスト・専用ローカルサーバーを使用。新規4テストは通常テスト集合へ登録し、ブラウザ3本はWebKit集合にも登録した。公開・バージョン更新・CI dispatchは未実施。実機iPhoneのメモリ確保失敗の解消は未確認。

追加確認：start-save-uiもChromium/PC WebKitで成功し、実アプリからの互換コピー・明示変換・不一致拒否・ロールバック・旧保存の保持を確認した。最終の対応ソースZIP、オフラインマニフェスト、配布一覧、レビュー対象hashを再生成し、stagingのcheck-release（翻訳・CSP・対応ソース・第三者原本・配布物検査を含む）とgit diff --checkが成功した。


## 2026-10-19 最新mainとの統合とコミット準備

push前のfetchでd3f2753まで8件の別PC更新を確認し、未コミットの128 MiB準備を退避してfast-forward後に統合した。版は最新mainの0.3.36を維持する。付属変換ツールのW形式対応、更新候補の保持、共有中の通信待機、オフライン完了判定を残した。上のbaf659e基準の計測は初回ローカル実装の記録であり、最新mainにはWorkerの転送とROM識別の重複削減が既に一部入っていたため、その分を新しい改善として二重に計上しない。

競合したmigration.jsは最新のinspectModernとW形式判定を保持し、同期の読み取り専用ビューだけを適用した。Workerのリクエスト内profileキャッシュを維持し、ROM識別を別関数へ分け、オフセット付き原本の転送時に無関係なbuffer範囲を含めない。新メモリ回帰はW形式の検査とL→W非同期変換中の入力変更も対象へ追加し、原本・RTC・共有メモリsnapshotと独立出力を確認した。統合後のstart-save-memory、start-save-format-host、module-links、check-i18n（9言語1430キー）が成功。翻訳文・UIラベルは追加変更していない。

今回の指示はコミット・push・そのコミットのCI確認まで。Publish PalmoEMUは実行しない。


## 2026-10-19 CI録画検査の追従修正

a08973dのValidate Web release（39230113575）は11ジョブ中10成功、Chromium 3/5のrecordingだけが`OfflineAudioContext.decodeAudioData`のEncodingErrorで失敗した。新ROM容量・メモリ検査、旧/L/W変換、WebKit全組は成功。録画本体は今回変更しておらず、同じ検査のローカル再実行は成功した。失敗時のMP4が旧テストの成果物に無いため、そのCI動画の正常性や失敗原因までは確定していない。

検査用APIが復号に失敗した場合は同じ記録ファイルをHTML media element→Web Audioで再生し、指定した時刻から最大480msの区間の実サンプルを計測する。100ms以上のサンプルと既存の非無音閾値0.02を維持し、復号失敗・サンプル不足・無音・5秒の時間切れは失敗のままとする。音はgain=0で出力先へ接続し、実行端末に鳴らさない。検査後に全接続とAudioContextを閉じる。生成した合成録画とメタデータをtest-resultsへ保存し、再発時にコンテナ・codec・音声内容を確認できるようにした。エラーを無視した再試行や閾値の緩和ではない。

通常経路のChromium/PC WebKitが成功し、EncodingErrorを注入した代替経路でも単独/2コアの実MP4音声と映像が成功。隔離routeで全音声を0にした場合と、2コア目のみ0にした場合は代替経路でもそれぞれ既存の音声検査で失敗することを確認した。Windows WebKitの実録画は未対応で、能力判定と模擬lifecycle検査のみ。アプリ・コア・セーブ・翻訳・録画本体は変更せず、テストと配布記録を更新して再pushする。公開は引き続き保留。

## 2026-10-19 CIの自然activation待機と録画入力の独立確認

4b60001のCI（39232745612）は9/11ジョブ成功。update-deltaは最終タブを閉じた直後に次のタブを作る競合で、旧delta-1を観測した。テスト用workerのactivateイベントから専用の観測URLへ通知し、最後のタブを閉じて自然activationが開始するまで次のタブを作らないよう修正した。旧タブがある間は開始していないことも検査し、30秒以内に始まらなければ失敗する。skipWaiting、製品のactivateハンドラー、キャッシュ・SRI・セーブの検証は変更なし。観測URLだけは模擬オフラインの対象外で、アセット取得は従来どおり遮断する。両エンジンで3回ずつ成功。タブを閉じない故障注入は自然activationの待機で失敗し、強制的な切り替えに置き換わっていないことを確認した。

recordingは代替デコーダーでも非無音の検査が失敗。今回回収できたprimary.mp4（4,906 bytes）は音声トラックを含まず、前のEncodingErrorを単なる復号API差として説明できない。CIの物理音声デバイスへの依存を取り除くため、ネイティブ録画のテスト内だけAudioContextの標準silent sink（type:none、対応時）を使用する。実Web Audioの生成とMediaRecorderの符号化は維持し、録画前に合成音源の実サンプルが0.02を超えることを5秒上限で検査する。コアのgainや音声トラックは無音化せず、録画されたファイルの元の検査を保つ。出力デバイスの違いがCIの原因だったかは次のCI結果まで未確定。参考はChromium公式のsilent output説明（https://developer.chrome.com/blog/audiocontext-setsinkid）。

通常Chromium、PC WebKit（能力・模擬検査）、強制代替デコーダーが成功。新しい入力準備の下でも全音声／2コア目だけを消す故障注入はそれぞれ元の音声assertionで失敗した。合成MP4の診断に入力AudioContextの状態・時刻・sampleRate・sink・確認した波形peakを追加した。製品コード、UI・翻訳、利用者データ、バージョン、ライセンス条件は変更せず、配布記録のみ追従する。公開は保留。

## 2026-10-19 AAC非対応時の録画形式選択

ab043bfのCI（39235197708）は10/11ジョブ成功し、自然activationの修正は成功。録画だけが非無音検査で失敗した。CIの合成音源は実peak約0.2、AudioContextはrunningで時刻も進んでいるが、出力MP4には音声トラックが無かった。従って前節の出力デバイス仮説だけでは説明できない。

録画本体を再確認し、AAC付きMP4が非対応でも汎用video/mp4へフォールバックしていた経路を修正。video/mp4自体の対応は音声codec対応の保証ではないため、汎用候補にはaudio/mp4;codecs=mp4a.40.2の対応も必要とし、非対応なら既存のWebM/Opusへ進む。明示的なAAC付きMP4、同期待ち・録画サイズ・セーブ・入力は変更しない。ChromiumのCanSupportMimeTypeは明示されたmp4a.40.2をAAC対応判定に通すが空codecではその判定を行わないことを一次ソースで確認した（https://chromium.googlesource.com/chromium/src.git/+/9cdecf0f71c6df902469a9015c8cff2e28f4ab27/third_party/blink/renderer/modules/mediarecorder/media_recorder_handler.cc）。CIのcodecフラグは次回の成果物へ記録する。

汎用MP4だけtrue・AAC falseの模擬能力で、旧ab043bfはGeneric MP4 cannot bypass unsupported AACの新しい検査に失敗し、修正後はWebMを選ぶ。映像専用MP4しかない環境は録画非対応とする。実ブラウザでもAACのみ非対応にする能力fixtureで、本物のWebM映像・非無音・2コア音声・再開・清掃が成功。WebMの未確定duration（Infinity）でも指定時刻をseekし、先頭フレームを誤検査しないようテストを修正した。

通常Chromiumの実MP4/音声とrecording-ui、PC WebKitの能力/模擬検査とrecording-uiは成功。原因を解消しなかった代替デコーダーは削除し、元のdecodeAudioDataと非無音閾値・時間範囲検査に戻した。生成動画・音源・codec能力の診断は残す。既存UIのMP4/WebM表示と8言語の録画・エラー・保存文言はそのまま意味が通り、新訳はない。READMEと配布記録を更新し、公開せずにpushとCI確認まで行う。

## 2026-10-19 CIのWindowsメディア依存関係

238ce98のCI（39237756458）は10/11成功し、録画だけが失敗。回収した音声なしMP4と能力フラグから、CIのEdge 154は明示的AACもtrueと返していたことを確認した。このため前節の汎用MP4ガードは独立した改善だが、このCI失敗の直接の解消ではない。入力サンプルは正常、既存の音声検査は失敗のまま保持されている。

CIのWindows Server 2025では既存Edgeを使うだけで、PlaywrightがChromium向けに用意するWindowsメディア依存関係を準備していなかった。公式のinstallDependenciesWindowsとinstall_media_pack.ps1を確認し（https://raw.githubusercontent.com/microsoft/playwright/main/packages/playwright-core/src/server/registry/dependencies.ts）、実録画のtest:recordingを含むChromiumジョブにだけ `playwright install-deps chromium` を追加する。これはWindows ServerでServer-Media-Foundationを導入する公式処理で、テストのスキップ・閾値緩和・codec能力の偽装は行わない。ローカルはdry-runで実行するコマンドを確認し、利用者PCのWindows機能は変更していない。導入結果とAAC実録画の成功は次のCIで確認する。アプリ本体・UI・翻訳は前コミットから変更なし。公開は引き続き保留。

## 2026-10-21 HGXローカルプレビュー（未公開）

- 上流rom64-hgx-1（e691a05b10e3ad1c6f95485ea3f539037519877a）を手動レビューして取り込み。
  既存5ファイルの最適化差分、ログ抑制、ROM所有権移転、保存形式、通信処理を維持。
- 配布依存物から独立再ビルドしJS/WASM一致。64MiB ROM、旧ステート／セーブ、
  6MiBフラッシュ、拡張RAM、メモリ確保失敗／解放、ログ、保存完了、周辺機器、GB通信が成功。
- WebブリッジHGX検査10項目（通常ROM、ROM/RAM素材、反転、LZ77、範囲外参照、
  別モジュールへのステート復元、通常ROMへの切替）が成功。
- Chromium／PC WebKitで各8描画確認が成功。両エンジンのmgba-compatibilityも成功。
- 私用PCビルドも上流のHGX検査39項目が成功。内蔵Celio通信修正の2ファイルは更新前とバイト一致。
- ユーザー提供v0.57.2は64MiB、HGX識別欄はゼロであり専用HGX2 ROMではない。
  実ROMやセーブのコピーはGit管理外のみ。専用HGX2ゲームROM、iPhone実機の描画／性能は未確認。
- UI・訳文は変更なし。専用ROM検証前の公開はRELEASE_REVIEWで停止。コミット／push／公開は未実施。

### v0.57.2実ゲームの回帰確認

HGX対応後の私用PC内蔵ネット通信と、同じHGX対応後のPalmoEMU MGBACore/RoomLinkを
独立Edge画面で接続。v0.57.2でヒトカゲLv6とピカチュウLv5を交換し、両側の手持ちの
入れ替わりまで確認した。LuaはPC側のキー入力・画像取得のみで、通信は内蔵方式。
ROM・元セーブのハッシュは検証前後で一致。専用HGX2 ROMの検証とは区別する。
記録: work/native-ack-build/hgx-0572-palmo/result.json（Git管理外）。

### 2026-10-21 提供HGXデバッグROMの実機能確認（範囲限定）

PokemonStart_v0.57.0_hg_debug_20261021.gba は64MiB、ヘッダにHGXと
0x040003E0を持つ専用ROM。Chromium／PC WebKitの製品MGBACoreで起動、
既存セーブの読込、新規ゲーム開始、入力、ステート復元を確認した。
同じROM・場面を修正版PCと未改変の公式rom64-hgx-1でも比較した。
屋内切替後の地形・表示の崩れは公式版でも再現し、PalmoEMUだけの現象ではない。
ただしROMと上流コアのどちらに原因があるかは確定していない。

PC側でHGX2ディスクリプタ（0x02002D60、BG mask 14）の生成を確認。
比較場面の隣接マップ用タイル登録数は0だったため、専用ROMの認識・起動成功と
隣接マップの拡張描画確認は区別する。隣接マップの表示・負荷の実ゲーム検証は未完了。
利用者によればマップ自体も開発中で不具合が多く、特定の検証場所の指定はない。

屋内600フレームのコア処理時間はChromium中央値4.1ms／p95 5.3ms、
PC WebKit中央値5ms／p95 10ms。直接フレーム実行の参考値であり、音声・アプリUIを
含むFPSやiPhone性能、隣接マップ拡張の負荷を保証するものではない。
測定場面のWASMヒープは182.875MiBで推移し、JS/WASM例外なし。
このデバッグROMでの通信交換、iPhone実機、全マップの確認は行っていない。

元ROM・セーブのハッシュは不変。隔離テストの全プロセスを終了し、個人ファイルは
Git管理外に保持。記録: work/hgx/real-rom/result.json。UI・訳文変更なし。
公開判断は保留し、今回の作業ではコミット・push・公開を行わない。

### 2026-10-21 実HGX ROMの隣接マップ描画・負荷確認

上記の「隣接マップは未完了」を更新する。提供されたv0.57.0 HGXデバッグROM
（SHA-256 690a0571c980c567eb73e85e4303b29208c68fad174ec0c017c5f8b42bb1e0e6）を使用。
既知のマップ／出口の不整合を避けるため、元セーブの隔離コピーだけをmap 3/1、
x1/y18へ配置した。位置・mapLayoutId・保存済みプレイヤー／同行者座標・チェックサムを
整合させ、ゲーム自身に通常の読み込みとHGX素材登録を実行させた。ROM、スクリプト、
画像素材、手持ちと元セーブは未変更。通常の未加工セーブを歩いて到達した検証とは区別する。

- BG1/2/3に268/384/116件、計768件の実際のLZ77隣接タイルが登録された。
  ゲームを動かさず描画時のHGX参照だけを一時無効にした対照では10,496画素が変化。
  登録だけでなく拡張素材が画面へ反映されていることを確認した。
- 同じステートの次フレーム、拡張有効の3,600フレーム後、境界移動入力3,600フレーム後は、
  Chromium、PC WebKit、修正版PCの静的ライブラリでRGBA全画素が完全一致。
  新規WebKit／ネイティブプロセスへの状態読込でも素材キャッシュを再構築できた。
- 修正版PC実行ファイルと未改変の公式rom64-hgx-1も、同じ登録数・地形・境界移動を確認。
  地形の崩れと逆方向の境界通過不能は共通。私用取り込みの差ではないが、ROMと上流コアの
  どちらが全原因かはこの比較だけでは断定しない。map 3/1→3/41の通過は成功した。
  反復左右入力は帰路で止まるため「10往復成功」とは扱わない。

拡張描画が有効な同一場面3,600フレームのコア処理時間（中央値／p95／最大）:

| 対象 | 中央値 | p95 | 最大 |
| --- | ---: | ---: | ---: |
| PalmoEMU Chromium | 2.5 ms | 2.9 ms | 5.7 ms |
| PalmoEMU PC WebKit | 3 ms | 4 ms | 7 ms |
| 修正版PCの同一libmgba.a | 1.864 ms | 2.698 ms | 5.285 ms |

CPU設定2倍で揃え、直接フレーム実行＋音声バッファ読出しを計測。アプリUI・音声スケジュールを
含むFPSではない。WebのWASMヒープは182.875MiBで一定、ネイティブの展開済み素材は
2件24,064 bytesのまま増加せず、定常ワーキングセットは約96.3→96.6MiB。
ロード時ピーク約160MiBとは区別する。境界通過側も画素一致・キャッシュ安定・例外なし。
ソースでもLZキャッシュは64枠×各64KiB上限、置換時／リセット／終了時の解放を確認した。

Qtのoffscreen／dummy音声条件では公式・修正版とも約44fpsだった。HGX無効の移動先でも
同程度で、拡張だけの低下ではない。通常ウィンドウの実時間60fpsやiPhone性能は保証しない。
実機iPhone、全マップ、HGXデバッグROMの通信交換は未確認。今回の範囲では私用取り込みに
起因する描画差・継続的メモリ増加・例外は見つからず、製品コードの追加修正は行っていない。

詳細: work/hgx/adjacent-validation.json（Git管理外）。元ROM・元セーブのハッシュ一致、
隔離ブラウザとPCテストプロセスの終了を確認。UI・変更通知・訳文は変更なし。
コミット・push・公開は行わず、公開前の最終確認は別途残す。

### 2026-10-21 0.3.38 HGX公開前の最終確認

利用者の新しい指示により、上記の公開保留を解除し、0.3.38として同一コミットの全CI成功後に公開する。基準はb093a62、コアはrom64-hgx-1 / e691a05b10e3ad1c6f95485ea3f539037519877a。配布WASMはa129c7a42a8f5bc5764043d9ea35cc880c0f1ba2a5b6c42f94450ee1fb058d2bで、上記の独立再ビルド・実ゲーム検証と同じもの。

実際のPalmoEMU画面でも、提供HGXデバッグROMの境界移動と「22ばんどうろ」の表示を確認した。元の新規ゲームは寝室の階段へ入れず、対象タイルの衝突属性も確認したため、元のセッションは保持したまま別オリジンの隔離環境へ検証用ステートを通常UIから読み込んだ。元セーブで寝室から歩いて到達した検証ではない。表示FPSのサンプルは59.3〜60.2、境界通過時59.9。ページエラーなし。全フレームの計測、音声の聴取、iPhone実機の確認ではない。地形の崩れは引き続き残る。記録と画像はwork/hgx/live-app-boundary-validation.jsonほか（Git管理外）。

変更通知1項目を8言語へ自動下書き生成した後、担当エージェントが全訳を原文・実装・用語集と照合して校正し、標準生成器で反映した。人間の母語話者や別エージェントの確認ではない。build-offline.cjs、check-i18n.mjsが成功。隔離Chromium／PC WebKitで、0.3.37既読状態から0.3.38通知・履歴を全9言語×320/390/844pxで確認し、文字列一致、折り返し、ボタン遷移と既読記録に問題なし。日本語／ドイツ語320px画像も目視した。ページエラー・外部要求なし。

最終のmgba-hgx.cjsは通常ROM分離、HGX生／圧縮素材、RAMパレット、不正参照の安全な代替描画、ステート復元など10検査に成功。core-auto.cjsも成功。前節の両ブラウザ・実ROM・保存互換・負荷検証に加え、公開時はGitHubのValidate Web release全ジョブの成功を必須とする。ROM・セーブ・PC私用実行ファイルは配布に含めない。

## 0.3.39 — rom128-2 / PokemonStart 0.59.0 (2026-10-23)

- Source: b3975350076fbd3d86e7dc6796cdadb0ccdb9a89. Full build and separately reconstructed distributed-source build match JS/WASM exactly (Emscripten 4.0.15). The source archive retains its historical URL.
- Core regressions: core, core-upgrade (prior HGX core states/batteries), mgba-rom128, mgba-hgx, memory, logging, allocation failure, save-completion, peripherals and GB link pass. The upstream HGX2/HGX4/OBJ256/HGZ test linked against this core passes 288 assertions; zlib deflate is included only in that fixture producer, not the distributed core.
- Supplied 128MiB PokemonStart 0.59.0: isolated desktop Chromium/Edge and PC WebKit load a copy of an older save, boot, continue, walk into the Pokemon Center, restore a real game state and re-import/export a padded 16MiB battery byte-exactly. No page errors. Original ROM/save hashes unchanged; no user content in release files. WASM capacity is 187.125MiB after the owned-ROM fix (348.5625MiB before), not a total-browser-memory measurement.
- Save relocation: source-tool comparison plus both-slot/all-3,000-record fixtures, RTC, metadata, unknown-region preservation, repeat conversion, boundary 0.59.0 and later verified W profiles, pre-boundary copy, downgrade/collision/malformed rejection. Both slots are validated before writes. Existing modern/legacy suites pass.
- Limits: no physical-iPhone validation, no all-map verification, no claim that ROM defects are fixed. PokemonStart 0.59.0 cross-emulator exchange completion has not been established in this release check; native-PC network fixes in upstream source are not presented as a verified trade result.

- End-to-end ROM update UI → Worker → storage passes in Chromium and PC WebKit for 0.49.0 and 0.57.0 → 0.59.0, including both adventures at 8MiB stride, original/backup hashes, converted-save reinspection and refusal of unchecked overwrite. Existing 0.50/0.53 update scenarios also pass. The new 0.59 browser cases use the shared assertions in a separate suite to retain bounded per-suite CI time.
- Localization: build-offline/check-i18n, all 9 languages at 320/390/844px for update notice/history, and 320px credits pass on both desktop engines. Technical core name uses 128 MiB in every language.

- Safari-oriented memory review: synchronous modern inspection borrows ordinary caller bytes and decodes only two private slot buffers, reducing cumulative large-buffer allocations for a 16MiB save from 28MiB to 6MiB. The expanded memory regression checks offset views, shared-memory snapshots, caller mutation during asynchronous conversion, all original bytes and RTC; it passes. Full old/L/W and 3,000-box relocation tests plus both browser UI/Worker 0.59 cases pass again after this change. This figure is allocated working-buffer volume, not total browser RAM.
- HGX review: source caches decoded HGZ resources and palettes rather than inflating per scanline; resource data is bounded by upstream 128MiB and freed on renderer reset. Current-frame resources must not be evicted merely to lower the cap, so no arbitrary rendering-memory limit was substituted. Actual iPhone peak RAM remains unverified.

- Repeated-route desktop WebKit check: ten movement-input cycles around the Pokemon Center entrance at the normal 2x game clock keep WASM capacity at 187.125MiB (0MiB growth); sampled native-frame medians are 2–6ms. This is a desktop native-frame measurement, not Safari/iPhone FPS or total browser memory.

- Initial full CI (39906489983 / 909e43b) found two stale pre-rom128 assertions: rom-memory rejected exactly 128MiB, and rom-zip rejected a 64MiB+1 GBA entry. The tests now reject 128MiB+1 before native allocation/ZIP extraction, accept the declared 128MiB boundary, and still reject a declared-size/payload mismatch. Existing read cancellation, quota rollback, duplicate/save preservation and CRC checks remain. Both suites pass in isolated Chromium and PC WebKit. No product logic, UI or translations changed in this follow-up; full CI is required again for the follow-up commit.
