import React, { useState, useEffect } from 'react';
import { glossaryTerms } from '../data/glossaryData';
import { speechEngine } from '../services/speechSynthesis';

export const GlossarySection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [playingTerm, setPlayingTerm] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = speechEngine.subscribe((speaking) => {
      if (!speaking) {
        setPlayingTerm(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const categories = ['All', ...Array.from(new Set(glossaryTerms.map((t) => t.category).filter(Boolean)))];

  const filtered = glossaryTerms.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.def.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSpeak = (term: string, def: string) => {
    if (playingTerm === term) {
      speechEngine.stop();
      setPlayingTerm(null);
      return;
    }

    setPlayingTerm(term);
    speechEngine.speakText(`${term}. ${def}`, 'female', () => {
      setPlayingTerm(null);
    }, term);
  };

  return (
    <section className="py-12 px-4 md:px-8 bg-[#264653] text-white min-h-[80vh] rounded-3xl shadow-xl my-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-[#e9c46a] font-bold tracking-widest text-xs uppercase bg-white/10 px-3 py-1 rounded-full">
            Clinical Dictionary
          </span>
          <h2 className="text-3xl md:text-5xl mt-3 mb-2 font-serif font-extrabold text-[#f4f1de]">
            Interactive Medical Glossary
          </h2>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto">
            Search 25+ essential medical terms, clinical abbreviations, and anatomical terminology. Click the speaker icon to listen to native pronunciation or stop audio.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search medical terms (e.g., Abdomen, CPR, SOB, Cardiology)..."
              className="w-full pl-11 pr-4 py-3.5 bg-white text-gray-900 rounded-2xl shadow-inner focus:outline-none focus:ring-2 focus:ring-[#e76f51] font-medium placeholder-gray-400"
            />
            <span className="absolute left-4 top-3.5 text-gray-400 text-lg">🔍</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as string)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-[#e76f51] text-white shadow-sm'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div className="bg-white text-gray-900 p-6 md:p-8 rounded-2xl border border-gray-200 shadow-xl max-h-[600px] overflow-y-auto space-y-3">
          {filtered.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No medical terms found matching "{searchTerm}"
            </p>
          ) : (
            filtered.map((item) => {
              const isPlaying = playingTerm === item.term;
              return (
                <div
                  key={item.term}
                  className="bg-white border-l-4 border-[#e76f51] p-4 rounded-xl shadow-xs hover:shadow-md transition flex justify-between items-center group"
                >
                  <div className="flex-1 pr-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#264653] text-lg">{item.term}</span>
                      <span className="text-xs font-semibold text-[#e76f51] bg-[#e76f51]/10 px-2 py-0.5 rounded-md">
                        [{item.pos}]
                      </span>
                      {item.category && (
                        <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md hidden sm:inline">
                          {item.category}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{item.def}</p>
                  </div>

                  <button
                    onClick={() => handleSpeak(item.term, item.def)}
                    className={`p-2.5 rounded-full text-lg transition flex-shrink-0 cursor-pointer ${
                      isPlaying
                        ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400'
                        : 'bg-gray-100 text-[#264653] hover:bg-[#e76f51] hover:text-white'
                    }`}
                    title={isPlaying ? "Stop audio" : "Listen Pronunciation"}
                  >
                    {isPlaying ? '⏹️' : '🔊'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
