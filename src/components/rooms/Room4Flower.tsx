import React, { useState } from 'react';
import { FlowerIllustration } from '../illustrations/FlowerIllustration';
import { soundEngine } from '../../services/soundEngine';
import { 
  Sun, 
  Droplets, 
  CloudRain, 
  Sparkles, 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft,
  Leaf
} from 'lucide-react';

interface Room4Props {
  onNextRoom: () => void;
  onSecretFound: (key: string, msg: string) => void;
}

export const Room4Flower: React.FC<Room4Props> = ({ onNextRoom, onSecretFound }) => {
  const [currentStage, setCurrentStage] = useState<number>(0);
  const [petalNote, setPetalNote] = useState<string | null>(null);

  const petalThoughts = [
    "Patience is also a quiet form of care.",
    "Listening without an immediate agenda or solution.",
    "Space does not mean absence or forgetting.",
    "Kindness is gentle, never demanding.",
    "A comfortable silence is just as valuable as conversation.",
    "Affection should feel like fresh air, not weight.",
    "Allowing someone room to breathe is true respect.",
    "Growth happens in its own quiet time.",
  ];

  const stageDescriptions = [
    {
      id: 0,
      title: 'Stage 1: The Seed',
      actionLabel: 'Plant the Seed 🌱',
      icon: <Leaf className="w-4 h-4 text-emerald-500" />,
      content: [
        'Every friendship begins somewhere.',
        'Sometimes, it starts with an ordinary conversation, a silly joke, or a person we never expected to become so important to us.',
        'Then, without any grand announcement, the little things begin to matter.',
      ],
    },
    {
      id: 1,
      title: 'Stage 2: The Flower',
      actionLabel: 'Observe the Sprout 🌿',
      icon: <Sparkles className="w-4 h-4 text-emerald-600" />,
      content: [
        "I've always felt there's a difference between simply liking something and genuinely caring about it.",
        'When we admire a flower, we notice its beauty. When we care for it, we try to understand what it needs.',
        'To me, that difference has always felt important in friendship, too.',
      ],
    },
    {
      id: 2,
      title: 'Stage 3: The Bud',
      actionLabel: 'Nurture the Bud 🌸',
      icon: <Sparkles className="w-4 h-4 text-pink-500" />,
      content: [
        'Friendships develop in layers. Just like a bud, they cannot be rushed open with impatient hands.',
        'They unfold when the environment feels safe, unhurried, and genuine.',
      ],
    },
    {
      id: 3,
      title: 'Stage 4: Sunshine',
      actionLabel: 'Offer Sunshine ☀️',
      icon: <Sun className="w-4 h-4 text-amber-500" />,
      content: [
        'For me, communication has often felt like sunshine.',
        'The little conversations, random thoughts, silly stories, and ordinary updates can make a friendship feel warm and alive.',
        'Sometimes, a simple conversation can brighten a day more than we realise.',
        '— But I’m learning something important: not everyone needs the same amount of sunshine at the same time.',
      ],
    },
    {
      id: 4,
      title: 'Stage 5: Water',
      actionLabel: 'Add Water 💧',
      icon: <Droplets className="w-4 h-4 text-sky-500" />,
      content: [
        'Care can be like water.',
        'It helps something grow, but even water can become too much when we forget to notice what the flower needs.',
        'I think I sometimes made that mistake.',
        'I cared so much about expressing what was in my heart that I didn’t always recognise when my words and messages were becoming overwhelming.',
        'I’m sorry for that.',
      ],
    },
    {
      id: 5,
      title: 'Stage 6: The Rain',
      actionLabel: 'Allow the Gentle Rain 🌧️',
      icon: <CloudRain className="w-4 h-4 text-indigo-400" />,
      content: [
        'Sometimes, doing less is not the same as caring less.',
        'Sometimes, giving someone room to breathe is one of the kindest things we can do.',
        'I am learning that love, care, and friendship cannot grow through constant effort from just one side. They need understanding from both people.',
      ],
    },
    {
      id: 6,
      title: 'Stage 7: The Growing Flower',
      actionLabel: 'The Full Bloom 🌻',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      content: [
        'I still believe communication matters. I still believe small moments can keep a friendship warm.',
        'But I also understand that a friendship needs to feel comfortable for both people.',
        'I don’t want to force a flower to bloom according to my own timetable.',
        'I simply hope that, if we both want it, we can learn how to care for our friendship in a way that gives both of us room to grow.',
        '— "Care is not only about how much we give. It is also about how well we understand what the other person needs."',
      ],
    },
  ];

  const handleNextStage = () => {
    if (currentStage < 6) {
      soundEngine.playWaterDrop();
      setCurrentStage(currentStage + 1);
    }
  };

  const handlePrevStage = () => {
    if (currentStage > 0) {
      soundEngine.playClick();
      setCurrentStage(currentStage - 1);
    }
  };

  const handlePetalClick = (index: number) => {
    soundEngine.playChime();
    setPetalNote(petalThoughts[index % petalThoughts.length]);
    onSecretFound(
      'flowerPetals',
      `Petal Reflection: "${petalThoughts[index % petalThoughts.length]}"`
    );
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-6 sm:py-10 select-none">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-500 text-xs font-semibold uppercase tracking-wider">
          <span>🌻</span>
          <span>Room 4</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          THE LITTLE FLOWER
        </h2>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-body leading-relaxed max-w-lg mx-auto italic">
          "There's something I've wanted to explain to you, and somehow, a little flower seems like the best way to say it."
        </p>
      </div>

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Flower Canvas */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <div className="relative p-4 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl flex items-center justify-center w-full max-w-xs sm:max-w-sm aspect-square">
            <FlowerIllustration
              stage={currentStage}
              onPetalClick={handlePetalClick}
              size={260}
            />
          </div>

          {currentStage >= 6 && (
            <p className="text-xs text-[var(--text-muted)] italic mt-3 text-center">
              Tap any petal on the flower for quiet reflections 🌸
            </p>
          )}

          {petalNote && (
            <div className="mt-3 p-3 rounded-xl bg-pink-500/10 border border-pink-400/30 text-xs text-pink-700 dark:text-pink-300 text-center animate-fadeIn max-w-xs">
              "{petalNote}"
            </div>
          )}
        </div>

        {/* Right: The Reflection Passage & Interactive Controls */}
        <div className="md:col-span-7 space-y-5">
          <div className="p-6 sm:p-7 rounded-3xl glass-panel border border-[var(--border-color)] shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-color)] flex items-center gap-2">
                {stageDescriptions[currentStage].icon}
                {stageDescriptions[currentStage].title}
              </span>
              <span className="text-xs text-[var(--text-muted)] font-mono">
                {currentStage + 1} of 7
              </span>
            </div>

            {/* Reflection Paragraphs */}
            <div className="space-y-3 min-h-[170px] text-xs sm:text-sm text-[var(--text-primary)] font-body leading-relaxed animate-fadeIn">
              {stageDescriptions[currentStage].content.map((paragraph, idx) => (
                <p 
                  key={idx}
                  className={paragraph.startsWith('—') ? 'font-semibold text-[var(--accent-color)] pt-1 italic' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Step Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)]">
              <button
                onClick={handlePrevStage}
                disabled={currentStage === 0}
                className="px-3 py-1.5 rounded-xl border border-[var(--border-color)] text-xs font-medium hover:border-[var(--accent-color)] disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex gap-1.5">
                {stageDescriptions.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      soundEngine.playWaterDrop();
                      setCurrentStage(idx);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      currentStage === idx
                        ? 'bg-[var(--accent-color)] w-5'
                        : 'bg-[var(--border-color)]'
                    }`}
                    aria-label={`Jump to stage ${idx + 1}`}
                  />
                ))}
              </div>

              {currentStage < 6 ? (
                <button
                  onClick={handleNextStage}
                  className="px-3.5 py-1.5 rounded-xl bg-[var(--accent-color)] text-white text-xs font-semibold hover:opacity-90 transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-xs font-semibold text-emerald-500">
                  Peaceful Bloom ✨
                </span>
              )}
            </div>
          </div>

          {/* Quick Stage Shortcuts */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => {
                soundEngine.playClick();
                setCurrentStage(3); // Sun
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-500 text-xs font-medium hover:bg-amber-500/20 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Sunshine</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playWaterDrop();
                setCurrentStage(4); // Water
              }}
              className="px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-500 text-xs font-medium hover:bg-sky-500/20 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Droplets className="w-3.5 h-3.5" />
              <span>Water</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playWaterDrop();
                setCurrentStage(5); // Rain
              }}
              className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-400/30 text-indigo-400 text-xs font-medium hover:bg-indigo-500/20 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <CloudRain className="w-3.5 h-3.5" />
              <span>Rain</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playChime();
                setCurrentStage(6); // Full Bloom
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-500 text-xs font-medium hover:bg-emerald-500/20 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bloom</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-12 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] text-center sm:text-left">
          Next stop: Floating letters drifting in the midnight sky, shared without expectations...
        </p>

        <button
          onClick={() => {
            soundEngine.playWhoosh();
            onNextRoom();
          }}
          className="px-6 py-3 rounded-2xl bg-[var(--accent-color)] text-white font-heading font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-md cursor-pointer"
        >
          <span>Continue to The Unsent Letters</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

