"use client";

import { useState, useEffect } from "react";

export default function Home() {
  // Core config state
  const [cay, setCay] = useState("2023-24");

  // State representing academic years mapping
  // Dynamically computed whenever CAY changes
  const [years, setYears] = useState({
    CAY: "2023-24",
    CAYm1: "2022-23",
    CAYm2: "2021-22",
    CAYm3: "2020-21",
    CAYm4: "2019-20",
    CAYm5: "2018-19",
    CAYm6: "2017-18"
  });

  const decrementYear = (yearStr) => {
    const parts = yearStr.split("-");
    if (parts.length !== 2) return "";
    const start = parseInt(parts[0]);
    const end = parseInt(parts[1]);
    return `${start - 1}-${(end - 1).toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const y = cay;
    const ym1 = decrementYear(y);
    const ym2 = decrementYear(ym1);
    const ym3 = decrementYear(ym2);
    const ym4 = decrementYear(ym3);
    const ym5 = decrementYear(ym4);
    const ym6 = decrementYear(ym5);

    setYears({
      CAY: y,
      CAYm1: ym1,
      CAYm2: ym2,
      CAYm3: ym3,
      CAYm4: ym4,
      CAYm5: ym5,
      CAYm6: ym6
    });
  }, [cay]);

  // Accordion active state
  const [activePanel, setActivePanel] = useState("4a_4b");

  const togglePanel = (panelName) => {
    setActivePanel(activePanel === panelName ? null : panelName);
  };

  // CLEAN BLANK STATE DEFINITIONS (NO DUMMY DATA)
  // Admission Statistics (Table 4A & 4B)
  const [admissions, setAdmissions] = useState({
    CAY: { n: "", n1: "", n2: "", n3: "", n4: "", n52: "", n53: "", n54: "", n61: "", n62: "", n63: "" },
    CAYm1: { n: "", n1: "", n2: "", n3: "", n4: "", n52: "", n53: "", n54: "", n61: "", n62: "", n63: "" },
    CAYm2: { n: "", n1: "", n2: "", n3: "", n4: "", n52: "", n53: "", n54: "", n61: "", n62: "", n63: "" },
    CAYm3: { n: "", n1: "", n2: "", n3: "", n4: "", n52: "", n53: "", n54: "", n61: "", n62: "", n63: "" },
    CAYm4: { n: "", n1: "", n2: "", n3: "", n4: "", n52: "", n53: "", n54: "", n61: "", n62: "", n63: "" },
    CAYm5: { n: "", n1: "", n2: "", n3: "", n4: "", n52: "", n53: "", n54: "", n61: "", n62: "", n63: "" },
    CAYm6: { n: "", n1: "", n2: "", n3: "", n4: "", n52: "", n53: "", n54: "", n61: "", n62: "", n63: "" }
  });

  const handleAdmissionChange = (yearKey, field, val) => {
    const numericVal = val === "" ? "" : Math.max(0, parseInt(val) || 0);
    setAdmissions((prev) => ({
      ...prev,
      [yearKey]: {
        ...prev[yearKey],
        [field]: numericVal
      }
    }));
  };

  // Cohort Progression & Graduation (Table 4C)
  const [cohortProgression, setCohortProgression] = useState({
    CAY: { y1: "", y2: "", y3: "", y4: "" },
    CAYm1: { y1: "", y2: "", y3: "", y4: "" },
    CAYm2: { y1: "", y2: "", y3: "", y4: "" },
    CAYm3: { y1: "", y2: "", y3: "", y4: "" },
    CAYm4: { y1: "", y2: "", y3: "", y4: "" },
    CAYm5: { y1: "", y2: "", y3: "", y4: "" },
    CAYm6: { y1: "", y2: "", y3: "", y4: "" }
  });

  const handleCohortChange = (yearKey, field, val) => {
    const numericVal = val === "" ? "" : Math.max(0, parseInt(val) || 0);
    setCohortProgression((prev) => ({
      ...prev,
      [yearKey]: {
        ...prev[yearKey],
        [field]: numericVal
      }
    }));
  };

  // Academic Performance (Sections 4.3, 4.4, 4.5)
  const [academicPerformance, setAcademicPerformance] = useState({
    y1: {
      CAYm1: { x: "", y: "", z: "" },
      CAYm2: { x: "", y: "", z: "" },
      CAYm3: { x: "", y: "", z: "" }
    },
    y2: {
      CAYm1: { x: "", y: "", z: "" },
      CAYm2: { x: "", y: "", z: "" },
      CAYm3: { x: "", y: "", z: "" }
    },
    y3: {
      CAYm1: { x: "", y: "", z: "" },
      CAYm2: { x: "", y: "", z: "" },
      CAYm3: { x: "", y: "", z: "" }
    }
  });

  const handlePerfChange = (yearGroup, yearKey, field, val) => {
    let finalVal;
    if (field === "x") {
      finalVal = val === "" ? "" : Math.max(0, Math.min(10, parseFloat(val) || 0));
    } else {
      finalVal = val === "" ? "" : Math.max(0, parseInt(val) || 0);
    }
    setAcademicPerformance((prev) => ({
      ...prev,
      [yearGroup]: {
        ...prev[yearGroup],
        [yearKey]: {
          ...prev[yearGroup][yearKey],
          [field]: finalVal
        }
      }
    }));
  };

  // Placements & Entrepreneurship (Section 4.6)
  const [placementInput, setPlacementInput] = useState({
    CAYm4: { fs: "", x: "", y: "", z: "" },
    CAYm5: { fs: "", x: "", y: "", z: "" },
    CAYm6: { fs: "", x: "", y: "", z: "" }
  });

  const handlePlacementChange = (yearKey, field, val) => {
    const numericVal = val === "" ? "" : Math.max(0, parseInt(val) || 0);
    setPlacementInput((prev) => ({
      ...prev,
      [yearKey]: {
        ...prev[yearKey],
        [field]: numericVal
      }
    }));
  };

  // Professional Activities (Section 4.7)
  const [societies, setSocieties] = useState([]);
  const [newSociety, setNewSociety] = useState("");

  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ year: "CAYm1", society: "", name: "", level: "National", date: "" });

  const [participations, setParticipations] = useState([]);
  const [newParticipation, setNewParticipation] = useState({ year: "CAYm1", student: "", event: "", level: "National", date: "", award: "" });

  // Add Dynamic Items
  const addSociety = () => {
    if (newSociety.trim()) {
      setSocieties([...societies, newSociety.trim()]);
      setNewSociety("");
    }
  };

  const removeSociety = (index) => {
    setSocieties(societies.filter((_, i) => i !== index));
  };

  const addEvent = () => {
    if (newEvent.name && newEvent.society) {
      setEvents([...events, { ...newEvent, id: Date.now() }]);
      setNewEvent({ year: "CAYm1", society: "", name: "", level: "National", date: "" });
    }
  };

  const removeEvent = (id) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  const addParticipation = () => {
    if (newParticipation.student && newParticipation.event) {
      setParticipations([...participations, { ...newParticipation, id: Date.now() }]);
      setNewParticipation({ year: "CAYm1", student: "", event: "", level: "National", date: "", award: "" });
    }
  };

  const removeParticipation = (id) => {
    setParticipations(participations.filter((p) => p.id !== id));
  };

  // Mock API Server Simulation
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  const handleSaveData = async () => {
    setLoading(true);
    setSaveStatus(null);
    // Simulate API POST request
    setTimeout(() => {
      setLoading(false);
      setSaveStatus({
        success: true,
        message: "Criteria 4 data successfully synchronized with database server."
      });
      // Clear message after 4s
      setTimeout(() => setSaveStatus(null), 5000);
    }, 1200);
  };

  // INTER-TABLE COMPUTATIONS ENGINE (ROBUST FOR BLANK FIELDS)
  const getAdmittedTotal = (yKey) => {
    const data = admissions[yKey];
    return (
      (parseInt(data.n1) || 0) +
      (parseInt(data.n2) || 0) +
      (parseInt(data.n3) || 0) +
      (parseInt(data.n4) || 0)
    );
  };

  const getN5Total = (yKey) => {
    const data = admissions[yKey];
    return (
      (parseInt(data.n52) || 0) +
      (parseInt(data.n53) || 0) +
      (parseInt(data.n54) || 0)
    );
  };

  const getN6Total = (yKey) => {
    const data = admissions[yKey];
    return (
      (parseInt(data.n61) || 0) +
      (parseInt(data.n62) || 0) +
      (parseInt(data.n63) || 0)
    );
  };

  const getCohortTotal = (yKey) => {
    const adm = admissions[yKey];
    const nTotal =
      (parseInt(adm.n1) || 0) +
      (parseInt(adm.n2) || 0) +
      (parseInt(adm.n3) || 0) +
      (parseInt(adm.n4) || 0);
    const n5 =
      (parseInt(adm.n52) || 0) +
      (parseInt(adm.n53) || 0) +
      (parseInt(adm.n54) || 0);
    const n6 =
      (parseInt(adm.n61) || 0) +
      (parseInt(adm.n62) || 0) +
      (parseInt(adm.n63) || 0);
    return nTotal + n5 - n6;
  };

  // 4.1 Enrolment Ratio Calculations
  const getEnrollmentRatio = (yKey) => {
    const data = admissions[yKey];
    const n = parseInt(data.n) || 0;
    if (!n) return 0;
    const numerator = (parseInt(data.n1) || 0) + (parseInt(data.n4) || 0);
    return parseFloat(((numerator / n) * 100).toFixed(2));
  };

  const getAverageER = () => {
    const er1 = getEnrollmentRatio("CAY");
    const er2 = getEnrollmentRatio("CAYm1");
    const er3 = getEnrollmentRatio("CAYm2");
    if (!er1 && !er2 && !er3) return 0;
    return parseFloat(((er1 + er2 + er3) / 3).toFixed(2));
  };

  const getERMarks = (avgER) => {
    if (!avgER) return 0;
    if (avgER >= 90) return 20;
    if (avgER >= 80) return 17;
    if (avgER >= 70) return 14;
    if (avgER >= 60) return 11;
    return 0;
  };

  // 4.2 Success Rate Calculations
  const getSuccessCohortA = (yKey) => {
    const adm = admissions[yKey];
    const computedA = getCohortTotal(yKey);
    const minA = (parseInt(adm.n) || 0) + (parseInt(adm.n2) || 0);
    return Math.max(computedA, minA);
  };

  const getSuccessRate = (yKey) => {
    const a = getSuccessCohortA(yKey);
    const b = parseInt(cohortProgression[yKey].y4) || 0;
    if (!a) return 0;
    return parseFloat(((b / a) * 100).toFixed(2));
  };

  const getAverageSR = () => {
    const sr1 = getSuccessRate("CAYm4");
    const sr2 = getSuccessRate("CAYm5");
    const sr3 = getSuccessRate("CAYm6");
    if (!sr1 && !sr2 && !sr3) return 0;
    return parseFloat(((sr1 + sr2 + sr3) / 3).toFixed(2));
  };

  // 4.3 - 4.5 Academic Performance API Calculations
  const getAPI = (yearGroup, yKey) => {
    const data = academicPerformance[yearGroup][yKey];
    const z = parseInt(data.z) || 0;
    if (!z) return 0;
    const x = parseFloat(data.x) || 0;
    const y = parseInt(data.y) || 0;
    return parseFloat((x * (y / z)).toFixed(2));
  };

  const getAvgAPI = (yearGroup) => {
    const api1 = getAPI(yearGroup, "CAYm1");
    const api2 = getAPI(yearGroup, "CAYm2");
    const api3 = getAPI(yearGroup, "CAYm3");
    if (!api1 && !api2 && !api3) return 0;
    return parseFloat(((api1 + api2 + api3) / 3).toFixed(2));
  };

  // 4.6 Placement Indices
  const getFSValue = (yKey) => {
    const val = parseInt(placementInput[yKey].fs) || 0;
    const adm = admissions[yKey];
    const minFS = (parseInt(adm.n) || 0) + (parseInt(adm.n2) || 0);
    return Math.max(val, minFS);
  };

  const getPlacementIndex = (yKey) => {
    const fs = getFSValue(yKey);
    const data = placementInput[yKey];
    const total =
      (parseInt(data.x) || 0) + (parseInt(data.y) || 0) + (parseInt(data.z) || 0);
    if (!fs) return 0;
    return parseFloat(((total / fs) * 100).toFixed(2));
  };

  const getAveragePlacementIndex = () => {
    const p1 = getPlacementIndex("CAYm4");
    const p2 = getPlacementIndex("CAYm5");
    const p3 = getPlacementIndex("CAYm6");
    if (!p1 && !p2 && !p3) return 0;
    return parseFloat(((p1 + p2 + p3) / 3).toFixed(2));
  };

  // Total Scores Rollup
  const erScore = (getAverageER() * 20) / 100;
  const srScore = (getAverageSR() * 15) / 100;
  const apiY1Score = getAvgAPI("y1");
  const apiY2Score = getAvgAPI("y2");
  const apiY3Score = getAvgAPI("y3");
  const placementScore = (getAveragePlacementIndex() * 30) / 100;

  const totalCriteria4Score = parseFloat(
    (erScore + srScore + apiY1Score + apiY2Score + apiY3Score + placementScore).toFixed(2)
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans">
      {/* Header Bar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="bg-[#2563EB] text-white font-black text-lg px-2.5 py-1 rounded shadow-xs tracking-wider">
            NBA
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 flex items-center gap-2">
              Criterion 4: Students' Performance
              <span className="text-[10px] text-[#2563EB] font-bold px-2 py-0.5 bg-[#EFF6FF] border border-[#BFDBFE] rounded">
                Tier-I &amp; Tier-II
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">NBA SAR Self Assessment Report Form</p>
          </div>
        </div>

        {/* Settings & Save */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Select CAY:</span>
            <select
              value={cay}
              onChange={(e) => setCay(e.target.value)}
              className="bg-white border border-slate-200 text-slate-800 px-3 py-1.5 rounded text-xs font-semibold focus:ring-2 focus:ring-[#2563EB] focus:outline-none cursor-pointer"
            >
              <option value="2023-24">2023-24</option>
              <option value="2024-25">2024-25</option>
              <option value="2025-26">2025-26</option>
            </select>
          </div>

          <button
            onClick={handleSaveData}
            disabled={loading}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded flex items-center gap-2 transition shadow-xs cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Sync with DB
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Body Grid */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Score Card Panel */}
        <section className="lg:col-span-1 flex flex-col gap-6 order-first lg:order-last">
          <div className="glass-card bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <h2 className="text-[11px] text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center justify-between">
              Live Score Rollup
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            </h2>

            <div className="py-6 flex flex-col items-center justify-center border-b border-slate-100">
              <span className="text-slate-400 text-xs font-semibold">Total Criteria 4 Score</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-4xl font-extrabold text-[#2563EB]">{totalCriteria4Score}</span>
                <span className="text-slate-400 text-xs font-bold">/ 95</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded">
                (Excludes 4.7 Societies)
              </span>
            </div>

            {/* Micro scores breakdown */}
            <div className="flex flex-col gap-3.5 pt-4 text-xs">
              <div className="flex justify-between items-center text-slate-600">
                <span>4.1 Enrolment Ratio</span>
                <span className="font-semibold text-slate-900">{erScore.toFixed(2)} / 20</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>4.2 Success Rate</span>
                <span className="font-semibold text-slate-900">{srScore.toFixed(2)} / 15</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>4.3 Academic Perf. (1st Yr)</span>
                <span className="font-semibold text-slate-900">{apiY1Score.toFixed(2)} / 10</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>4.4 Academic Perf. (2nd Yr)</span>
                <span className="font-semibold text-slate-900">{apiY2Score.toFixed(2)} / 10</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>4.5 Academic Perf. (3rd Yr)</span>
                <span className="font-semibold text-slate-900">{apiY3Score.toFixed(2)} / 10</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 border-t border-slate-100 pt-3.5">
                <span>4.6 Placements Index</span>
                <span className="font-semibold text-slate-900">{placementScore.toFixed(2)} / 30</span>
              </div>
            </div>
          </div>

          {/* Sync Alerts */}
          {saveStatus && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs flex gap-3 shadow-xs animate-fade-in">
              <svg className="w-5 h-5 text-[#10B981] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-bold">Sync Completed</p>
                <p className="text-emerald-700/90 mt-0.5">{saveStatus.message}</p>
              </div>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs text-slate-500 leading-relaxed">
            <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block mb-1">
              Validation Engine
            </span>
            Fields loaded into this frontend dynamically sync between components. Ensure Table 4A &amp; 4B admissions data is filled out first to automatically compute sections 4.1, 4.2, and 4.6 index thresholds.
          </div>
        </section>

        {/* Accordions */}
        <section className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Panel 1: Table 4A & 4B */}
          <div className="glass-card bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => togglePanel("4a_4b")}
              className="w-full flex items-center justify-between px-6 py-4 bg-slate-50/70 hover:bg-slate-50 transition border-b border-slate-100 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-blue-50 border border-[#BFDBFE] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  4A
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Table 4A &amp; 4B: Admissions &amp; Exits</h3>
                  <p className="text-xs text-slate-500">Cohort data baseline and multiple entry/exit details</p>
                </div>
              </div>
              <svg
                className={`w-4 h-4 text-slate-400 transition-transform ${activePanel === "4a_4b" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {activePanel === "4a_4b" && (
              <div className="p-6 animate-fade-in overflow-x-auto">
                <h4 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-3">
                  Table No. 4A: Admission Details (excluding multiple entry and exit points)
                </h4>
                <table className="nba-table border border-slate-200 text-xs mb-8 rounded-lg overflow-hidden">
                  <thead>
                    <tr>
                      <th className="w-1/3">Item / Category</th>
                      {Object.keys(years).map((k) => (
                        <th key={k} className="text-center font-bold">
                          {k} <span className="block text-[10px] text-indigo-500 font-normal">{years[k]}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="text-slate-700">
                        <span className="font-bold text-slate-400 mr-2">N</span> Sanctioned Intake
                      </td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n}
                            onChange={(e) => handleAdmissionChange(k, "n", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="text-slate-700">
                        <span className="font-bold text-slate-400 mr-2">N1</span> First Year Admitted (net migration)
                      </td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n1}
                            onChange={(e) => handleAdmissionChange(k, "n1", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="text-slate-700">
                        <span className="font-bold text-slate-400 mr-2">N2</span> Lateral Entry (Second Year)
                      </td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n2}
                            onChange={(e) => handleAdmissionChange(k, "n2", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="text-slate-700">
                        <span className="font-bold text-slate-400 mr-2">N3</span> Separate Division (if any)
                      </td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n3}
                            onChange={(e) => handleAdmissionChange(k, "n3", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="text-slate-700">
                        <span className="font-bold text-slate-400 mr-2">N4</span> Supernumerary Quotas (First Year)
                      </td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n4}
                            onChange={(e) => handleAdmissionChange(k, "n4", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td className="text-slate-900">Total Admitted (N1+N2+N3+N4)</td>
                      {Object.keys(years).map((k) => (
                        <td key={k} className="text-center font-bold text-[#2563EB]">
                          {getAdmittedTotal(k)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>

                {/* Table 4B */}
                <h4 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-3">
                  Table No. 4B: Multiple Entry &amp; Exit Points details
                </h4>
                <table className="nba-table border border-slate-200 text-xs rounded-lg overflow-hidden">
                  <thead>
                    <tr>
                      <th className="w-1/3">Item / Category</th>
                      {Object.keys(years).map((k) => (
                        <th key={k} className="text-center">
                          {k}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-slate-50">
                      <td className="font-semibold text-slate-800" colSpan={8}>
                        Multiple Entry (N5)
                      </td>
                    </tr>
                    <tr>
                      <td className="pl-6 text-slate-700">N52 = Admitted in 2nd year</td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n52}
                            onChange={(e) => handleAdmissionChange(k, "n52", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="pl-6 text-slate-700">N53 = Admitted in 3rd year</td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n53}
                            onChange={(e) => handleAdmissionChange(k, "n53", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="pl-6 text-slate-700">N54 = Admitted in 4th year</td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n54}
                            onChange={(e) => handleAdmissionChange(k, "n54", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td className="pl-6 text-slate-800">Total N5 (Entry)</td>
                      {Object.keys(years).map((k) => (
                        <td key={k} className="text-center text-[#2563EB]">
                          {getN5Total(k)}
                        </td>
                      ))}
                    </tr>
                    
                    <tr className="bg-slate-50">
                      <td className="font-semibold text-slate-800" colSpan={8}>
                        Multiple Exit (N6)
                      </td>
                    </tr>
                    <tr>
                      <td className="pl-6 text-slate-700">N61 = Exit after 1st year</td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n61}
                            onChange={(e) => handleAdmissionChange(k, "n61", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="pl-6 text-slate-700">N62 = Exit after 2nd year</td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n62}
                            onChange={(e) => handleAdmissionChange(k, "n62", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="pl-6 text-slate-700">N63 = Exit after 3rd year</td>
                      {Object.keys(years).map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={admissions[k].n63}
                            onChange={(e) => handleAdmissionChange(k, "n63", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td className="pl-6 text-slate-800">Total N6 (Exit)</td>
                      {Object.keys(years).map((k) => (
                        <td key={k} className="text-center text-rose-500">
                          {getN6Total(k)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Panel 2: Table 4C */}
          <div className="glass-card bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => togglePanel("4c")}
              className="w-full flex items-center justify-between px-6 py-4 bg-slate-50/70 hover:bg-slate-50 transition border-b border-slate-100 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-blue-50 border border-[#BFDBFE] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  4C
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Table 4C: Cohort Progression &amp; Graduation</h3>
                  <p className="text-xs text-slate-500">Graduation statistics inside the stipulated time period</p>
                </div>
              </div>
              <svg
                className={`w-4 h-4 text-slate-400 transition-transform ${activePanel === "4c" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {activePanel === "4c" && (
              <div className="p-6 animate-fade-in overflow-x-auto">
                <table className="nba-table border border-slate-200 text-xs rounded-lg overflow-hidden">
                  <thead>
                    <tr>
                      <th>Year of Entry</th>
                      <th className="text-center">Total Students (A)</th>
                      <th className="text-center">I Year</th>
                      <th className="text-center">II Year</th>
                      <th className="text-center">III Year</th>
                      <th className="text-center">IV Year (Graduated)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* CAY: All grayed out */}
                    <tr>
                      <td className="font-bold text-slate-800">
                        CAY <span className="block text-[10px] text-slate-400 font-normal">{years.CAY}</span>
                      </td>
                      <td className="text-center text-slate-500 font-semibold">{getCohortTotal("CAY")}</td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                    </tr>
                    {/* CAYm1: Year 1 active */}
                    <tr>
                      <td className="font-bold text-slate-800">
                        CAYm1 <span className="block text-[10px] text-slate-400 font-normal">{years.CAYm1}</span>
                      </td>
                      <td className="text-center text-slate-500 font-semibold">{getCohortTotal("CAYm1")}</td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm1.y1}
                          onChange={(e) => handleCohortChange("CAYm1", "y1", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                    </tr>
                    {/* CAYm2: Year 1 & 2 active */}
                    <tr>
                      <td className="font-bold text-slate-800">
                        CAYm2 <span className="block text-[10px] text-slate-400 font-normal">{years.CAYm2}</span>
                      </td>
                      <td className="text-center text-slate-500 font-semibold">{getCohortTotal("CAYm2")}</td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm2.y1}
                          onChange={(e) => handleCohortChange("CAYm2", "y1", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm2.y2}
                          onChange={(e) => handleCohortChange("CAYm2", "y2", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                    </tr>
                    {/* CAYm3: Year 1, 2, 3 active */}
                    <tr>
                      <td className="font-bold text-slate-800">
                        CAYm3 <span className="block text-[10px] text-slate-400 font-normal">{years.CAYm3}</span>
                      </td>
                      <td className="text-center text-slate-500 font-semibold">{getCohortTotal("CAYm3")}</td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm3.y1}
                          onChange={(e) => handleCohortChange("CAYm3", "y1", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm3.y2}
                          onChange={(e) => handleCohortChange("CAYm3", "y2", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm3.y3}
                          onChange={(e) => handleCohortChange("CAYm3", "y3", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td><input type="number" disabled className="nba-input text-center" value="" /></td>
                    </tr>
                    {/* CAYm4: All active */}
                    <tr>
                      <td className="font-bold text-slate-800">
                        CAYm4 (LYG) <span className="block text-[10px] text-slate-400 font-normal">{years.CAYm4}</span>
                      </td>
                      <td className="text-center text-slate-500 font-semibold">{getCohortTotal("CAYm4")}</td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm4.y1}
                          onChange={(e) => handleCohortChange("CAYm4", "y1", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm4.y2}
                          onChange={(e) => handleCohortChange("CAYm4", "y2", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm4.y3}
                          onChange={(e) => handleCohortChange("CAYm4", "y3", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm4.y4}
                          onChange={(e) => handleCohortChange("CAYm4", "y4", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                    </tr>
                    {/* CAYm5: All active */}
                    <tr>
                      <td className="font-bold text-slate-800">
                        CAYm5 (LYGm1) <span className="block text-[10px] text-slate-400 font-normal">{years.CAYm5}</span>
                      </td>
                      <td className="text-center text-slate-500 font-semibold">{getCohortTotal("CAYm5")}</td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm5.y1}
                          onChange={(e) => handleCohortChange("CAYm5", "y1", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm5.y2}
                          onChange={(e) => handleCohortChange("CAYm5", "y2", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm5.y3}
                          onChange={(e) => handleCohortChange("CAYm5", "y3", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm5.y4}
                          onChange={(e) => handleCohortChange("CAYm5", "y4", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                    </tr>
                    {/* CAYm6: All active */}
                    <tr>
                      <td className="font-bold text-slate-800">
                        CAYm6 (LYGm2) <span className="block text-[10px] text-slate-400 font-normal">{years.CAYm6}</span>
                      </td>
                      <td className="text-center text-slate-500 font-semibold">{getCohortTotal("CAYm6")}</td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm6.y1}
                          onChange={(e) => handleCohortChange("CAYm6", "y1", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm6.y2}
                          onChange={(e) => handleCohortChange("CAYm6", "y2", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm6.y3}
                          onChange={(e) => handleCohortChange("CAYm6", "y3", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={cohortProgression.CAYm6.y4}
                          onChange={(e) => handleCohortChange("CAYm6", "y4", e.target.value)}
                          className="nba-input text-center"
                          placeholder="0"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Panel 3: Section 4.1 Enrolment Ratio */}
          <div className="glass-card bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => togglePanel("4.1")}
              className="w-full flex items-center justify-between px-6 py-4 bg-slate-50/70 hover:bg-slate-50 transition border-b border-slate-100 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-blue-50 border border-[#BFDBFE] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  4.1
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Section 4.1: Enrolment Ratio (20 Marks)</h3>
                  <p className="text-xs text-slate-500">Auto-calculated index based on admission details</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 border border-[#BFDBFE] rounded">
                  {erScore.toFixed(2)} Marks
                </span>
                <svg
                  className={`w-4 h-4 text-slate-400 transition-transform ${activePanel === "4.1" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {activePanel === "4.1" && (
              <div className="p-6 animate-fade-in">
                <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-xs text-slate-600 mb-5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-700">NBA Formula:</span>
                    <code className="ml-2 text-[#2563EB] font-bold">Enrolment Ratio (ER) = (N1 + N4) / N * 100</code>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700">Marks Rule:</span>
                    <code className="ml-2 text-emerald-600 font-bold">ER Points = 20 * (Average ER / 100)</code>
                  </div>
                </div>

                <table className="nba-table border border-slate-200 text-xs mb-5 rounded-lg overflow-hidden">
                  <thead>
                    <tr>
                      <th>Item Details</th>
                      <th className="text-center">CAY ({years.CAY})</th>
                      <th className="text-center">CAYm1 ({years.CAYm1})</th>
                      <th className="text-center">CAYm2 ({years.CAYm2})</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="text-slate-700">N (Sanctioned Intake)</td>
                      <td className="text-center font-semibold text-slate-500">{parseInt(admissions.CAY.n) || 0}</td>
                      <td className="text-center font-semibold text-slate-500">{parseInt(admissions.CAYm1.n) || 0}</td>
                      <td className="text-center font-semibold text-slate-500">{parseInt(admissions.CAYm2.n) || 0}</td>
                    </tr>
                    <tr>
                      <td className="text-slate-700">N1 + N4 (Total Enrolled First Year)</td>
                      <td className="text-center font-semibold text-slate-500">
                        {(parseInt(admissions.CAY.n1) || 0) + (parseInt(admissions.CAY.n4) || 0)}
                      </td>
                      <td className="text-center font-semibold text-slate-500">
                        {(parseInt(admissions.CAYm1.n1) || 0) + (parseInt(admissions.CAYm1.n4) || 0)}
                      </td>
                      <td className="text-center font-semibold text-slate-500">
                        {(parseInt(admissions.CAYm2.n1) || 0) + (parseInt(admissions.CAYm2.n4) || 0)}
                      </td>
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td className="text-slate-800">Enrolment Ratio (ER %)</td>
                      <td className="text-center text-[#2563EB]">{getEnrollmentRatio("CAY")}%</td>
                      <td className="text-center text-[#2563EB]">{getEnrollmentRatio("CAYm1")}%</td>
                      <td className="text-center text-[#2563EB]">{getEnrollmentRatio("CAYm2")}%</td>
                    </tr>
                  </tbody>
                </table>

                {/* Score Summary Block */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 flex flex-col justify-center items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Average Enrolment Ratio</span>
                    <span className="text-2xl font-black text-[#2563EB] mt-1">{getAverageER()}%</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 flex flex-col justify-center items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Marks Obtained (out of 20)</span>
                    <span className="text-2xl font-black text-[#10B981] mt-1">
                      {getERMarks(getAverageER())} <span className="text-xs text-slate-400 font-bold">/ 20</span>
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Panel 4: Section 4.2 Success Rate */}
          <div className="glass-card bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => togglePanel("4.2")}
              className="w-full flex items-center justify-between px-6 py-4 bg-slate-50/70 hover:bg-slate-50 transition border-b border-slate-100 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-blue-50 border border-[#BFDBFE] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  4.2
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Section 4.2: Success Rate in Stipulated Period (15 Marks)</h3>
                  <p className="text-xs text-slate-500">Graduation index computed from entry cohorts and Year 4 graduates</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 border border-[#BFDBFE] rounded">
                  {srScore.toFixed(2)} Marks
                </span>
                <svg
                  className={`w-4 h-4 text-slate-400 transition-transform ${activePanel === "4.2" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {activePanel === "4.2" && (
              <div className="p-6 animate-fade-in">
                <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-xs text-slate-600 mb-5">
                  <p className="font-bold text-slate-700 mb-1">Success Rate Formula Rules:</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-500">
                    <li><code className="text-[#2563EB] font-bold">Success Rate (SR) = (B / A*) * 100</code></li>
                    <li><code className="text-slate-700">A*</code> is the cohort size adjusted to exits/entries, but with a critical floor: <code className="text-slate-800 font-bold">A* = max(Cohort Total, Sanctioned Intake + Lateral Entry)</code>.</li>
                    <li><code className="text-slate-700">B</code> is automatically loaded from the Year 4 Graduation column in Table 4C.</li>
                  </ul>
                </div>

                <table className="nba-table border border-slate-200 text-xs mb-5 rounded-lg overflow-hidden">
                  <thead>
                    <tr>
                      <th>Item Details</th>
                      <th className="text-center">LYG ({years.CAYm4})</th>
                      <th className="text-center">LYGm1 ({years.CAYm5})</th>
                      <th className="text-center">LYGm2 ({years.CAYm6})</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="text-slate-700">Intake floor baseline (N + N2)</td>
                      <td className="text-center text-slate-500">
                        {(parseInt(admissions.CAYm4.n) || 0) + (parseInt(admissions.CAYm4.n2) || 0)}
                      </td>
                      <td className="text-center text-slate-500">
                        {(parseInt(admissions.CAYm5.n) || 0) + (parseInt(admissions.CAYm5.n2) || 0)}
                      </td>
                      <td className="text-center text-slate-500">
                        {(parseInt(admissions.CAYm6.n) || 0) + (parseInt(admissions.CAYm6.n2) || 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="text-slate-700">Adjusted Cohort Size (A*)</td>
                      <td className="text-center font-semibold text-slate-800">
                        {getSuccessCohortA("CAYm4")}
                      </td>
                      <td className="text-center font-semibold text-slate-800">
                        {getSuccessCohortA("CAYm5")}
                      </td>
                      <td className="text-center font-semibold text-slate-800">
                        {getSuccessCohortA("CAYm6")}
                      </td>
                    </tr>
                    <tr>
                      <td className="text-slate-700">Stipulated Graduates (B)</td>
                      <td className="text-center font-semibold text-slate-800">
                        {parseInt(cohortProgression.CAYm4.y4) || 0}
                      </td>
                      <td className="text-center font-semibold text-slate-800">
                        {parseInt(cohortProgression.CAYm5.y4) || 0}
                      </td>
                      <td className="text-center font-semibold text-slate-800">
                        {parseInt(cohortProgression.CAYm6.y4) || 0}
                      </td>
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td>Success Rate (SR %)</td>
                      <td className="text-center text-[#2563EB]">{getSuccessRate("CAYm4")}%</td>
                      <td className="text-center text-[#2563EB]">{getSuccessRate("CAYm5")}%</td>
                      <td className="text-center text-[#2563EB]">{getSuccessRate("CAYm6")}%</td>
                    </tr>
                  </tbody>
                </table>

                {/* Score summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 flex flex-col justify-center items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Average Success Rate</span>
                    <span className="text-2xl font-black text-[#2563EB] mt-1">{getAverageSR()}%</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 flex flex-col justify-center items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Marks (out of 15)</span>
                    <span className="text-2xl font-black text-[#10B981] mt-1">
                      {srScore.toFixed(2)} <span className="text-xs text-slate-400 font-bold">/ 15</span>
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Panel 5: Sections 4.3, 4.4, 4.5 Academic Performance API */}
          <div className="glass-card bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => togglePanel("academic_perf")}
              className="w-full flex items-center justify-between px-6 py-4 bg-slate-50/70 hover:bg-slate-50 transition border-b border-slate-100 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-blue-50 border border-[#BFDBFE] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  4.3+
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Sections 4.3 – 4.5: Academic Performance (30 Marks)</h3>
                  <p className="text-xs text-slate-500">API index metrics for Year 1, Year 2, and Year 3 students</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 border border-[#BFDBFE] rounded">
                  {(apiY1Score + apiY2Score + apiY3Score).toFixed(2)} Marks
                </span>
                <svg
                  className={`w-4 h-4 text-slate-400 transition-transform ${activePanel === "academic_perf" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {activePanel === "academic_perf" && (
              <div className="p-6 animate-fade-in flex flex-col gap-6">
                <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-xs text-slate-600">
                  <span className="font-bold text-slate-700">Academic Performance Index Formula:</span>
                  <code className="ml-2 text-[#2563EB] font-bold">API = X * (Y / Z)</code>
                  <p className="text-slate-400 mt-1 text-[10px]">
                    X = Mean GPA of successful students on a 10-point scale | Y = Successful students | Z = Appeared students
                  </p>
                </div>

                {/* Subsections: Y1, Y2, Y3 */}
                {["y1", "y2", "y3"].map((yGroup, index) => {
                  const label = index === 0 ? "4.3: First Year (10 Marks)" : index === 1 ? "4.4: Second Year (10 Marks)" : "4.5: Third Year (10 Marks)";
                  return (
                    <div key={yGroup} className="border border-slate-200 rounded-lg p-4 bg-slate-50/20">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">{label}</h4>
                        <span className="text-xs font-bold text-[#2563EB]">Avg API Score: {getAvgAPI(yGroup)} / 10</span>
                      </div>

                      <table className="nba-table border border-slate-200 text-xs mb-2 rounded-lg overflow-hidden">
                        <thead>
                          <tr>
                            <th>Academic Metric</th>
                            <th className="text-center">CAYm1 ({years.CAYm1})</th>
                            <th className="text-center">CAYm2 ({years.CAYm2})</th>
                            <th className="text-center">CAYm3 ({years.CAYm3})</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="text-slate-700">Mean GPA of Successful Students (X)</td>
                            {["CAYm1", "CAYm2", "CAYm3"].map((k) => (
                              <td key={k}>
                                <input
                                  type="number"
                                  step="0.01"
                                  value={academicPerformance[yGroup][k].x}
                                  onChange={(e) => handlePerfChange(yGroup, k, "x", e.target.value)}
                                  className="nba-input text-center"
                                  placeholder="0.0"
                                />
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="text-slate-700">Total No. of Successful Students (Y)</td>
                            {["CAYm1", "CAYm2", "CAYm3"].map((k) => (
                              <td key={k}>
                                <input
                                  type="number"
                                  value={academicPerformance[yGroup][k].y}
                                  onChange={(e) => handlePerfChange(yGroup, k, "y", e.target.value)}
                                  className="nba-input text-center"
                                  placeholder="0"
                                />
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="text-slate-700">Total Students Appeared in Exam (Z)</td>
                            {["CAYm1", "CAYm2", "CAYm3"].map((k) => (
                              <td key={k}>
                                <input
                                  type="number"
                                  value={academicPerformance[yGroup][k].z}
                                  onChange={(e) => handlePerfChange(yGroup, k, "z", e.target.value)}
                                  className="nba-input text-center"
                                  placeholder="0"
                                />
                              </td>
                            ))}
                          </tr>
                          <tr className="bg-slate-50 font-bold">
                            <td className="text-slate-800">Academic Performance Index (API)</td>
                            <td className="text-center text-[#2563EB]">{getAPI(yGroup, "CAYm1")}</td>
                            <td className="text-center text-[#2563EB]">{getAPI(yGroup, "CAYm2")}</td>
                            <td className="text-center text-[#2563EB]">{getAPI(yGroup, "CAYm3")}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Panel 6: Section 4.6 Placements */}
          <div className="glass-card bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => togglePanel("4.6")}
              className="w-full flex items-center justify-between px-6 py-4 bg-slate-50/70 hover:bg-slate-50 transition border-b border-slate-100 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-blue-50 border border-[#BFDBFE] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  4.6
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Section 4.6: Placements, Higher Studies &amp; Entrepreneurship (30 Marks)</h3>
                  <p className="text-xs text-slate-500">Graduation career paths and calculated Placement Index</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 border border-[#BFDBFE] rounded">
                  {placementScore.toFixed(2)} Marks
                </span>
                <svg
                  className={`w-4 h-4 text-slate-400 transition-transform ${activePanel === "4.6" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {activePanel === "4.6" && (
              <div className="p-6 animate-fade-in">
                <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-xs text-slate-600 mb-5">
                  <p className="font-bold text-slate-700 mb-1">Index Rules:</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-500">
                    <li><code className="text-[#2563EB] font-bold">Placement Index (P) = ((X + Y + Z) / FS*) * 100</code></li>
                    <li><code className="text-slate-700">FS*</code> is final year students, floored by: <code className="text-slate-800 font-bold">FS* = max(FS_entered, Sanctioned Intake + Lateral Entry)</code> for that cohort.</li>
                    <li><code className="text-emerald-600 font-bold">Placement Score = 0.3 * Average Placement Index (P)</code></li>
                  </ul>
                </div>

                <table className="nba-table border border-slate-200 text-xs mb-5 rounded-lg overflow-hidden">
                  <thead>
                    <tr>
                      <th>Career Category Details</th>
                      <th className="text-center">LYG ({years.CAYm4})</th>
                      <th className="text-center">LYGm1 ({years.CAYm5})</th>
                      <th className="text-center">LYGm2 ({years.CAYm6})</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="text-slate-700">Reported Final Year Students (FS)</td>
                      {["CAYm4", "CAYm5", "CAYm6"].map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={placementInput[k].fs}
                            onChange={(e) => handlePlacementChange(k, "fs", e.target.value)}
                            className="nba-input text-center font-semibold"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="text-slate-400 text-[10px] italic pl-6">Intake Floor Baseline (N + N2)</td>
                      <td className="text-center text-slate-400 italic">
                        {(parseInt(admissions.CAYm4.n) || 0) + (parseInt(admissions.CAYm4.n2) || 0)}
                      </td>
                      <td className="text-center text-slate-400 italic">
                        {(parseInt(admissions.CAYm5.n) || 0) + (parseInt(admissions.CAYm5.n2) || 0)}
                      </td>
                      <td className="text-center text-slate-400 italic">
                        {(parseInt(admissions.CAYm6.n) || 0) + (parseInt(admissions.CAYm6.n2) || 0)}
                      </td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="text-slate-800 font-semibold">Adjusted Final Year Size (FS*)</td>
                      <td className="text-center text-slate-700 font-bold">{getFSValue("CAYm4")}</td>
                      <td className="text-center text-slate-700 font-bold">{getFSValue("CAYm5")}</td>
                      <td className="text-center text-slate-700 font-bold">{getFSValue("CAYm6")}</td>
                    </tr>
                    <tr>
                      <td className="text-slate-700">No. of Students Placed (X)</td>
                      {["CAYm4", "CAYm5", "CAYm6"].map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={placementInput[k].x}
                            onChange={(e) => handlePlacementChange(k, "x", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="text-slate-700">Admitted to Higher Studies (Y)</td>
                      {["CAYm4", "CAYm5", "CAYm6"].map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={placementInput[k].y}
                            onChange={(e) => handlePlacementChange(k, "y", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="text-slate-700">Graduates taking Entrepreneurship (Z)</td>
                      {["CAYm4", "CAYm5", "CAYm6"].map((k) => (
                        <td key={k}>
                          <input
                            type="number"
                            value={placementInput[k].z}
                            onChange={(e) => handlePlacementChange(k, "z", e.target.value)}
                            className="nba-input text-center"
                            placeholder="0"
                          />
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td>Placement Index (P %)</td>
                      <td className="text-center text-[#2563EB]">{getPlacementIndex("CAYm4")}%</td>
                      <td className="text-center text-[#2563EB]">{getPlacementIndex("CAYm5")}%</td>
                      <td className="text-center text-[#2563EB]">{getPlacementIndex("CAYm6")}%</td>
                    </tr>
                  </tbody>
                </table>

                {/* score view */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 flex flex-col justify-center items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Average Placement Index</span>
                    <span className="text-2xl font-black text-[#2563EB] mt-1">{getAveragePlacementIndex()}%</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 flex flex-col justify-center items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Marks (out of 30)</span>
                    <span className="text-2xl font-black text-[#10B981] mt-1">
                      {placementScore.toFixed(2)} <span className="text-xs text-slate-400 font-bold">/ 30</span>
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Panel 7: Section 4.7 Professional Activities */}
          <div className="glass-card bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <button
              onClick={() => togglePanel("4.7")}
              className="w-full flex items-center justify-between px-6 py-4 bg-slate-50/70 hover:bg-slate-50 transition border-b border-slate-100 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-blue-50 border border-[#BFDBFE] flex items-center justify-center text-xs font-bold text-[#2563EB]">
                  4.7
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Section 4.7: Professional Activities &amp; Chapters (25 Marks)</h3>
                  <p className="text-xs text-slate-500">List of student societies, events organized, and event awards</p>
                </div>
              </div>
              <svg
                className={`w-4 h-4 text-slate-400 transition-transform ${activePanel === "4.7" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {activePanel === "4.7" && (
              <div className="p-6 animate-fade-in flex flex-col gap-8 text-xs">
                
                {/* 4.7.1 Societies list */}
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/20">
                  <h4 className="font-bold text-slate-800 border-b border-slate-200/60 pb-2 mb-3">
                    4.7.1.1 Active Professional Societies / Chapters / Clubs (05 Marks)
                  </h4>
                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      placeholder="Add new society name..."
                      value={newSociety}
                      onChange={(e) => setNewSociety(e.target.value)}
                      className="nba-input flex-1"
                    />
                    <button
                      onClick={addSociety}
                      className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold px-4 rounded-md transition cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>

                  {societies.length > 0 ? (
                    <ul className="space-y-2">
                      {societies.map((s, idx) => (
                        <li
                          key={idx}
                          className="flex justify-between items-center bg-white border border-slate-200 rounded px-3 py-2 text-slate-700 shadow-3xs"
                        >
                          <span className="font-medium text-slate-800">
                            <span className="text-slate-400 font-bold mr-2">{idx + 1}.</span>
                            {s}
                          </span>
                          <button
                            onClick={() => removeSociety(idx)}
                            className="text-rose-600 hover:text-rose-700 font-semibold text-[11px] px-2 py-0.5 border border-rose-200 bg-rose-50 rounded hover:bg-rose-100 transition cursor-pointer"
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-400 text-center py-2 italic">No professional societies listed. Add one above.</p>
                  )}
                </div>

                {/* 4.7.1.2 Organized Events */}
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/20">
                  <h4 className="font-bold text-slate-800 border-b border-slate-200/60 pb-2 mb-3">
                    4.7.1.2 Events and Programs Organized
                  </h4>
                  
                  {/* Form to add events */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-4 items-end">
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Academic Year</label>
                      <select
                        value={newEvent.year}
                        onChange={(e) => setNewEvent({ ...newEvent, year: e.target.value })}
                        className="nba-input"
                      >
                        <option value="CAYm1">CAYm1</option>
                        <option value="CAYm2">CAYm2</option>
                        <option value="CAYm3">CAYm3</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Society/Chapter</label>
                      <input
                        type="text"
                        placeholder="IEEE, CSI, ACM..."
                        value={newEvent.society}
                        onChange={(e) => setNewEvent({ ...newEvent, society: e.target.value })}
                        className="nba-input"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Event Name</label>
                      <input
                        type="text"
                        placeholder="National Seminar..."
                        value={newEvent.name}
                        onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
                        className="nba-input"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Level</label>
                      <select
                        value={newEvent.level}
                        onChange={(e) => setNewEvent({ ...newEvent, level: e.target.value })}
                        className="nba-input"
                      >
                        <option value="National">National</option>
                        <option value="International">International</option>
                      </select>
                    </div>
                    <div>
                      <button
                        onClick={addEvent}
                        className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold py-2.5 rounded-md transition cursor-pointer"
                      >
                        + Add Event
                      </button>
                    </div>
                  </div>

                  {events.length > 0 ? (
                    <table className="nba-table border border-slate-200 text-xs rounded-lg overflow-hidden">
                      <thead>
                        <tr>
                          <th className="w-[10%]">Year</th>
                          <th className="w-[20%]">Society</th>
                          <th>Event Name</th>
                          <th className="w-[15%]">Level</th>
                          <th className="w-[15%] text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {events.map((e) => (
                          <tr key={e.id}>
                            <td className="font-bold text-[#2563EB]">{e.year}</td>
                            <td className="text-slate-600">{e.society}</td>
                            <td className="text-slate-800 font-semibold">{e.name}</td>
                            <td>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${e.level === "International" ? "bg-amber-50 border border-amber-200 text-amber-800" : "bg-blue-50 border border-blue-200 text-blue-800"}`}>
                                {e.level}
                              </span>
                            </td>
                            <td className="text-center">
                              <button
                                onClick={() => removeEvent(e.id)}
                                className="text-rose-600 hover:text-rose-700 font-semibold px-2 py-0.5 border border-rose-200 bg-rose-50 rounded hover:bg-rose-100 transition cursor-pointer"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-slate-400 text-center py-2 italic border border-dashed border-slate-200 rounded">No events registered yet. Use the fields above to add events.</p>
                  )}
                </div>

                {/* 4.7.2 Student Participations */}
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/20">
                  <h4 className="font-bold text-slate-800 border-b border-slate-200/60 pb-2 mb-3">
                    4.7.2 Student's Participations in Professional Events (10 Marks)
                  </h4>
                  
                  {/* Form to add participations */}
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-2 mb-4 items-end">
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Year</label>
                      <select
                        value={newParticipation.year}
                        onChange={(e) => setNewParticipation({ ...newParticipation, year: e.target.value })}
                        className="nba-input"
                      >
                        <option value="CAYm1">CAYm1</option>
                        <option value="CAYm2">CAYm2</option>
                        <option value="CAYm3">CAYm3</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Student Name</label>
                      <input
                        type="text"
                        placeholder="John Doe..."
                        value={newParticipation.student}
                        onChange={(e) => setNewParticipation({ ...newParticipation, student: e.target.value })}
                        className="nba-input"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Event Name</label>
                      <input
                        type="text"
                        placeholder="Hackathon..."
                        value={newParticipation.event}
                        onChange={(e) => setNewParticipation({ ...newParticipation, event: e.target.value })}
                        className="nba-input"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Level</label>
                      <select
                        value={newParticipation.level}
                        onChange={(e) => setNewParticipation({ ...newParticipation, level: e.target.value })}
                        className="nba-input"
                      >
                        <option value="State">State</option>
                        <option value="National">National</option>
                        <option value="International">International</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Award / Rank</label>
                      <input
                        type="text"
                        placeholder="1st Place (Optional)..."
                        value={newParticipation.award}
                        onChange={(e) => setNewParticipation({ ...newParticipation, award: e.target.value })}
                        className="nba-input"
                      />
                    </div>
                    <div>
                      <button
                        onClick={addParticipation}
                        className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold py-2.5 rounded-md transition cursor-pointer"
                      >
                        + Add Record
                      </button>
                    </div>
                  </div>

                  {participations.length > 0 ? (
                    <table className="nba-table border border-slate-200 text-xs rounded-lg overflow-hidden">
                      <thead>
                        <tr>
                          <th className="w-[10%]">Year</th>
                          <th className="w-[20%]">Student</th>
                          <th>Event Name</th>
                          <th className="w-[12%]">Level</th>
                          <th>Award / Position</th>
                          <th className="w-[12%] text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {participations.map((p) => (
                          <tr key={p.id}>
                            <td className="font-bold text-[#2563EB]">{p.year}</td>
                            <td className="text-slate-800 font-semibold">{p.student}</td>
                            <td className="text-slate-600">{p.event}</td>
                            <td>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.level === "International" ? "bg-amber-50 border border-amber-200 text-amber-800" : p.level === "National" ? "bg-blue-50 border border-blue-200 text-blue-800" : "bg-slate-100 border border-slate-200 text-slate-700"}`}>
                                {p.level}
                              </span>
                            </td>
                            <td className="text-emerald-700 font-semibold">{p.award || "Participant"}</td>
                            <td className="text-center">
                              <button
                                onClick={() => removeParticipation(p.id)}
                                className="text-rose-600 hover:text-rose-700 font-semibold px-2 py-0.5 border border-rose-200 bg-rose-50 rounded hover:bg-rose-100 transition cursor-pointer"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-slate-400 text-center py-2 italic border border-dashed border-slate-200 rounded">No student participation records registered yet.</p>
                  )}
                </div>
              </div>
            )}
          </div>

        </section>
      </main>

      {/* Footer Bar */}
      <footer className="mt-16 bg-white border-t border-slate-200/80 py-6 text-center text-xs text-slate-400 font-medium">
        <p>&copy; {new Date().getFullYear()} NBA SAR Criterion 4 Tracker. Integrated and validated as per standard NBA Guidelines.</p>
      </footer>
    </div>
  );
}
