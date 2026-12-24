# فهرست دروازه‌های برداری (GATES INDEX)

هر دور با یک دروازهٔ برداری بسته می‌شود که **همان کلاس خطا** را قفل می‌کند و با یک
جهشِ قرمز اثبات شده است. این فهرست مرجع یکتاست: اگر گیت حذف یا بی‌اثر شود،
`tests/gateIndexGate.test.tsx` قرمز می‌شود.

| گیت | شناسه | فایل | تست | جهش |
|---|---|---|---|---|
| G1 | `STAFF_WRITES_403` | `mp-app/backend/tests/integration/test_staff_ownership_gate.py` | ۷۰ | M1, M2, M16 |
| G2 | `STAFF_ROUTE_COMPLETENESS` | `mp-app/studio/tests/staffRouteCompletenessGate.test.ts` | ۴ | M7 |
| G3 | `UI_LIBRARY_BUDGET` | `mp-app/studio/tests/uiLibraryGate.test.ts` | ۴ | Q11-budget |
| G4 | `MEMBER_CHAT_NO_OPTIMISTIC` | `mp-app/studio/tests/memberChatGate.test.tsx` | ۷ | M12b |
| G5 | `PAYMENT_NO_APPROVE` | `mp-app/studio/tests/paymentNoApproveGate.test.tsx` | ۳ | M13a, M13b |
| G6 | `BOOKING_STATUS_FROM_SERVER` | `mp-app/studio/tests/staffClassesGate.test.tsx` | ۹ | M14, M15b |
| G7 | `RECEIPT_REVIEW_CONTRACT` | `mp-app/studio/tests/receiptReviewGate.test.tsx` | ۴ | M17, M18b |
| G8 | `PROGRAM_REVIEW_SERVER_TRUTH` | `mp-app/studio/tests/programReviewGate.test.tsx` | ۴ | M19, M20 |
| G9 | `MONEY_SERVER_SOURCE` | `mp-app/studio/tests/moneySourceGate.test.tsx` | ۵ | M21, M22 |
| G10 | `A11Y_KEYBOARD_AND_RTL` | `mp-app/studio/tests/a11yKeyboardGate.test.tsx` | ۴ | M23, M24 |
| G11 | `GATE_INDEX_COMPLETE` | `mp-app/studio/tests/gateIndexGate.test.tsx` | ۷ | M25, M26, M27 |
| G12 | `SEC09_ROLE_MATRIX` | `mp-app/backend/tests/integration/test_sec09_role_matrix_gate.py` | ۹۹۷ | M28 |
| G13 | `RETENTION_POLICY_HONOURED` | `mp-app/backend/tests/integration/test_retention_gate.py` | ۷ | M29, M86, M87 |
| G14 | `SEC09_POLICY_DENIED` | `mp-app/backend/tests/integration/test_sec09_policy_gate.py` | ۶ | M31, M32 |
| G15 | `SENSITIVE_FIELD_SCOPING` | `mp-app/backend/tests/integration/test_sensitive_field_gate.py` | ۴ | M33, M34 |
| G16 | `COVERAGE_THRESHOLDS_PINNED` | `mp-app/backend/tests/integration/test_coverage_gate.py` | ۶ | M35 |
| G17 | `SAFETY_SCREEN_GATE` | `mp-app/backend/tests/integration/test_m56_safety_gate.py` | ۸ | M36 |
| G18 | `FACE_SELF_ENROLL` | `mp-app/backend/tests/integration/test_m61_face_member_gate.py` | ۵ | M37 |
| G19 | `FINANCE_GRANT_MATRIX` | `mp-app/backend/tests/integration/test_sec02_grants_gate.py` | ۲۲ | M38 |
| G20 | `SESSION_POLICY_AND_REVOCATION` | `mp-app/backend/tests/integration/test_sec04_session_gate.py` | ۶ | M39 |
| G21 | `OTP_LOGIN_CONTRACT` | `mp-app/backend/tests/integration/test_sec05_otp_gate.py` | ۸ | M40 |
| G22 | `IDENTITY_FROM_SERVER` | `mp-app/backend/tests/integration/test_sec07_identity_gate.py` | ۵ | M41 |
| G23 | `STUDIO_ROUTE_GUARD` | `mp-app/studio/tests/staffAuthGuardGate.test.ts` | ۵ | M42 |
| G24 | `VERIFY_AUDIT_COMPLETENESS` | `mp-app/backend/tests/integration/test_audit_actor_gate.py` | ۳ | M53 |
| G26 | `WEB_RUNTIME_BOUNDARY` | `mp-app/studio/tests/webRuntimeBoundaryGate.test.ts` | ۴ | M54 |
| G27 | `DEEP_LINK_AND_RETURN` | `mp-app/studio/tests/deepLinkReturnGate.test.ts` | ۴ | M55 |
| G28 | `PRIVACY_NO_SECRET_LOGGING` | `mp-app/studio/tests/privacyNoSecretLoggingGate.test.ts` | ۴ | M56 |
| G25 | `INV_CROSSWALK_ACCEPTANCE` | `mp-app/backend/tests/integration/test_inv_acceptance_gate.py` | ۱۴ | M43…M50, M76, M77 |
| G29 | `OPS_ALERT_COVERAGE` | `mp-app/backend/tests/integration/test_ops_alert_gate.py` | ۱۱ | M58, M59 |
| G30 | `PRODUCTION_CONFIG_VALIDATOR` | `mp-app/backend/tests/integration/test_production_config_gate.py` | ۱۶ | M60 |
| G31 | `EVIDENCE_BUNDLE_MANIFEST` | `mp-app/backend/tests/integration/test_evidence_bundle_gate.py` | ۸ | M61 |
| G32 | `ALERT_METRICS_EXPORTED` | `mp-app/backend/tests/integration/test_alert_metrics_gate.py` | ۱۰ | M62, M63, M64 |
| G33 | `STATUS_MATRIX_HONEST` | `mp-app/backend/tests/integration/test_status_matrix_gate.py` | ۹ | M65, M66 |
| G34 | `PARTIAL_HONESTY` | `mp-app/backend/tests/integration/test_partial_honesty_gate.py` | ۷ | M67 |
| G35 | `WEB_SHELL_CONTRACT` | `mp-app/studio/tests/webShellContractGate.test.ts` | ۹ | M68 |
| G36 | `RECEIPT_PRIVACY` | `mp-app/backend/tests/integration/test_receipt_privacy_gate.py` | ۶ | M69 |
| G37 | `CARD_TO_CARD_ONLY` | `mp-app/backend/tests/integration/test_card_to_card_gate.py` | ۷ | M70, M72, M73 |
| G38 | `TELEMETRY_MINIMUM` | `mp-app/backend/tests/integration/test_telemetry_minimum_gate.py` | ۴ | M71 |
| G39 | `FAMILY_AUDIT_COMPLETE` | `mp-app/backend/tests/integration/test_family_audit_gate.py` | ۱۰ | M74, M75 |
| G40 | `RELEASE_READINESS_HONEST` | `mp-app/backend/tests/integration/test_release_readiness_gate.py` | ۱۵ | M78…M82 + M107, M108 |
| G41 | `PUSH_VAPID_BINDING` | `mp-app/backend/tests/integration/test_push_vapid_gate.py` | ۶ | M83 |
| G42 | `OFFLINE_SCOPE_HONOURED` | `mp-app/studio/tests/offlineScopeGate.test.ts` | ۷ | M84 |
| G43 | `OFFLINE_CACHE_ENCRYPTED` | `mp-app/studio/tests/offlineCacheGate.test.ts` | ۵ | M88 |
| G44 | `SECURITY_SIGNALS_VISIBLE` | `mp-app/backend/tests/integration/test_security_signals_gate.py` | ۶ | M89, M90 |
| G45 | `GITLEAKS_IGNORE_WELL_FORMED` | `mp-app/backend/tests/integration/test_gitleaks_ignore_gate.py` | ۳ | M91, M92, M93 (M94 عمداً سبز) |
| G46 | `TREE_SCAN_SEPARATE_FROM_HISTORY` | `mp-app/backend/tests/integration/test_gitleaks_scan_topology_gate.py` | ۴ | M95, M96, M97, M98 (+M99 کنترلی) |
| G47 | `BACKUP_ENCRYPTED_AT_REST` | `mp-app/backend/tests/integration/test_backup_encryption_gate.py` | ۸ | M100…M103, M112b, M113 |
| G48 | `DEPLOYMENT_PROFILE` | `mp-app/backend/tests/integration/test_deployment_profile_gate.py` | ۵ | M104, M105, M106 |
| G49 | `MUTATION_SCORE_READER_IS_HONEST` | `mp-app/backend/tests/integration/test_mutation_score_gate.py` | ۵ | M109, M110, M111 |
| G50 | `CONTENT_SECURITY_POLICY` | `mp-app/studio/tests/contentSecurityGate.test.ts` | ۷ | M114 |
| G51 | `A11Y_AXE_RATCHET` | `mp-app/studio/tests/a11yRatchetGate.test.tsx` | ۲ | M115 |
| G52 | `MOTION_REDUCED_RESPECTED` | `mp-app/studio/tests/motionRespectGate.test.ts` | ۶ | M116، M124 |
| G53 | `VISUAL_BASELINE_PINNED` | `mp-app/studio/tests/visualBaselineGate.test.ts` | ۵ | M117، M120 |
| G54 | `RAW_PALETTE_RATCHET` | `mp-app/studio/tests/rawPaletteGate.test.ts` | ۲ | M119 |
| G55 | `KNOWLEDGE_MAP_CURRENT` | `mp-app/studio/tests/knowledgeMapGate.test.ts` | ۳ | M121 |
| G56 | `BRAND_SINGLE_SOURCE` | `mp-app/studio/tests/brandGate.test.ts` | ۶ | M122، M123 |
| G57 | `BUNDLE_BUDGET_RATCHET` | `mp-app/studio/tests/bundleBudgetGate.test.ts` | ۴ | M125 |

> **کشف پویا، دو ریشه (دور ۱۰ + دور ۱۳):** `tests/gateIndexGate.test.tsx` هیچ فهرست
> دستی ندارد و **هر دو ریشه** را می‌کشد:
>
> - `mp-app/studio/tests/*Gate.test.ts(x)`
> - `mp-app/backend/tests/integration/test_*_gate.py`
>
> و **دو طرفه** می‌سنجد (کشف‌شده⊆فهرست، و هر ردیف ⇒ فایل موجود + ≥۲ تست + ستون جهش).
> رگرسیونش با ورودی سنتتیک در **هر دو ریشه** تست می‌شود (`zzNewGate.test.tsx` و
> `test_zz_new_gate.py`).
>
> **چه چیزی را گرفت:** ریشهٔ Backend در همان اولین اجرا سه گیت ثبت‌نشده را پیدا کرد
> (`test_coverage_gate.py`, `test_m56_safety_gate.py`, `test_m61_face_member_gate.py`) ⇒
> G16–G18 با جهش تازهٔ M35–M37. همچنین `test_sec09_role_matrix.py` به `_gate.py` تغییر نام
> یافت تا الگوی نام‌گذاری backend یکدست شود (بدون استثنا در کشف).
>
> شمارش «تست» از خودِ فایل‌ها در `tests/gateIndexGate.test.tsx` بازخوانی و با این جدول
> تطبیق داده می‌شود (حدِ پایین، نه سقف)؛ اگر فایلی برود یا خالی شود، گیت قرمز می‌شود.

> **G50–G53 (دور ۲۶، تصمیم مالک `D-1` = «هر چهار گیت»):** این چهار سنجه از قبل
> تست داشتند ولی دروازه نبودند؛ با نام‌گذاری `*Gate` وارد کشف پویا شدند و هر
> کدام یک میوتیشن نام‌دار دارد (`M114…M117`) که در `scripts/quality/prove_mutations.py`
> اجرا و اثبات می‌شود:
>
> - **G50** — رشتهٔ CSP در nginx و Electron یکی است، سیاست حداقل‌ها را دارد،
>   و `/sw.js` با `no-store` سرو می‌شود (M114: افزودن مبدأ بیگانه به `script-src`).
> - **G51** — ratchet دسترس‌پذیری: baseline فقط می‌تواند بهتر شود (M115: یک ردیف
>   دروغ به baseline).
> - **G52** — احترام به «کاهش حرکت»: هیچ فایل تازه‌ای `framer-motion` را بدون
>   پریست import نمی‌کند (M116: فایل تازه با import خام). **به‌روزرسانی Wave 4.3
>   (T-33):** دو تست تازه (۶ در کل) — رده‌های `T1/T2/T3` منبع یکتای مدت‌اند و در
>   reduced صفر می‌شوند، و هیچ صفحه/کامپوننتی `duration` عددی غیرصفر یا `ease`
>   دستی ندارد. اثبات: **M124** — برگرداندن `duration: 0.5` به Members دروازه را
>   قرمز می‌کند.
> - **G53** — baseline بصری پین‌شده است: `profile.json` با `PROFILE` اسکریپت
>   عکس‌گیری عدد‌به‌عدد یکی است و `screens_diff` مقایسهٔ دو پروفایل را رد می‌کند
>   (M117: تغییر عرض دسکتاپ در اسکریپت).

> **G56 (Wave 4.1، T-28/T-29): نشان برند یک منبع دارد و کپی، کلیشه ندارد.**
> پیش از این علامت سه نسخه داشت (حرف «MP» در سایدبار، SVG صاعقه در پوستهٔ عضو،
> آیکون antd در ورود) و یک کاشی سایدبار ادعای بی‌منبع «همه‌چیز فعال است» می‌کرد.
> گیت: کلاس `mp-brand-mark` فقط در `src/components/brand/BrandMark.tsx` و
> `src/styles/liquid-glass.css`، هیچ `>MP<`/`ThunderboltFilled` در سطوح، سه سطح
> برند از همان ماژول، و فهرست عبارت‌های تزئینی در کد = ۰. اثبات: **M122** —
> بازگرداندن `MP` به سایدبار، دروازه را قرمز می‌کند.
> **به‌روزرسانی Wave 4.2 (T-30/T-34):** دو تست تازه (۶ در کل) وردمارک ورود را قفل
> می‌کنند: `BrandWordmark` از ماژول برند با `aria-label="Muscle Paradise"`، ورود
> یک‌باره (iteration = 1) و outline روی hover، و خاموشی انیمیشن/ترنزیشن در
> `prefers-reduced-motion`. `TechText` از react-bits vendor نشد چون مجوز upstream
> «MIT + Commons Clause» و غیر OSI است. اثبات: **M123** — حذف شرط reduced-motion از
> `BrandWordmark` دروازه را قرمز می‌کند.

> **G55 (دور ۲۷): نقشهٔ دانش از کد ساخته می‌شود، نه از حافظه.** صفحهٔ اصلی مخزن
> ادعا می‌کند «هر دکمه، هر endpoint، هر جدول» را نشان می‌دهد؛ چنین ادعایی فقط وقتی
> راست است که سند از منابع تولید شود: `scripts/interaction_map.py` (سطح/کنترل/تست)،
> `routes.json` (عملیات/نگهبان/نقش)، `roleNav.ts` (نقش هر صفحه)، `db/models`
> (جدول‌ها)، `GATES-INDEX` (دروازه‌ها). `--check` سه چیز را می‌سنجد: سند، بلوک
> README، و JSON. اثبات: **M121** — یک عدد در سند دست‌کاری شود، دروازه قرمز می‌شود.

> **G54 (دور ۲۶، تصمیم `D-6` = پالت بیرونی):** سقف `122` کلاس رنگ خامِ Tailwind در
> `mp-app/studio/src`. **به‌روزرسانی:** این عدد نقشهٔ شروع بود؛ با جایگزینی `emerald-*` (T-27) سقف به ۸۳ و
> سپس در بازنشانی پالت (WC-001، نسخهٔ ۱٫۲٫۰) به **۸** رسید. عدد فعلی `PINNED_TOTAL = 8` در
> `tests/rawPaletteGate.test.ts` است. وقتی پالت از سبز به بنفش رفت، بنر به‌روزرسانی هنوز
> `emerald-500/30` و `gray-900/90` داشت و هیچ تستی آن را نمی‌دید. قاعده مثل G51 است:
> سقف فقط پایین می‌آید. به‌همین‌دلیل G54 با هفت رنگِ خام «صفر» شروع نشد؛ مهاجرت
> دسته‌ای، معنا (سبز = موفقیت در جایی، امتیاز خوب در جای دیگر) را قربانی می‌کرد.


## فهرست تصمیم‌های معماری (ADR)

هشت تصمیم پذیرفته‌شده در `docs/MuscleParadise/adr/`. این فهرست در ۲۰۲۶-۱۲-۱۱ اضافه شد چون `COM-03` نشان داد هیچ ADR از این سند ارجاع نمی‌گرفت؛ تصمیم بود و کسی مسیرش را پیدا نمی‌کرد.

| شناسه | تصمیم | فایل |
|---|---|---|
| ADR-001 | مونولیت ماژولار به‌جای میکروسرویس | [001-modular-monolith.md](adr/001-modular-monolith.md) |
| ADR-002 | SQLite در ابتدا، با مسیر مهاجرت به PostgreSQL | [002-sqlite-with-postgres-migration.md](adr/002-sqlite-with-postgres-migration.md) |
| ADR-003 | موتور قواعد قطعی به‌جای LLM برای تصمیم بار تمرینی | [003-rules-engine-over-llm.md](adr/003-rules-engine-over-llm.md) |
| ADR-004 | YuNet/SFace به‌جای InsightFace برای تشخیص چهره | [004-yunet-sface-face-recognition.md](adr/004-yunet-sface-face-recognition.md) |
| ADR-005 | مرز محدود و غیرمحصولی n8n | [005-n8n-boundary.md](adr/005-n8n-boundary.md) |
| ADR-006 | PWA مشترک React بر پایهٔ Studio | [006-shared-react-pwa.md](adr/006-shared-react-pwa.md) |
| ADR-007 | PWA مشترک، رابط اصلی انتشار اول | [007-pwa-primary-release.md](adr/007-pwa-primary-release.md) |
| ADR-008 | نگهداری و پاک‌سازی دادهٔ challenge تغییر شماره | [008-phone-change-challenge-retention.md](adr/008-phone-change-challenge-retention.md) |

> تصمیم تازه = فایل تازه از [TEMPLATE.md](adr/TEMPLATE.md) و یک ردیف در همین جدول. ADR پذیرفته‌شده بی‌صدا ویرایش نمی‌شود؛ تصمیم جدید به‌صورت superseding ثبت می‌شود.
