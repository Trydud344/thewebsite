import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarPlus, Megaphone, TrendingUp } from 'lucide-react';
import LightRays from './components/LightRays';
import ShinyText from './components/ShinyText';
import BorderGlow from './components/BorderGlow';
import './App.css';

const cards = [
  { title: 'Create an Event', desc: 'Set the date, pick a location, and share it with your community in under a minute.', icon: CalendarPlus },
  { title: 'Spread the Word', desc: 'Your event goes live instantly. Reach the people who matter most.', icon: Megaphone },
  { title: 'Watch It Grow', desc: 'Track RSVPs, see engagement rise, and watch your city come alive.', icon: TrendingUp },
];

const glowProps = {
  edgeSensitivity: 30,
  glowColor: '40 80 80',
  backgroundColor: '#0d0d0d',
  borderRadius: 20,
  glowRadius: 30,
  glowIntensity: 0.8,
  coneSpread: 25,
  colors: ['#c084fc', '#f472b6', '#38bdf8'],
};

function App() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <div className="App">
      <section className="App-hero">
        <div className="App-rays-background">
          <LightRays
            raysOrigin="top-center"
            raysColor="#ffffff"
            raysSpeed={1}
            lightSpread={0.4}
            rayLength={2.5}
            followMouse={true}
            mouseInfluence={0.08}
            noiseAmount={0}
            distortion={0.03}
          />
        </div>
        <div className="App-content">
          <h1 className="App-headline">
            <ShinyText
              text="Your city is waiting. Are you?"
              speed={3}
              color="#b5b5b5"
              shineColor="#ffffff"
              spread={120}
              direction="left"
              yoyo
            />
          </h1>
          <p className="App-subheadline">
            <ShinyText
              text="Create an event in seconds. Watch your people show up."
              speed={4}
              color="rgba(255,255,255,0.4)"
              shineColor="#ffffff"
              spread={100}
              direction="left"
              yoyo
            />
          </p>
        </div>
      </section>

      <section className={`App-cards${expandedIndex !== null ? ' App-cards--blurred' : ''}`}>
        {cards.map((card, i) => (
          <div key={i} className="App-card-slot">
            <AnimatePresence mode="wait">
              {expandedIndex !== i && (
                <motion.div
                  key={`grid-card-${i}`}
                  layoutId={`card-${i}`}
                  className="App-card-wrapper"
                  onClick={() => setExpandedIndex(i)}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                >
                  <BorderGlow {...glowProps}>
                    <div className="App-card-content">
                      <div className="App-icon-square">
                        <card.icon size={20} color="#ffffff" strokeWidth={2} />
                      </div>
                      <h2 className="App-card-title">{card.title}</h2>
                      <p className="App-card-desc">{card.desc}</p>
                    </div>
                  </BorderGlow>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </section>

      <AnimatePresence>
        {expandedIndex !== null && (
          <>
            <motion.div
              key="backdrop"
              className="App-overlay-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setExpandedIndex(null)}
            />
            <motion.div
              key={`expanded-${expandedIndex}`}
              layoutId={`card-${expandedIndex}`}
              className="App-expanded-card"
              transition={{ type: 'spring', stiffness: 300, damping: 26, mass: 0.85 }}
            >
              <BorderGlow {...glowProps} borderRadius={24}>
                <motion.div
                  className="App-card-content App-expanded-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                >
                  {(() => {
                    const Icon = cards[expandedIndex].icon;
                    return (
                      <div className="App-icon-square App-expanded-icon-square">
                        <Icon size={28} color="#ffffff" strokeWidth={2} />
                      </div>
                    );
                  })()}
                  <h2 className="App-card-title">{cards[expandedIndex].title}</h2>
                  <p className="App-card-desc">{cards[expandedIndex].desc}</p>
                  <div className="App-expanded-placeholder">
                    <p>More details coming soon.</p>
                  </div>
                </motion.div>
              </BorderGlow>
              <motion.button
                className="App-close-btn"
                onClick={() => setExpandedIndex(null)}
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                transition={{ delay: 0.25, type: 'spring', stiffness: 360, damping: 22 }}
              >
                &times;
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
