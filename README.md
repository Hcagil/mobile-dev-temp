# Template Mobil Uygulama Reposu (Template Mobile App Repo)

Bu repo, geliştirme başlamadan önce **kalite bariyerleri (quality gates)** ve **CI/DevOps** standartlarını hazır eden bir **şablon (template)**’dir. Kod yokken bile lint/format, güvenlik ve sürümleme akışları çalışır.

---

## Neler Var (What’s Included)

- **ESLint v9 Flat Config** (`eslint.config.cjs`) + **Expo preset (eslint-config-expo/flat)** + **Prettier**
- **Husky + lint-staged (pre-commit hook)** → commit öncesi `prettier --write` + `eslint --fix` (otomatik düzeltme / auto-fix)
- **CI (GitHub Actions)** → **Lint (CI)** _required check_ (Prettier ayrı zorunlu değil)
- **Trivy (security)** → PR’da `fs` taraması, `HIGH,CRITICAL` → zafiyette **fail**, rapor artifact
- **Semantic PR Title** (Conventional-like başlık denetimi)
- **Release (ddmmyy.commitnumber)** → otomatik tag + GitHub Release
- **Repo hijyeni (repo hygiene)** → PR/Issue şablonları, Dependabot

---

## Dizin Yapısı (Directory Layout)

```
.github/
  ISSUE_TEMPLATE/
    bug-report.md
    feature-request.md
    config.yml
  workflows/
    ci.yml
    release.yml
    semantic-pr.yml
    trivy-review.yml
  dependabot.yml
.husky/
  pre-commit
eslint.config.cjs
package.json
package-lock.json
README.md
VERIFY.md
```

---

## Komutlar (Scripts)

| Komut (Command)                   | Ne yapar (What)                               | value/variants                |
| --------------------------------- | --------------------------------------------- | ----------------------------- |
| `npm run fmt`                     | Prettier ile yaz (format/write).              | Profil: `.prettierrc` (varsa) |
| `npm run fmt:check`               | Prettier farkında **fail** (CI’da opsiyonel). | Yerel kalite kontrol          |
| `npm run lint`                    | ESLint (flat config) çalıştırır.              | Lokal                         |
| `npm run lint:ci`                 | ESLint `--max-warnings=0` (**fail**).         | **CI required check**         |
| `npm run typecheck` _(opsiyonel)_ | TS tip kontrolü (`tsc --noEmit`).             | `tsconfig.json` eklendiğinde  |

---

## Lint & Format (Lint/Format)

- **Flat Config (ESLint v9+)**: `eslint.config.cjs` + `globalIgnores([...])`  
  _(Not: `.eslintignore` kullanılmaz.)_
- **Pre-commit (Husky + lint-staged)**: yalnız **staged** dosyalara `prettier --write` ve `eslint --fix` (sessiz oto-düzeltme).
- **CI**: “Lint (CI)” zorunlu; Prettier check **zorunlu değil** (istenirse eklenebilir).

---

## Güvenlik (Security) – Trivy

| Özellik (Feature)                         | Açıklama (Description)                                      | value/variants              |
| ----------------------------------------- | ----------------------------------------------------------- | --------------------------- |
| Tetikleyici (Trigger)                     | PR: `opened`, `synchronize`, `reopened`, `ready_for_review` | `pull_request`              |
| Tarama tipi (Scan type)                   | Dosya sistemi (fs)                                          | `scan-type: fs`             |
| Şiddet (Severity)                         | Yüksek ve Kritik (HIGH, CRITICAL)                           | `severity: "HIGH,CRITICAL"` |
| Sabitlenmemişleri yoksay (Ignore unfixed) | Evet                                                        | `ignore-unfixed: true`      |
| Hata kodu (Exit code)                     | Zafiyette PR’ı kır                                          | `exit-code: "1"`            |
| Çıktı (Output)                            | `trivy.txt` + artifact                                      | `format: table`             |

---

## Sürümleme (Versioning) – `ddmmyy.commitnumber`

| Kural (Rule)    | Açıklama (Description)                 | value/variants            |
| --------------- | -------------------------------------- | ------------------------- |
| Etiket (Tag)    | `gün(2)ay(2)yıl(2).commit_sayısı`      | Örn: `011025.37`          |
| Tarih (Date)    | UTC gün/ay/yıl                         | `date -u +"%d%m%y"`       |
| Sayaç (Counter) | `git rev-list --count HEAD`            | Tüm geçmiş commit sayısı  |
| Release         | Tag + GitHub Release (otomatik notlar) | `ncipollo/release-action` |

---

## PR Başlığı (Semantic PR Title)

| Kural (Rule)        | Açıklama (Description)                                         | value/variants                        |
| ------------------- | -------------------------------------------------------------- | ------------------------------------- |
| Tipler (types)      | `feat, fix, chore, docs, ci, refactor, perf, test`             | `requireScope: false`                 |
| Konu (subject)      | Boş olamaz                                                     | `subjectPattern: ".+"`                |
| Davranış (Behavior) | Uygunsuz başlık → check **fail/uyarı** (action konfigine göre) | `amannn/action-semantic-pull-request` |

---

## Branch & Commit

| Konu (Topic)                   | Kural (Rule)                 | value/variants            |
| ------------------------------ | ---------------------------- | ------------------------- |
| Branch adları (Branch names)   | `feat/*`, `fix/*`, `chore/*` | Örn: `feat/lint-setup`    |
| Merge                          | **Squash**                   | Temiz tarihçe             |
| Commit mesajı (Commit message) | **Conventional Commits**     | `chore(ci): enforce lint` |

---

## Kullanım (How to Use This Template)

1. **Use this template** ile yeni repo oluştur.
2. Settings → Branches → `main` → **Require status checks**: _Lint (CI)_’yi işaretle.
3. PR aç → Lint (CI), Trivy ve Semantic PR Title otomatik çalışır.
4. Yayın (Release) için `main`’e push → `ddmmyy.commitnumber` tag + GitHub Release oluşur.

---

## Doğrulama (Verify)

```bash
npm run fmt:check     # Prettier fark kontrol
npm run lint          # ESLint (lokal)
npm run lint:ci       # ESLint (CI modu, uyarıda bile fail)

# Pre-commit hızlı test (iz bırakmadan)
echo "x  " >> README.md && git add README.md && git commit -m "test: pre-commit" || true
git reset --soft HEAD~1 && git restore --staged README.md && git restore README.md
```

---

## Kimler Kullanabilir? (Who Can Use This Template)

- **React Native / Expo** ile mobil uygulamaya başlayacak ekipler (JS/TS).
- Daha kod yazmadan **lint/format/PR kalite** korumalarını devreye almak isteyen projeler.
- **Kurumsal takımlar**: PR denetimi, güvenlik (Trivy), semantik PR başlığı ve basit **tarih+sayaç** sürümleme isteyenler.
- **Eğitim / PoC**: CI ve kalite akışını uygulama kodu olmadan göstermek isteyenler.

---
