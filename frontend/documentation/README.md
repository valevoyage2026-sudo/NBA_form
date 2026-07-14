# NBA Criteria 4 Frontend Documentation

This directory contains a premium, single-page Next.js dashboard specifically designed to collect, validate, and compute data for **NBA Criteria 4 (Students' Performance)**.

---

## 📂 Folder Structure

```
frontend/
├── documentation/
│   └── README.md              # This documentation file
├── src/
│   └── app/
│       ├── globals.css        # Global CSS stylesheet (SaaS styling theme)
│       ├── layout.js          # Next.js Root Layout containing page metadata
│       └── page.js            # Main dashboard component (Accordions, State, Calculations)
├── package.json               # Node.js dependencies & scripts
└── next.config.mjs            # Next.js configuration
```

---

## 🛠️ Technology Stack & Styling

- **Framework:** Next.js (App Router, React)
- **Styling:** Tailwind CSS v4.0 + Custom Vanilla CSS classes (such as `.glass-card`, `.nba-table`, and `.nba-input`)
- **Theme:** Enterprise SaaS layout inspired by modern platforms (Stripe, Linear, Vercel)
  - Light background (`#F8FAFC`)
  - White card components with slate borders (`#E2E8F0`)
  - Royal blue primary accent (`#2563EB`)
  - High-contrast slate typography (`#0F172A`)
  - Soft-blue table headers (`#EFF6FF`)

---

## 🧮 Calculations Engine (Real-time)

The dashboard computes all required indices on the client side:
1. **Total Admitted:** Calculated dynamically in Table 4A as `N1 + N2 + N3 + N4`.
2. **Multiple Entry/Exit Totals:**
   - Total Entries (N5) = `N52 + N53 + N54`
   - Total Exits (N6) = `N61 + N62 + N63`
3. **Cohort Size (A*):** Calculated in Table 4C and Section 4.2 as `N1 + N2 + N3 + N4 + N5 - N6`. It automatically enforces the NBA floor rule:
   $$\text{Adjusted Cohort } (A^*) = \max(\text{Cohort Total}, N_{\text{sanctioned}} + N_{2,\text{lateral}})$$
4. **Enrolment Ratio (ER):** Calculated in Section 4.1 as `(N1 + N4) / N * 100`.
5. **Success Rate (SR):** Calculated in Section 4.2 as `(B / A*) * 100`, where $B$ is the number of IV Year Graduates loaded from Table 4C.
6. **Academic Performance Index (API):** Calculated in Sections 4.3 – 4.5 as $X \times (Y / Z)$ where:
   - $X$ = Mean GPA of successful students
   - $Y$ = Successful students
   - $Z$ = Appeared students
7. **Placement Index (P):** Calculated in Section 4.6 as `((Placed (X) + Higher Studies (Y) + Entrepreneurship (Z)) / FS*) * 100`. Enforces the final year floor rule:
   $$\text{Adjusted FS } (FS^*) = \max(FS_{\text{reported}}, N_{\text{sanctioned}} + N_{2,\text{lateral}})$$

---

## 🔀 Database Mapping API Integration

When the user clicks "Sync with DB", the frontend collects the React states and fires a POST request with the following JSON schema groups. The backend developer will map these to their respective SQL tables:

### 1. Admissions Data (Table 4A & 4B)
- **JSON Field:** `admissions`
- **Database Table:** `admission_statistics` & `multiple_entry_exit_statistics`
- **Fields:** `n`, `n1`, `n2`, `n3`, `n4`, `n52`, `n53`, `n54`, `n61`, `n62`, `n63`.

### 2. Cohort Progression (Table 4C)
- **JSON Field:** `cohorts`
- **Database Table:** `cohort_progression`
- **Fields:** `entry_year`, `graduated_year1`, `graduated_year2`, `graduated_year3`, `graduated_year4`.

### 3. Academic Performance (Section 4.3, 4.4, 4.5)
- **JSON Field:** `performance`
- **Database Table:** `academic_performance`
- **Fields:** `study_year`, `academic_year`, `mean_gpa` (X), `successful_students` (Y), `appeared_students` (Z).

### 4. Placements & Career stats (Section 4.6)
- **JSON Field:** `placements`
- **Database Table:** `placement_statistics`
- **Fields:** `academic_year`, `placed_students` (X), `higher_studies` (Y), `entrepreneurship` (Z).

### 5. Professional Societies & Clubs (Section 4.7)
- **JSON Field:** `professional_societies`, `organized_events`, `student_participation`
- **Database Tables:** `professional_societies`, `organized_events`, `student_participation`
