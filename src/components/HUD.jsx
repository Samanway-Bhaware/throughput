import { useState, useEffect } from 'react';
import { DollarSign, Activity, Clock, Heart, Users, RotateCcw, List, HelpCircle, Volume2, VolumeX, BookOpen, Briefcase, Map, Trophy, BarChart3, Wrench } from 'lucide-react';
import useGameStore from '../store/useGameStore';
import { LEVEL_CONFIGS } from '../engine/LevelConfigs';
import Tooltip from './Tooltip';

import ExportButton from './ExportButton';

import InterviewHUD from './InterviewHUD';
import { INTERVIEW_SCENARIOS } from '../engine/InterviewConfigs';

function StatCard({ icon, label, value, unit, color, animate, tooltip, compact }) {
  const Icon = icon;
  return (
    <Tooltip text={tooltip} position="bottom">
      <div style={{
        display: 'flex', alignItems: 'center', gap: compact ? 6 : 8,
        padding: compact ? '4px 8px' : '5px 12px',
        borderRadius: 6,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--border-primary)',
        minWidth: compact ? 54 : 76,
      }}>
        <Icon size={compact ? 10 : 11} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span style={{ fontSize: compact ? 8 : 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.1em', lineHeight: 1 }}>
            {label}
          </span>
          <span
            className={animate ? 'animate-value-pop' : ''}
            style={{ fontSize: compact ? 12 : 15, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color, lineHeight: 1.1 }}
          >
            {value}{unit && <span style={{ fontSize: compact ? 8 : 10, fontWeight: 400, marginLeft: 2, opacity: 0.7 }}>{unit}</span>}
          </span>
        </div>
      </div>
    </Tooltip>
  );
}

const hudBtnStyle = (compact) => ({
  padding: compact ? '4px 7px' : '5px 10px',
  background: 'transparent',
  color: 'var(--text-secondary)',
  border: '1px solid var(--border-primary)',
  borderRadius: 6,
  fontSize: compact ? 10 : 11,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: 5,
  fontFamily: 'inherit',
  fontWeight: 500,
  transition: 'all 150ms',
  whiteSpace: 'nowrap',
});

export default function HUD() {
  const { money, rps, latency, metrics, level, gameStatus, toggleLevelSelect, retryLevel, setTargetTraffic, setShowTour, budgetShake, sandboxMode, setShowConceptLibrary, interviewMode, loadInterview, toggleLearningPaths, toggleMetricsDashboard, showMetricsDashboard, toggleLevelEditor } = useGameStore();
  const [showInterviewPicker, setShowInterviewPicker] = useState(false);
  const config = LEVEL_CONFIGS[level] || LEVEL_CONFIGS[0];
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isCompact = windowWidth <= 768;
  const isPhone = windowWidth <= 480;

  const latencyColor = latency > 200 ? 'var(--color-critical)' : latency > 100 ? 'var(--color-warning)' : 'var(--color-healthy)';
  const healthColor = metrics.healthPercent > 70 ? 'var(--color-healthy)' : metrics.healthPercent > 30 ? 'var(--color-warning)' : 'var(--color-critical)';

  return (
    <nav role="toolbar" aria-label="Game controls" style={{
      height: isPhone ? 48 : 56,
      background: 'rgba(7, 7, 13, 0.92)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: isPhone ? '0 8px' : isCompact ? '0 12px' : '0 20px',
      zIndex: 10,
      flexShrink: 0,
      gap: 8,
    }}>
      {!isPhone && (
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexShrink: 0 }}>
          <h1 style={{ margin: 0, fontSize: isCompact ? 13 : 15, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', fontFamily: "'JetBrains Mono', monospace" }}>
            THROUGHPUT
          </h1>
          <span style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 500 }}>
            {interviewMode ? 'interview' : sandboxMode ? 'sandbox' : `lvl ${level} · ${config.name}`}
          </span>
        </div>
      )}

      <div data-tour="hud-stats" style={{ display: 'flex', gap: isPhone ? 4 : 8, flexWrap: 'wrap', justifyContent: 'center', flex: 1, minWidth: 0 }}>
        <StatCard
          icon={DollarSign} label="Budget" value={`$${money.toLocaleString()}`}
          color={budgetShake ? 'var(--color-critical)' : 'var(--color-healthy)'}
          animate={budgetShake}
          tooltip="Your remaining money to buy infrastructure components"
          compact={isPhone}
        />
        <StatCard
          icon={Activity} label="Traffic" value={rps.toLocaleString()} unit="RPS"
          color="var(--color-info)" animate={gameStatus === 'playing'}
          tooltip="Current requests per second hitting your system"
          compact={isPhone}
        />
        <StatCard
          icon={Clock} label="Latency" value={latency} unit="ms"
          color={latencyColor}
          tooltip="Average response time — lower is better. Green < 100ms, yellow < 200ms, red ≥ 200ms"
          compact={isPhone}
        />
        <StatCard
          icon={Heart} label="Health" value={`${metrics.healthPercent}%`}
          color={healthColor}
          tooltip="Percentage of your infrastructure nodes that are healthy and not overloaded"
          compact={isPhone}
        />
        {metrics.bouncedUsers > 0 && !isPhone && (
          <StatCard
            icon={Users} label="Bounced" value={metrics.bouncedUsers}
            color="var(--color-critical)"
            tooltip="Users who left because latency in their region was too high"
            compact={isPhone}
          />
        )}
      </div>

      <div style={{ display: 'flex', gap: isPhone ? 4 : 8, alignItems: 'center', flexShrink: 0 }}>
        <InterviewHUD />
        {gameStatus === 'playing' && (
          <Tooltip text={`Ramp traffic to the objective target (${config.targetTraffic.toLocaleString()} RPS)`} position="bottom">
            <button
              data-tour="spike-traffic"
              onClick={() => { setTargetTraffic(config.targetTraffic); }}
              style={{
                padding: isPhone ? '5px 8px' : '5px 12px',
                background: 'rgba(91,141,239,0.08)', color: 'var(--color-info)',
                border: '1px solid rgba(91,141,239,0.25)', borderRadius: 6,
                fontWeight: 600, fontSize: isPhone ? 10 : 11,
                cursor: 'pointer', transition: 'all 150ms',
                display: 'flex', alignItems: 'center', gap: 5,
                fontFamily: 'inherit',
              }}
            >
              <Activity size={12} />
              {!isCompact && 'Run Simulation'}
            </button>
          </Tooltip>
        )}
        {gameStatus === 'failed' && (
          <button
            onClick={retryLevel}
            style={{
              padding: '5px 12px', background: 'rgba(240,82,82,0.1)', color: 'var(--color-critical)',
              border: '1px solid rgba(240,82,82,0.3)', borderRadius: 6, fontWeight: 600, fontSize: 11,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'inherit',
            }}
          >
            <RotateCcw size={12} /> Retry
          </button>
        )}

        <div style={{ width: 1, height: 18, background: 'var(--border-primary)', flexShrink: 0 }} />

        <Tooltip text="Browse and select levels" position="bottom">
          <button onClick={toggleLevelSelect} style={hudBtnStyle(isPhone)}>
            <List size={13} />{!isCompact && ' Levels'}
          </button>
        </Tooltip>
        <Tooltip text="Interactive concept library" position="bottom">
          <button onClick={() => setShowConceptLibrary(true)} style={hudBtnStyle(isPhone)}>
            <BookOpen size={13} />{!isCompact && ' Learn'}
          </button>
        </Tooltip>
        <Tooltip text="Learning Paths — structured curriculum tracks" position="bottom">
          <button onClick={toggleLearningPaths} style={{ ...hudBtnStyle(isPhone), color: 'var(--color-healthy)', borderColor: 'rgba(52,212,114,0.2)', background: 'rgba(52,212,114,0.06)' }}>
            <Map size={13} />{!isCompact && ' Paths'}
          </button>
        </Tooltip>

        <Tooltip text="Live metrics dashboard" position="bottom">
          <button
            onClick={toggleMetricsDashboard}
            style={{
              ...hudBtnStyle(isPhone),
              background: showMetricsDashboard ? 'var(--color-info-bg)' : undefined,
              color: showMetricsDashboard ? 'var(--color-info)' : undefined,
              borderColor: showMetricsDashboard ? 'rgba(91,141,239,0.35)' : undefined,
            }}
          >
            <BarChart3 size={13} />
          </button>
        </Tooltip>
        <Tooltip text="Custom Level Editor" position="bottom">
          <button onClick={toggleLevelEditor} style={hudBtnStyle(isPhone)}>
            <Wrench size={13} />{!isCompact && ' Create'}
          </button>
        </Tooltip>
        <div style={{ position: 'relative' }}>
          <Tooltip text="Interview Prep — timed system design challenges" position="bottom">
            <button
              onClick={() => setShowInterviewPicker(prev => !prev)}
              style={{ ...hudBtnStyle(isPhone), color: '#9b6fda', borderColor: 'rgba(155,111,218,0.3)', background: 'rgba(155,111,218,0.07)' }}
            >
              <Briefcase size={13} />{!isCompact && ' Interview'}
            </button>
          </Tooltip>
          {showInterviewPicker && (
            <>
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 29 }}
                onClick={() => setShowInterviewPicker(false)}
              />
              <div style={{
                position: 'absolute', top: '100%', right: 0, marginTop: 6,
                background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
                borderRadius: 8, padding: 6, width: 250, zIndex: 30,
                boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
              }}>
                <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', padding: '4px 8px', marginBottom: 4, letterSpacing: '0.12em' }}>
                  Pick a Scenario
                </div>
                {INTERVIEW_SCENARIOS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => { setShowInterviewPicker(false); loadInterview(i); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '7px 10px', borderRadius: 6, width: '100%',
                      background: 'transparent', border: 'none',
                      cursor: 'pointer', textAlign: 'left', marginBottom: 2,
                      color: 'inherit', fontFamily: 'inherit',
                      transition: 'background 150ms',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <Briefcase size={11} style={{ color: '#9b6fda', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{s.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        
        {!isPhone && (
          <Tooltip text="Take a guided tour of the interface" position="bottom">
            <button
              onClick={() => setShowTour(true)}
              style={{
                width: 30, height: 30, borderRadius: 6,
                background: 'transparent', border: '1px solid var(--border-primary)',
                color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', flexShrink: 0, transition: 'all 150ms',
              }}
            >
              <HelpCircle size={13} />
            </button>
          </Tooltip>
        )}

      </div>
      {/* Live region for screen reader announcements */}
      <div aria-live="polite" aria-atomic="true" className="sr-only" id="game-announcer" />
    </nav>
  );
}
