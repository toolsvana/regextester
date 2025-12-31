'use client';
import { useState } from 'react';

export default function RegexTesterTool() {
  const [pattern, setPattern] = useState('');
  const [testString, setTestString] = useState('');
  const [flags, setFlags] = useState({ g: true, i: false, m: false });
  const [matches, setMatches] = useState<RegExpMatchArray | null>(null);
  const [error, setError] = useState('');

  const testRegex = () => {
    try {
      setError('');
      const flagString = Object.entries(flags).filter(([_, v]) => v).map(([k]) => k).join('');
      const regex = new RegExp(pattern, flagString);
      const result = testString.match(regex);
      setMatches(result);
    } catch (err) {
      setError('Invalid regular expression');
      setMatches(null);
    }
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Regex Tester</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Test regular expressions with live matching. Perfect for debugging regex patterns and learning regex syntax.</p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">Regular Expression Pattern</label>
          <input type="text" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="Enter regex pattern..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 font-mono text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"/>
        </div>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={flags.g} onChange={(e) => setFlags({...flags, g: e.target.checked})} className="rounded border-white/10 bg-slate-900/40 text-cyan-500"/>
            Global (g)
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={flags.i} onChange={(e) => setFlags({...flags, i: e.target.checked})} className="rounded border-white/10 bg-slate-900/40 text-cyan-500"/>
            Case Insensitive (i)
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={flags.m} onChange={(e) => setFlags({...flags, m: e.target.checked})} className="rounded border-white/10 bg-slate-900/40 text-cyan-500"/>
            Multiline (m)
          </label>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">Test String</label>
          <textarea value={testString} onChange={(e) => setTestString(e.target.value)} placeholder="Enter text to test..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 min-h-[150px]"/>
        </div>

        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <button onClick={testRegex} disabled={!pattern || !testString} className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-8 py-3 font-semibold uppercase tracking-wide text-white transition hover:opacity-90 disabled:opacity-50">
          Test Regex
        </button>

        {matches && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <h3 className="mb-4 text-sm font-medium text-slate-300">
              {matches.length} Match{matches.length !== 1 ? 'es' : ''} Found
            </h3>
            <div className="space-y-2">
              {matches.map((match, idx) => (
                <div key={idx} className="rounded-lg border border-white/10 bg-slate-900/60 px-4 py-3">
                  <code className="font-mono text-sm text-cyan-400">{match}</code>
                </div>
              ))}
            </div>
          </div>
        )}

        {matches === null && !error && pattern && testString && (
          <div className="rounded-xl border border-yellow-400/20 bg-yellow-400/10 px-4 py-3 text-sm text-yellow-300">
            No matches found
          </div>
        )}
      </div>
    </section>
  );
}
