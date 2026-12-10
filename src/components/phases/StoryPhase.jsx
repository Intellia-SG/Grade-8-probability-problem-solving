import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Box, Image as ImageIcon, Sparkles } from 'lucide-react';
import Mascot from '../Mascot';
import Spinner from '../shared/Spinner';
import TreeDiagram from '../shared/TreeDiagram';
import VennDiagram from '../shared/VennDiagram';
import FrequencyChart from '../shared/FrequencyChart';
import MarbleBag from '../shared/MarbleBag';
import { STORY_PANELS } from '../../data/storyContent';
import { getStoryNarration } from '../../utils/narration';
import { narrate, playClick, assetUrl } from '../../utils/audio';
import { frac } from '../../utils/fraction';

const GOLDEN_SECTORS = Array.from({ length: 8 }, (_, i) =>
  i < 3 ? { colour: '#fbbf24', label: 'GOLD' } : { colour: '#4f46e5', label: 'BLUE' }
);

const SAMPLE_CONV_HISTORY = [
  { x: 1, y: 1 },
  { x: 5, y: 0.6 },
  { x: 10, y: 0.5 },
  { x: 20, y: 0.55 },
  { x: 50, y: 0.42 },
  { x: 100, y: 0.39 },
  { x: 200, y: 0.38 },
  { x: 400, y: 0.37 },
];

export default function StoryPhase({ onNext, audioEnabled, wonderVote }) {
  const [panelIndex, setPanelIndex] = useState(0);
  const [viewMode, setViewMode] = useState('image'); // 'image' | 'interactive'
  const panel = STORY_PANELS[panelIndex];

  useEffect(() => {
    narrate(getStoryNarration(panelIndex), audioEnabled);
  }, [panelIndex, audioEnabled]);

  const handleNext = () => {
    playClick();
    if (panelIndex < STORY_PANELS.length - 1) {
      setPanelIndex((prev) => prev + 1);
    } else {
      onNext();
    }
  };

  const handlePrev = () => {
    playClick();
    if (panelIndex > 0) {
      setPanelIndex((prev) => prev - 1);
    }
  };

  const voteText =
    wonderVote === 'true'
      ? 'True'
      : wonderVote === 'false'
      ? 'False'
      : wonderVote === 'unsure'
      ? 'Not sure'
      : 'not cast yet';

  return (
    <div className="phase-container story-phase">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 2 — STORY</span>
            <h2>The Global Chance Detectives</h2>
          </div>

          <div className="panel-dots">
            {STORY_PANELS.map((p, idx) => (
              <button
                key={p.id}
                className={`panel-dot ${idx === panelIndex ? 'active' : ''}`}
                onClick={() => setPanelIndex(idx)}
                title={`Panel ${idx + 1}: ${p.title}`}
              />
            ))}
          </div>
        </div>

        <div className="story-content-wrapper">
          {/* Visual Showcase Card */}
          <div className="story-visual-card">
            <div className="story-card-top-bar">
              <div className="story-location-badge">
                <MapPin size={16} />
                <span>{panel.location}</span>
              </div>

              <div className="story-view-toggle">
                <button
                  className={`story-toggle-btn ${viewMode === 'image' ? 'active' : ''}`}
                  onClick={() => setViewMode('image')}
                >
                  <ImageIcon size={14} />
                  <span>Story Art</span>
                </button>
                <button
                  className={`story-toggle-btn ${viewMode === 'interactive' ? 'active' : ''}`}
                  onClick={() => setViewMode('interactive')}
                >
                  <Box size={14} />
                  <span>Probability Model</span>
                </button>
              </div>

              <div className="panel-counter-badge">
                <span>Panel {panelIndex + 1} of {STORY_PANELS.length}</span>
              </div>
            </div>

            <div className="visual-graphic-container" style={{ padding: viewMode === 'image' ? 0 : 16 }}>
              {viewMode === 'image' ? (
                <img
                  src={assetUrl(panel.image)}
                  alt={panel.title}
                  className="story-panel-img"
                  onError={() => setViewMode('interactive')}
                />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {panel.visualType === 'teamUnite' && (
                <svg width="320" height="220" viewBox="0 0 320 220">
                  <ellipse cx="160" cy="110" rx="135" ry="85" fill="none" stroke="#283593" strokeWidth="2" strokeDasharray="5,5" />
                  <ellipse cx="160" cy="110" rx="90" ry="55" fill="none" stroke="#3f51b5" strokeWidth="1.5" />
                  {[
                    { x: 65, y: 80, name: 'Emma' },
                    { x: 145, y: 60, name: 'Sarah' },
                    { x: 175, y: 85, name: 'Sofia' },
                    { x: 225, y: 105, name: 'Priya' },
                    { x: 265, y: 80, name: 'Yuki' },
                    { x: 155, y: 155, name: 'Mike' },
                    { x: 255, y: 160, name: 'Liam' },
                  ].map((pin, i) => (
                    <g key={i}>
                      <circle cx={pin.x} cy={pin.y} r="5.5" fill="#00e5ff" />
                      <circle cx={pin.x} cy={pin.y} r="10" fill="none" stroke="#00e5ff" strokeWidth="1" strokeDasharray="2,2" />
                    </g>
                  ))}
                  <text x="160" y="114" fill="#ffd54f" textAnchor="middle" fontSize="15" fontWeight="bold">
                    Global Chance Detectives
                  </text>
                </svg>
              )}

              {panel.visualType === 'theoreticalSpinner' && (
                <Spinner sectors={GOLDEN_SECTORS} size={200} rotation={0} />
              )}

              {panel.visualType === 'lawOfLargeNumbers' && (
                <FrequencyChart history={SAMPLE_CONV_HISTORY} theoretical={0.375} />
              )}

              {panel.visualType === 'parisTree' && (
                <TreeDiagram
                  stages={[
                    { label: 'Heads', p: frac(1, 2) },
                    { label: 'Roll 6', p: frac(1, 6) },
                  ]}
                  highlight="both"
                />
              )}

              {panel.visualType === 'rioVenn' && (
                <VennDiagram
                  labels={['Robot Soccer', 'Puzzle Dome']}
                  onlyA={15}
                  onlyB={8}
                  both={7}
                  neither={10}
                  highlight="union"
                />
              )}

              {panel.visualType === 'mysteryBag' && (
                <MarbleBag counts={{ red: 5, blue: 3 }} />
              )}
                </div>
              )}
            </div>
          </div>

          {/* Narrative Dialogue Card */}
          <div className="story-text-card">
            <h3 className="story-title">{panel.title}</h3>
            <div className="story-dialog-box">
              {panel.paragraphs.map((p, idx) => (
                <p key={idx} className="story-body-text">
                  {p}
                </p>
              ))}
            </div>

            {/* Key Idea Card (Title not narrated) */}
            <div
              style={{
                background: 'rgba(255, 193, 7, 0.12)',
                border: '1px solid rgba(255, 193, 7, 0.4)',
                borderRadius: 14,
                padding: '12px 16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#ffd54f', fontWeight: 800, fontSize: '0.85rem', marginBottom: 4 }}>
                <Sparkles size={14} />
                <span>KEY PROBABILITY IDEA</span>
              </div>
              <p style={{ margin: 0, color: '#ffffff', fontSize: '0.94rem', fontWeight: 600 }}>
                {panel.keyIdea}
              </p>
            </div>

            {/* Wonder Vote Resolution on Panel 6 */}
            {panelIndex === STORY_PANELS.length - 1 && (
              <div
                style={{
                  background: 'rgba(0, 230, 118, 0.12)',
                  border: '1px solid rgba(0, 230, 118, 0.45)',
                  borderRadius: 14,
                  padding: '12px 16px',
                }}
              >
                <div style={{ color: '#00e676', fontWeight: 800, fontSize: '0.88rem', marginBottom: 4 }}>
                  🔍 WONDER VOTE RESOLVED
                </div>
                <p style={{ margin: 0, color: '#ffffff', fontSize: '0.92rem' }}>
                  You voted <strong>{voteText}</strong>. The sign says 1 in 2, which is 0.5. The real probability is 3/8, which is 0.375. The sign is <strong>FALSE</strong> — and now you can prove it!
                </p>
              </div>
            )}

            <div className="story-mascot-companion">
              <Mascot mood={panelIndex === 5 ? 'celebrating' : 'curious'} size="medium" />
              <div className="story-nav-buttons">
                <button
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  disabled={panelIndex === 0}
                  style={{ opacity: panelIndex === 0 ? 0.5 : 1 }}
                >
                  <ArrowLeft size={16} />
                  <span>Prev</span>
                </button>
                <button className="btn btn-primary" onClick={handleNext}>
                  <span>{panelIndex < STORY_PANELS.length - 1 ? 'Next Panel' : 'Enter Detective Lab'}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

