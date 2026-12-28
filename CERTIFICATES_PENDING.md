# HazelBridge Certificates Tracker

This file tracks which active website pages already have their final sample certificate image and which pages still need a certificate added.

## Completed (New Certificates Added)

| Page | Route | Data File | Certificate File |
| :--- | :--- | :--- | :--- |
| Dunster Business School — DBA | `/doctoral/dunster-dba` | `src/data/dunsterDbaData.js` | `public/certificates/dunster-dba.jpg` |
| Dunster Business School — PhD | `/doctoral/dunster-phd` | `src/data/dunsterPhdData.js` | `public/certificates/dunster-phd.jpg` |

## Pending (Certificates Needed — Old Certificates Removed / Placeholders Shown)

### 1. University Programme Pages
- **Kennedy University — DBA** (`/doctoral/kennedy-dba`)
  - File: `src/data/kennedyDbaData.js` (`credentials`)
  - Status: Old sample certificate removed; showing placeholder (`Certificate Preview Coming Soon`).
- **Kennedy University — PhD** (`/doctoral/kennedy-phd`)
  - File: `src/data/kennedyPhdData.js` (`credentials`)
  - Status: Old sample certificate removed; showing placeholder (`Certificate Preview Coming Soon`).
- **Kennedy University — Honorary Doctorate** (`/doctoral/kennedy-honorary`)
  - File: `src/data/kennedyHonoraryData.js` (`credentials`)
  - Status: Old sample certificate removed; showing placeholder (`Certificate Preview Coming Soon`).
- **Dunster Business School — Honorary Doctorate** (`/doctoral/dunster-honorary`)
  - File: `src/data/dunsterHonoraryData.js` (`credentials`)
  - Status: Showing placeholder (`Certificate Preview Coming Soon`).
- **London School of Business & Science (LSBS) — Honorary Doctorate** (`/doctoral/lsbs-honorary`)
  - File: `src/pages/LsbsHonoraryPage.jsx` / `src/data/lsbsHonoraryData.js`
  - Status: No dedicated certificate preview section added yet.

### 2. Doctoral Overview Pages
- **All DBA Programs Overview** (`/doctoral/dba`)
  - File: `src/data/allDbaData.js` (`sampleMaterials.preview`)
  - Status: Showing generic banner card placeholder (`Sample Doctoral Certificate`).
- **All PhD Programs Overview** (`/doctoral/phd`)
  - File: `src/data/allPhdData.js` (`certificateShowcase`)
  - Status: Old sample certificate removed; showing placeholder (`Certificate Preview Coming Soon`).
- **Post-Doctoral Fellowship Overview** (`/doctoral/post-doctorate`)
  - File: `src/data/postDoctorateData.js` (`sampleCertificate.preview`)
  - Status: Showing generic banner card placeholder (`Certificate Sample / Fellowship Certificate`).
