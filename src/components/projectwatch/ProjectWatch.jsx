import React, { useCallback, useEffect, useRef, useState } from "react";
import "./ProjectWatch.css";

const SWIPE_STEP_DEGREES = 34;

/**
 * Interactive Omnitrix-inspired rotary watch dial adapted to showcase top projects.
 * 100% driven by centralized CSS tokens from src/config/theme.config.js.
 * Supports:
 * - Touch/pointer circular drag rotation on the outer bezel
 * - Accessible Prev/Next buttons & direct index pills (44px+ touch targets)
 * - Keyboard ArrowLeft/ArrowRight navigation & Power toggle
 * - Reduced-motion preference
 */
export function ProjectWatch({
  projects = [],
  activeIndex: controlledIndex,
  defaultOn = true,
  brand = "TOP PROJECTS",
  className = "",
  onProjectChange,
}) {
  const safeProjects = Array.isArray(projects) ? projects : [];
  const isControlled = typeof controlledIndex === "number";

  const [isOn, setIsOn] = useState(defaultOn);
  const [internalIndex, setInternalIndex] = useState(0);
  const [ringRotation, setRingRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dialRef = useRef(null);
  const pointerRef = useRef(null);

  const currentIndex = isControlled
    ? Math.min(Math.max(controlledIndex, 0), Math.max(safeProjects.length - 1, 0))
    : internalIndex;

  const activeProject = safeProjects[currentIndex];

  const updateIndex = useCallback(
    (nextIndex, direction = 1) => {
      if (!safeProjects.length) return;
      const wrapped =
        ((nextIndex % safeProjects.length) + safeProjects.length) %
        safeProjects.length;

      if (!isControlled) {
        setInternalIndex(wrapped);
      }
      setRingRotation((rot) => rot + direction * 90);
      onProjectChange?.(safeProjects[wrapped], wrapped);
    },
    [isControlled, onProjectChange, safeProjects]
  );

  const stepProject = useCallback(
    (direction) => {
      updateIndex(currentIndex + direction, direction);
    },
    [currentIndex, updateIndex]
  );

  useEffect(() => {
    if (!isControlled && safeProjects.length && internalIndex >= safeProjects.length) {
      setInternalIndex(0);
    }
  }, [internalIndex, isControlled, safeProjects.length]);

  const getPointerAngle = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    return (Math.atan2(y, x) * 180) / Math.PI;
  };

  const handlePointerDown = (event) => {
    if (!isOn || safeProjects.length < 2) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerRef.current = {
      id: event.pointerId,
      angle: getPointerAngle(event),
      accumulated: 0,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;

    const nextAngle = getPointerAngle(event);
    let delta = nextAngle - pointer.angle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    pointer.angle = nextAngle;
    pointer.accumulated += delta;

    while (pointer.accumulated >= SWIPE_STEP_DEGREES) {
      pointer.accumulated -= SWIPE_STEP_DEGREES;
      stepProject(1);
    }
    while (pointer.accumulated <= -SWIPE_STEP_DEGREES) {
      pointer.accumulated += SWIPE_STEP_DEGREES;
      stepProject(-1);
    }
  };

  const handlePointerUp = (event) => {
    if (pointerRef.current?.id !== event.pointerId) return;
    pointerRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event) => {
    if (!isOn) return;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      stepProject(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      stepProject(-1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsOn(false);
    }
  };

  return (
    <div
      className={`pw-root ${className}`.trim()}
      aria-label="Interactive project selector watch"
    >
      <div className={`pw-watch ${isOn ? "pw-is-on" : ""}`}>
        {/* Rotatable Concentric Outer Dial */}
        <div
          ref={dialRef}
          className={`pw-dial ${isDragging ? "pw-dial-dragging" : ""} ${
            isOn ? "pw-dial-active" : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          role="slider"
          aria-label="Rotate dial or use arrow keys to switch top projects"
          aria-valuemin={1}
          aria-valuemax={safeProjects.length}
          aria-valuenow={currentIndex + 1}
          aria-valuetext={activeProject?.title || "No project"}
          tabIndex={isOn ? 0 : -1}
          style={{ transform: `rotate(${ringRotation}deg)` }}
        >
          <span className="pw-dial-mark pw-mark-top" />
          <span className="pw-dial-mark pw-mark-right" />
          <span className="pw-dial-mark pw-mark-bottom" />
          <span className="pw-dial-mark pw-mark-left" />
          <span className="pw-dial-center" />
        </div>

        {/* Concentric Inner Bezel & Screen */}
        <div className="pw-bezel">
          <div className="pw-screen" aria-live="polite">
            <div
              className={`pw-screen-content ${isOn ? "pw-content-visible" : ""}`}
            >
              {activeProject ? (
                <article className="pw-project">
                  <div className="pw-screen-topline">
                    <span className="pw-brand">{brand}</span>
                    <span className="pw-live">
                      <i aria-hidden="true" /> ACTIVE
                    </span>
                  </div>

                  <div className="pw-project-art">
                    {activeProject.image ? (
                      <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        draggable={false}
                      />
                    ) : (
                      <span aria-hidden="true">
                        {activeProject.icon || "0" + (currentIndex + 1)}
                      </span>
                    )}
                  </div>

                  <div className="pw-project-meta">
                    {activeProject.subtitle || "TOP PROJECT"}
                  </div>

                  <h3 className="pw-project-title">{activeProject.title}</h3>

                  {!!activeProject.technologies?.length && (
                    <div className="pw-tags">
                      {activeProject.technologies.slice(0, 3).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  )}

                  <div className="pw-project-footer">
                    <span>
                      {String(currentIndex + 1).padStart(2, "0")} /{" "}
                      {String(safeProjects.length).padStart(2, "0")}
                    </span>
                    {activeProject.href ? (
                      <a
                        href={activeProject.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        OPEN ↗
                      </a>
                    ) : (
                      <span>SELECTED</span>
                    )}
                  </div>
                </article>
              ) : (
                <div className="pw-empty">NO PROJECTS CONFIGURED</div>
              )}
            </div>

            {!isOn && (
              <div className="pw-off-state">
                <span className="pw-off-symbol" aria-hidden="true">
                  ✳
                </span>
                <strong>{brand}</strong>
                <small>TAP POWER TO ACTIVATE</small>
              </div>
            )}

            <div className="pw-screen-glare" aria-hidden="true" />
          </div>
        </div>

        {/* Accessible 44px+ Power Crown Button */}
        <button
          type="button"
          className={`pw-power ${isOn ? "pw-power-on" : ""}`}
          onClick={() => setIsOn((val) => !val)}
          aria-pressed={isOn}
          aria-label={isOn ? "Put project watch in standby" : "Activate project watch"}
          title={isOn ? "Standby" : "Power On"}
        >
          <span aria-hidden="true" />
        </button>

        <div className="pw-side-button pw-side-button-top" aria-hidden="true" />
        <div className="pw-side-button pw-side-button-bottom" aria-hidden="true" />
      </div>

      {/* Mobile & Desktop Accessible Control Bar (>=44px touch targets) */}
      <div className="pw-controls">
        <button
          type="button"
          onClick={() => {
            if (!isOn) setIsOn(true);
            stepProject(-1);
          }}
          aria-label="Previous top project"
          className="pw-step-btn"
        >
          ← Prev
        </button>

        <div className="pw-index-pills" role="tablist" aria-label="Select top project">
          {safeProjects.map((project, index) => {
            const selected = isOn && index === currentIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Show ${project.title}`}
                onClick={() => {
                  if (!isOn) setIsOn(true);
                  const dir = index >= currentIndex ? 1 : -1;
                  updateIndex(index, dir);
                }}
                className={`pw-index-pill ${selected ? "is-active" : ""}`}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            if (!isOn) setIsOn(true);
            stepProject(1);
          }}
          aria-label="Next top project"
          className="pw-step-btn"
        >
          Next →
        </button>
      </div>

      <p className="pw-hint">
        {isOn
          ? "DRAG DIAL, USE ARROWS, OR TAP INDEX"
          : "WATCH IN STANDBY — PRESS POWER CROWN"}
      </p>
    </div>
  );
}

export default ProjectWatch;
