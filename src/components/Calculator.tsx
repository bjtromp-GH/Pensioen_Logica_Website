import { useMemo, useState, type CSSProperties } from 'react';
import {
  RotateCcw,
  ShieldCheck,
  Clock,
  Wallet,
  Scale,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  calculatePensionScenario,
  estimateAowAge,
  formatEuro,
  formatNumber,
  type ScenarioMode,
} from '../utils/pensionModel';

function sliderStyle(value: number, min: number, max: number): CSSProperties {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return {
    '--slider-progress': `${Math.max(0, Math.min(100, pct))}%`,
  } as CSSProperties;
}

const SCENARIOS: { id: ScenarioMode; label: string; short: string }[] = [
  { id: 'volledig', label: 'Volledig eerder stoppen', short: 'Volledige vrijheid' },
  { id: 'deeltijd', label: 'Deeltijdpensioen', short: 'Geleidelijk afbouwen' },
  { id: 'rvu', label: 'RVU-regeling (max. 3 jr)', short: 'Met brugbijdrage' },
];

export function Calculator() {
  const [step, setStep] = useState<1 | 2>(1);
  const [currentAge, setCurrentAge] = useState(54);
  const [careerStartAge, setCareerStartAge] = useState(22);
  const [stopAge, setStopAge] = useState(63);
  const [scenario, setScenario] = useState<ScenarioMode>('deeltijd');
  const [monthlyBudget, setMonthlyBudget] = useState(2500);
  const [currentBuffer, setCurrentBuffer] = useState(45000);
  const [partTimeDays, setPartTimeDays] = useState(3);

  const aowAge = estimateAowAge(currentAge);
  const effectiveStopAge = Math.max(currentAge, Math.min(stopAge, aowAge));

  const result = useMemo(
    () =>
      calculatePensionScenario({
        currentAge,
        stopAge: effectiveStopAge,
        aowAge,
        careerStartAge,
        scenario,
        monthlyBudget,
        currentBuffer,
        partTimeDays,
      }),
    [currentAge, effectiveStopAge, aowAge, careerStartAge, scenario, monthlyBudget, currentBuffer, partTimeDays]
  );

  const handleReset = () => {
    setCurrentAge(54);
    setCareerStartAge(22);
    setStopAge(63);
    setScenario('deeltijd');
    setMonthlyBudget(2500);
    setCurrentBuffer(45000);
    setPartTimeDays(3);
    setStep(1);
  };

  return (
    <section
      id="rekenmodel"
      className="scroll-mt-28 relative py-20 sm:py-24 bg-white border-y border-[#DCE5F2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-lg bg-[#F1F5FB] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#01245A]">
            <Scale className="h-3.5 w-3.5 text-[#8A6800]" aria-hidden="true" />
            Interactief Scenario-Rekenmodel
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#01245A] sm:text-4xl">
            Wat kost eerder stoppen jou écht?
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg font-body">
            Vergelijk doorwerken tot je AOW met jouw eigen route. Zie in één overzicht het
            indicatieve benodigde bedrag én hoeveel gezonde, vitale tijd je vóór je 75e terugwint.
          </p>
        </div>

        {/* Calculator shell */}
        <div className="mt-12 overflow-hidden rounded-xl border border-[#DCE5F2] bg-white shadow-2xl shadow-[#01245A]/10">
          {/* Brand navy header bar with step indicator */}
          <div className="flex flex-col gap-4 bg-gradient-to-r from-[#001635] via-[#01245A] to-[#01326D] px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#F8CE31] text-sm font-extrabold text-[#001635]">
                {step}/2
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">
                  {step === 1
                    ? 'Stap 1: Leeftijd & gewenste route'
                    : 'Stap 2: Maandbudget & overbruggingsbuffer'}
                </p>
                <p className="text-xs text-slate-200/85">
                  Indicatief model · 100% lokaal in je browser · resultaten updaten direct
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  step === 1
                    ? 'bg-[#F8CE31] text-[#001635]'
                    : 'bg-white/12 text-slate-100 hover:bg-white/22'
                }`}
              >
                1. Route
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  step === 2
                    ? 'bg-[#F8CE31] text-[#001635]'
                    : 'bg-white/12 text-slate-100 hover:bg-white/22'
                }`}
              >
                2. Budget
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="ml-1 inline-flex items-center gap-1 rounded-lg bg-white/12 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-white/22"
                title="Herstel standaardwaarden"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left inputs panel */}
            <div className="min-w-0 border-b border-[#DCE5F2] bg-[#F6F8FC] p-5 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
              {step === 1 ? (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="pl-current-age" className="text-sm font-semibold text-[#01245A]">
                        Huidige leeftijd
                      </label>
                      <output
                        htmlFor="pl-current-age"
                        className="font-mono text-sm font-bold text-[#01245A] bg-white px-2.5 py-1 rounded-lg border border-[#DCE5F2] tabular-nums"
                      >
                        {currentAge} jaar
                      </output>
                    </div>
                    <input
                      id="pl-current-age"
                      type="range"
                      min={28}
                      max={66}
                      step={1}
                      value={currentAge}
                      onChange={(e) => {
                        const next = Number(e.target.value);
                        setCurrentAge(next);
                        const nextAow = estimateAowAge(next);
                        if (stopAge < next) setStopAge(next);
                        if (stopAge > nextAow) setStopAge(Math.floor(nextAow));
                      }}
                      className="pl-slider mt-1"
                      style={sliderStyle(currentAge, 28, 66)}
                      aria-valuetext={`${currentAge} jaar`}
                    />
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>28 jaar</span>
                      <span>Ind. AOW: {aowAge} jaar</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="pl-stop-age" className="text-sm font-semibold text-[#01245A]">
                        Gewenste leeftijd om af te bouwen / stoppen
                      </label>
                      <output
                        htmlFor="pl-stop-age"
                        className="font-mono text-sm font-bold text-[#001635] bg-[#FEF3C0] px-2.5 py-1 rounded-lg border border-[#F8CE31] tabular-nums"
                      >
                        {effectiveStopAge} jaar
                      </output>
                    </div>
                    <input
                      id="pl-stop-age"
                      type="range"
                      min={currentAge}
                      max={Math.floor(aowAge)}
                      step={1}
                      value={Math.min(Math.floor(aowAge), Math.max(currentAge, Math.floor(effectiveStopAge)))}
                      onChange={(e) => setStopAge(Number(e.target.value))}
                      className="pl-slider mt-1"
                      style={sliderStyle(
                        Math.min(Math.floor(aowAge), Math.max(currentAge, Math.floor(effectiveStopAge))),
                        currentAge,
                        Math.max(currentAge + 1, Math.floor(aowAge))
                      )}
                      aria-valuetext={`${effectiveStopAge} jaar`}
                    />
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>{currentAge} jaar (nu)</span>
                      <span>{Math.floor(aowAge)} jaar (AOW)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="pl-career-start" className="text-sm font-semibold text-[#01245A]">
                        Startleeftijd werk
                      </label>
                      <output
                        htmlFor="pl-career-start"
                        className="font-mono text-sm font-bold text-[#01245A] bg-white px-2.5 py-1 rounded-lg border border-[#DCE5F2] tabular-nums"
                      >
                        {careerStartAge} jaar
                      </output>
                    </div>
                    <input
                      id="pl-career-start"
                      type="range"
                      min={16}
                      max={30}
                      step={1}
                      value={careerStartAge}
                      onChange={(e) => setCareerStartAge(Number(e.target.value))}
                      className="pl-slider mt-1"
                      style={sliderStyle(careerStartAge, 16, 30)}
                      aria-valuetext={`${careerStartAge} jaar`}
                    />
                  </div>

                  <fieldset>
                    <legend className="text-sm font-semibold text-[#01245A] mb-2.5">
                      Welk scenario wil je doorrekenen?
                    </legend>
                    <div className="grid gap-2">
                      {SCENARIOS.map((item) => {
                        const active = scenario === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setScenario(item.id)}
                            aria-pressed={active}
                            className={`flex items-center justify-between rounded-md border px-4 py-3 text-left transition-all ${
                              active
                                ? 'border-[#01245A] bg-[#01245A] text-white shadow-sm'
                                : 'border-[#DCE5F2] bg-white text-[#01245A] hover:border-[#01245A]/40'
                            }`}
                          >
                            <span className="text-sm font-semibold">{item.label}</span>
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${
                                active ? 'bg-[#F8CE31] text-[#001635]' : 'bg-[#F1F5FB] text-slate-600'
                              }`}
                            >
                              {item.short}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {scenario === 'deeltijd' && (
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label htmlFor="pl-parttime-days" className="text-sm font-semibold text-[#01245A]">
                          Werkdagen in deeltijdfase
                        </label>
                        <output
                          htmlFor="pl-parttime-days"
                          className="font-mono text-sm font-bold text-[#3A6829] bg-[#F1F7EE] px-2.5 py-1 rounded-lg border border-[#6CA456]/40 tabular-nums"
                        >
                          {partTimeDays} dagen / week
                        </output>
                      </div>
                      <input
                        id="pl-parttime-days"
                        type="range"
                        min={1}
                        max={4}
                        step={1}
                        value={partTimeDays}
                        onChange={(e) => setPartTimeDays(Number(e.target.value))}
                        className="pl-slider mt-1"
                        style={sliderStyle(partTimeDays, 1, 4)}
                        aria-valuetext={`${partTimeDays} dagen per week`}
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#01245A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#01326D]"
                  >
                    Verder naar maandbudget &amp; buffer
                    <ArrowRight className="h-4 w-4 text-[#F8CE31]" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="pl-budget" className="text-sm font-semibold text-[#01245A]">
                        Gewenst netto maandbudget
                      </label>
                      <output
                        htmlFor="pl-budget"
                        className="font-mono text-sm font-bold text-[#01245A] bg-white px-2.5 py-1 rounded-lg border border-[#DCE5F2] tabular-nums"
                      >
                        {formatEuro(monthlyBudget)}
                      </output>
                    </div>
                    <input
                      id="pl-budget"
                      type="range"
                      min={1500}
                      max={4500}
                      step={100}
                      value={monthlyBudget}
                      onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                      className="pl-slider mt-1"
                      style={sliderStyle(monthlyBudget, 1500, 4500)}
                      aria-valuetext={`${formatEuro(monthlyBudget)} per maand`}
                    />
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>€ 1.500</span>
                      <span>€ 2.500 (referentievideo)</span>
                      <span>€ 4.500</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="pl-buffer" className="text-sm font-semibold text-[#01245A]">
                        Beschikbare spaargeld / beleggingsbuffer
                      </label>
                      <output
                        htmlFor="pl-buffer"
                        className="font-mono text-sm font-bold text-[#3A6829] bg-[#F1F7EE] px-2.5 py-1 rounded-lg border border-[#6CA456]/40 tabular-nums"
                      >
                        {formatEuro(currentBuffer)}
                      </output>
                    </div>
                    <input
                      id="pl-buffer"
                      type="range"
                      min={0}
                      max={250000}
                      step={5000}
                      value={currentBuffer}
                      onChange={(e) => setCurrentBuffer(Number(e.target.value))}
                      className="pl-slider mt-1"
                      style={sliderStyle(currentBuffer, 0, 250000)}
                      aria-valuetext={`${formatEuro(currentBuffer)}`}
                    />
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>€ 0</span>
                      <span>€ 100.000</span>
                      <span>€ 250.000</span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#6CA456]/35 bg-[#F1F7EE] p-4">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3A6829]">
                      <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Privacy eerst — 100% lokaal
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#001635]/80 font-body">
                      Er wordt niets opgeslagen of verzonden. Alle bedragen zijn vereenvoudigde
                      indicaties zonder exacte fiscale berekening, bedoeld om scenario’s helder te
                      vergelijken.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full inline-flex items-center justify-center rounded-lg border border-[#01245A] bg-white px-6 py-3 text-sm font-semibold text-[#01245A] hover:bg-[#F1F5FB]"
                  >
                    Terug naar leeftijd &amp; scenario
                  </button>
                </div>
              )}
            </div>

            {/* Right results dashboard */}
            <div className="min-w-0 p-5 sm:p-8 lg:col-span-7 flex flex-col justify-between gap-6">
              {/* 3 KPI cards */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#6CA456]/35 bg-[#F1F7EE] p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#3A6829]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Extra vitale tijd
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#01245A] tabular-nums">
                    {formatNumber(result.extraVitalDaysWon)}{' '}
                    <span className="text-sm font-semibold text-[#3A6829]">dagen</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600 tabular-nums">
                    ≈ {formatNumber(result.extraFreeHoursWon)} vrije uren vóór 75
                  </p>
                </div>

                <div className="rounded-lg border border-[#F8CE31] bg-[#FFFBEB] p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8A6800]">
                    <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                    Benodigde brugbuffer
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#01245A] tabular-nums">
                    {formatEuro(result.netBridgeNeeded)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 tabular-nums">
                    {result.bridgeYears === 0
                      ? 'Geen brugperiode nodig'
                      : `${formatEuro(result.monthlyNeededFromBuffer)}/mnd over ${result.bridgeYears} jr`}
                  </p>
                </div>

                <div className="rounded-lg border border-[#DCE5F2] bg-[#F1F5FB] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#01245A]">
                    Huidige dekking
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#01245A] tabular-nums">
                    {result.coveragePercent}%
                  </p>
                  <p className="mt-1 text-xs text-slate-600 tabular-nums">
                    {result.bufferGap > 0
                      ? `Nog ${formatEuro(result.bufferGap)} indicatief gat`
                      : 'Buffer dekt deze brug'}
                  </p>
                </div>
              </div>

              {/* Horizontal Life / Retirement Bar */}
              <div className="rounded-lg border border-[#DCE5F2] bg-[#F6F8FC] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="text-sm font-bold text-[#01245A]">
                    Jouw pensioen- &amp; tijdbalk
                  </h3>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {result.timelineStartAge} jr → {result.timelineEndAge} jr
                  </span>
                </div>

                <div className="relative pt-7 pb-1">
                  <div
                    className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10"
                    style={{ left: `${result.nowPercent}%` }}
                  >
                    <span className="rounded-lg bg-[#01245A] px-2.5 py-0.5 text-[10px] font-bold text-[#F8CE31] whitespace-nowrap shadow-sm">
                      Nu ({currentAge})
                    </span>
                    <span className="h-9 w-0.5 bg-[#01245A]" aria-hidden="true" />
                  </div>

                  <div
                    className="flex h-7 w-full overflow-hidden rounded-lg bg-slate-200 shadow-inner"
                    role="img"
                    aria-label={`Werkfase van ${result.timelineStartAge} tot ${effectiveStopAge} jaar, brugfase van ${effectiveStopAge} tot ${aowAge} jaar, en volledige vrijheid vanaf ${aowAge} jaar.`}
                  >
                    <div
                      className="h-full bg-[#01245A] transition-all duration-300"
                      style={{ width: `${result.workPercent}%` }}
                    />
                    {result.bridgePercent > 0 && (
                      <div
                        className="h-full bg-[#F8CE31] transition-all duration-300"
                        style={{ width: `${result.bridgePercent}%` }}
                      />
                    )}
                    <div
                      className="h-full bg-[#6CA456] transition-all duration-300"
                      style={{ width: `${result.freedomPercent}%` }}
                    />
                  </div>

                  <div className="mt-4 grid gap-2 text-xs sm:grid-cols-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-sm bg-[#01245A] shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">
                        <strong className="text-[#01245A]">Opbouw &amp; werk</strong> ({result.timelineStartAge}–{effectiveStopAge})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-sm bg-[#F8CE31] ring-1 ring-[#01245A]/15 shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">
                        <strong className="text-[#01245A]">
                          {scenario === 'deeltijd' ? 'Deeltijdbrug' : scenario === 'rvu' ? 'RVU-brug' : 'Brugperiode'}
                        </strong>{' '}
                        ({result.bridgeYears} jr)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-sm bg-[#6CA456] shrink-0" aria-hidden="true" />
                      <span className="text-slate-700">
                        <strong className="text-[#01245A]">Vrijheid / AOW</strong> ({aowAge}+)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comparison table */}
              <div className="w-full max-w-full overflow-x-auto rounded-lg border border-[#DCE5F2]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <caption className="sr-only">
                    Vergelijking tussen doorwerken tot AOW en het gekozen scenario
                  </caption>
                  <thead className="bg-[#F1F5FB] text-[#01245A]">
                    <tr>
                      <th scope="col" className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                        Maatstaf
                      </th>
                      <th scope="col" className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                        AOW ({aowAge})
                      </th>
                      <th scope="col" className="px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-[#01245A] text-[#F8CE31]">
                        Scenario ({effectiveStopAge})
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE5F2] bg-white">
                    <tr>
                      <th scope="row" className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-slate-700">
                        Vitale vrije jaren vóór 75
                      </th>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 tabular-nums text-slate-600 whitespace-nowrap">
                        {result.aowYearsRemainingTo75} jr
                      </td>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 font-bold tabular-nums text-[#3A6829] bg-[#F1F7EE]/70 whitespace-nowrap">
                        {result.vitalYearsBefore75} jr
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-slate-700">
                        Bruto overbrugging
                      </th>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 tabular-nums text-slate-600 whitespace-nowrap">€ 0</td>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 font-semibold tabular-nums text-[#01245A] whitespace-nowrap">
                        {formatEuro(result.grossBridgeNeeded)}
                      </td>
                    </tr>
                    {result.rvuContribution > 0 && (
                      <tr>
                        <th scope="row" className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-slate-700">
                          Ind. RVU-ruimte (max. 3 jr)
                        </th>
                        <td className="px-3 py-2.5 sm:px-4 sm:py-3 tabular-nums text-slate-600">—</td>
                        <td className="px-3 py-2.5 sm:px-4 sm:py-3 font-semibold tabular-nums text-[#3A6829] whitespace-nowrap">
                          − {formatEuro(result.rvuContribution)}
                        </td>
                      </tr>
                    )}
                    {result.partTimeIncomeCovered > 0 && (
                      <tr>
                        <th scope="row" className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-slate-700">
                          Gedekt door deeltijd ({partTimeDays} d/wk)
                        </th>
                        <td className="px-3 py-2.5 sm:px-4 sm:py-3 tabular-nums text-slate-600">—</td>
                        <td className="px-3 py-2.5 sm:px-4 sm:py-3 font-semibold tabular-nums text-[#3A6829] whitespace-nowrap">
                          − {formatEuro(result.partTimeIncomeCovered)}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <th scope="row" className="px-3 py-2.5 sm:px-4 sm:py-3 font-medium text-slate-700">
                        Ind. effect pensioen*
                      </th>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 tabular-nums text-slate-600">Ref.</td>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3 font-semibold tabular-nums text-[#A52E29] whitespace-nowrap">
                        ca. − {formatEuro(result.estimatedMonthlyAowTradeoff)}/mnd
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500 font-body">
                <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
                <span>
                  *Sterk vereenvoudigde educatieve schatting (exclusief exacte fiscale druk,
                  inflatie, rendement en individuele pensioenreglementen). Geen persoonlijk
                  financieel of fiscaal advies.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
