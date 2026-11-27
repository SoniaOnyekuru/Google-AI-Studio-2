import { User } from 'firebase/auth';
import { BookOpen, Compass, Layers, Menu, MessageSquare, PenLine, UserCheck, UserPlus, X } from 'lucide-react';
import { useState } from 'react';
import { AppView, PracticeMode } from '../types/french';

interface TopBarProps {
  activeView: AppView;
  activePracticeMode: PracticeMode;
  onNavigate: (view: AppView, practiceMode?: PracticeMode) => void;
  onOpenDialogue: () => void;
  user: User | null;
  onOpenAccount: () => void;
}

interface NavDestination {
  id: string;
  view: AppView;
  practiceMode?: PracticeMode;
  label: string;
  mobileLabel: string;
  icon: typeof Compass;
}

const NAV_ITEMS: NavDestination[] = [
  {
    id: 'home',
    view: 'situations',
    label: 'Home',
    mobileLabel: 'Home',
    icon: Compass,
  },
  {
    id: 'phrasebook',
    view: 'phrasebook',
    label: 'Phrasebook',
    mobileLabel: 'Phrasebook',
    icon: BookOpen,
  },
  {
    id: 'practice',
    view: 'practice',
    practiceMode: 'fill-blank',
    label: 'Practice',
    mobileLabel: 'Practice',
    icon: PenLine,
  },
  {
    id: 'conversations',
    view: 'practice',
    practiceMode: 'dialogue',
    label: 'Conversations',
    mobileLabel: 'Dialogue',
    icon: MessageSquare,
  },
  {
    id: 'guide',
    view: 'guide',
    label: 'Sentence Guide',
    mobileLabel: 'Guide',
    icon: Layers,
  },
];

export function TopBar({
  activeView,
  activePracticeMode,
  onNavigate,
  onOpenDialogue,
  user,
  onOpenAccount,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isItemActive = (item: NavDestination): boolean => {
    if (item.view !== activeView) return false;
    if (item.view === 'practice') {
      if (item.id === 'conversations') {
        return activePracticeMode === 'dialogue';
      }
      return activePracticeMode === 'fill-blank';
    }
    return true;
  };

  const handleSelect = (item: NavDestination) => {
    setMobileMenuOpen(false);
    onNavigate(item.view, item.practiceMode);
  };

  return (
    <>
      <header className="bg-[#FDFBF7] border-b border-[#E6DDD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 h-16 sm:h-18 flex items-center justify-between gap-4 lg:gap-8">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('situations');
            }}
            className="font-display text-[17px] sm:text-xl font-semibold tracking-tight text-[#24211E] whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1D2E] rounded-sm cursor-pointer"
          >
            Un Croissant, s&apos;il vous plaît
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1D2E] rounded-sm ${
                    isActive
                      ? 'text-[#6E1D2E]'
                      : 'text-[#57524C] hover:text-[#24211E]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6E1D2E] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
            >
              {user ? (
                <>
                  <UserCheck className="w-4 h-4 text-[#23533A]" aria-hidden="true" />
                  <span>{user.displayName?.split(' ')[0] || 'Account'}</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 text-[#6E1D2E]" aria-hidden="true" />
                  <span>Sign up</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDialogue();
              }}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
            >
              Dialogue
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#24211E] hover:bg-[#EFE7DA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Responsive navigation menu"
            className="lg:hidden border-t border-[#E6DDD0] bg-[#FDFBF7] px-4 sm:px-8 py-4 space-y-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F6EAEB] text-[#6E1D2E]'
                      : 'text-[#24211E] hover:bg-[#EFE7DA]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="pt-2 space-y-2 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-xl transition-colors cursor-pointer"
              >
                {user ? (
                  <>
                    <UserCheck className="w-4 h-4 text-[#23533A]" aria-hidden="true" />
                    <span>Account ({user.displayName?.split(' ')[0] || 'Signed in'})</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 text-[#6E1D2E]" aria-hidden="true" />
                    <span>Optional: Sign up / Sign in</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDialogue();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-xl transition-colors cursor-pointer"
              >
                Dialogue
              </button>
            </div>
          </nav>
        )}
      </header>

      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-15 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E6DDD0] grid grid-cols-4 items-center px-1"
      >
        {NAV_ITEMS.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = isItemActive(item);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6E1D2E] rounded-md ${
                isActive ? 'text-[#6E1D2E] font-semibold' : 'text-[#57524C]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span>{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
