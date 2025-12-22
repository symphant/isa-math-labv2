import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function StepBox({ title, steps }) {
  const [idx, setIdx] = React.useState(0);
  const [showAll, setShowAll] = React.useState(false);

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 shadow-lg mb-6">
      <h3 className="text-2xl font-semibold mb-2">{title}</h3>
      <button onClick={() => setShowAll(!showAll)} className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 mb-2">
        {showAll ? "Hide all steps" : "Show all steps"}
      </button>
      {!showAll ? (
        <div>
          <div className="bg-zinc-800 p-4 rounded font-mono text-lg whitespace-pre-wrap mb-2">
            {steps[idx]}
          </div>
          <div className="flex gap-2">
            <button onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0} className="px-3 py-1 rounded bg-zinc-700 disabled:opacity-40">Prev</button>
            <button onClick={() => setIdx(Math.min(steps.length - 1, idx + 1))} disabled={idx === steps.length - 1} className="px-3 py-1 rounded bg-zinc-700 disabled:opacity-40">Next</button>
            <button onClick={() => setIdx(steps.length - 1)} className="px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 ml-auto">Jump to last</button>
          </div>
        </div>
      ) : (
        <div className="space-y-2 mt-2">
          {steps.map((s, i) => (
            <div key={i} className="bg-zinc-800 p-3 rounded font-mono text-lg whitespace-pre-wrap">{s}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900 text-zinc-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl">👹🔥😹</div>
          <div>
            <h1 className="text-3xl font-extrabold">Isa's Math Lab</h1>
            <p className="text-zinc-400">Lock in season. u got this Isabel.</p>
          </div>
        </header>
        <main className="space-y-4">
          <Link to="/exponents" className="block p-4 bg-zinc-800 rounded hover:bg-zinc-700">Exponents & Logarithms</Link>
          <Link to="/factoring" className="block p-4 bg-zinc-800 rounded hover:bg-zinc-700">Factoring & Polynomials</Link>
          <Link to="/lcd" className="block p-4 bg-zinc-800 rounded hover:bg-zinc-700">LCD of Rational Expressions</Link>
          <Link to="/synthetic" className="block p-4 bg-zinc-800 rounded hover:bg-zinc-700">Synthetic Division</Link>
        </main>
      </div>
    </div>
  );
}

function ExponentsPage() {
  const steps = [
    `Equation: 5 ln(5x - 9) + 11 = 26
Subtract 11: 5 ln(5x - 9) = 15
Divide by 5: ln(5x - 9) = 3
Exponentiate: 5x - 9 = e³
Solve x: x = (e³ + 9)/5 ≈ 5.8171`,
    `Example 2: ln(x+2) = 4
Exponentiate: x+2 = e^4
Solve: x = e^4 - 2 ≈ 53.598`,
    `Example 3: 3 ln(2x-5) = 6
Divide by 3: ln(2x-5) = 2
Exponentiate: 2x-5 = e²
Solve: x = (e² + 5)/2 ≈ 7.194`,
  ];
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-8">
      <Link to="/" className="text-emerald-500 hover:underline">&larr; Back Home</Link>
      <h2 className="text-2xl font-bold mt-4 mb-4">Exponents & Logarithms</h2>
      <StepBox title="Problems" steps={steps} />
    </div>
  );
}

function FactoringPage() {
  const steps = [
    `Factor x⁴ - 4x² - 4x + 8
Try roots: x = 1, -1, 2, -2
Test x=2: 16 -16 -8 +8=0
So x-2 is a factor
Divide: x³ + 2x² -4
Factorization: (x-2)(x³+2x²-4)`,
    `Example 2: x³ - 3x² -4x +12
Test x=2: 8-12-8+12=0
Factor: x-2
Divide: x² - x -6
Factor: (x-2)(x-3)(x+2)`
  ];
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-8">
      <Link to="/" className="text-emerald-500 hover:underline">&larr; Back Home</Link>
      <h2 className="text-2xl font-bold mt-4 mb-4">Factoring & Polynomials</h2>
      <StepBox title="Problems" steps={steps} />
    </div>
  );
}

function LCDPage() {
  const steps = [
    `x/(x²-16) + (x-1)/(x²+x-20)
Factor: x²-16=(x-4)(x+4), x²+x-20=(x+5)(x-4)
LCD: (x-4)(x+4)(x+5)`,
    `Example 2: 1/(x²-9) + 2/(x²+5x+6)
Factor: x²-9=(x-3)(x+3), x²+5x+6=(x+2)(x+3)
LCD=(x-3)(x+3)(x+2)`
  ];
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-8">
      <Link to="/" className="text-emerald-500 hover:underline">&larr; Back Home</Link>
      <h2 className="text-2xl font-bold mt-4 mb-4">LCD of Rational Expressions</h2>
      <StepBox title="Problems" steps={steps} />
    </div>
  );
}

function SyntheticDivisionPage() {
  const steps = [
    `Divide x²+5x+1 by x+3
Coefficients: 1,5,1
Bring down 1
-3*1=-3, add:5+(-3)=2
-3*2=-6, add:1+(-6)=-5
Quotient: x+2, Remainder: -5`,
    `Example 2: Divide 2x³+3x²-5x+6 by x-2
Coefficients: 2,3,-5,6
Bring down 2
2*2=4, add:3+4=7
2*7=14, add:-5+14=9
2*9=18, add:6+18=24
Quotient: 2x²+7x+9, Remainder: 24` 
  ];
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-8">
      <Link to="/" className="text-emerald-500 hover:underline">&larr; Back Home</Link>
      <h2 className="text-2xl font-bold mt-4 mb-4">Synthetic Division</h2>
      <StepBox title="Problems" steps={steps} />
    </div>
  );
}

export default function IsaMathLabMultiPage() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exponents" element={<ExponentsPage />} />
        <Route path="/factoring" element={<FactoringPage />} />
        <Route path="/lcd" element={<LCDPage />} />
        <Route path="/synthetic" element={<SyntheticDivisionPage />} />
      </Routes>
    </Router>
  );
}
