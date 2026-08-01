import { useState } from 'react';
import type { ProjectTutorial, TutorialStep } from '../types/project';
import './TutorialPanel.css';

interface TutorialPanelProps {
  tutorial: ProjectTutorial;
  activeStepIndex: number;
  onSelectStep: (index: number) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function TutorialPanel({
  tutorial,
  activeStepIndex,
  onSelectStep,
  onNext,
  onPrev
}: TutorialPanelProps) {
  const currentStep: TutorialStep | undefined = tutorial.steps[activeStepIndex];
  const totalSteps = tutorial.steps.length;

  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);

  // Reset quiz state when active step changes
  const handleStepChange = (newIndex: number) => {
    setQuizSelected(null);
    setQuizAnswered(false);
    onSelectStep(newIndex);
  };

  const handleNextStep = () => {
    setQuizSelected(null);
    setQuizAnswered(false);
    onNext();
  };

  const handlePrevStep = () => {
    setQuizSelected(null);
    setQuizAnswered(false);
    onPrev();
  };

  const handleSelectOption = (index: number) => {
    if (quizAnswered) return;
    setQuizSelected(index);
    setQuizAnswered(true);
  };

  if (!currentStep) return null;

  const isQuizCorrect = quizSelected === currentStep.quiz?.correctIndex;

  return (
    <div className="tutorial-panel">
      <div className="tutorial-header">
        <div className="tutorial-title-row">
          <span className="tutorial-badge">🎓 Guided Code Tour</span>
          <span className="step-counter">
            Step {activeStepIndex + 1} of {totalSteps}
          </span>
        </div>
        <p className="tutorial-overview">{tutorial.overview}</p>
        
        {/* Progress Bar */}
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${((activeStepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Algorithm Strategy Card */}
      {tutorial.algorithm && (
        <div className="algorithm-card">
          <div className="algorithm-header">
            <span className="algorithm-icon">🧠</span>
            <div className="algorithm-title-group">
              <h4 className="algorithm-title">{tutorial.algorithm.title}</h4>
              <span className="algorithm-concept-tag">
                Concept: {tutorial.algorithm.keyConcept}
                {tutorial.algorithm.timeComplexity ? ` • Complexity: ${tutorial.algorithm.timeComplexity}` : ''}
              </span>
            </div>
          </div>
          <p className="algorithm-strategy">{tutorial.algorithm.strategy}</p>
          {tutorial.algorithm.stepsSummary && tutorial.algorithm.stepsSummary.length > 0 && (
            <div className="algorithm-steps-list">
              <strong>Algorithm Flowchart:</strong>
              <ul>
                {tutorial.algorithm.stepsSummary.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Step Pills Navigation */}
      <div className="step-pills">
        {tutorial.steps.map((step, idx) => (
          <button
            key={idx}
            className={`step-pill ${idx === activeStepIndex ? 'active' : ''}`}
            onClick={() => handleStepChange(idx)}
            title={`Step ${idx + 1}: Line ${step.lineNumber}`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      {/* Main Step Content Card */}
      <div className="step-card">
        <div className="step-card-header">
          <h3>{currentStep.title}</h3>
          <span className="line-tag">
            Line {currentStep.lineNumber}
            {currentStep.endLineNumber ? `-${currentStep.endLineNumber}` : ''}
          </span>
        </div>

        <p className="step-explanation">{currentStep.explanation}</p>

        {/* Vedanshi's Tip */}
        {currentStep.vedanshiTip && (
          <div className="vedanshi-tip-card">
            <div className="tip-avatar">👧‍💻</div>
            <div className="tip-content">
              <div className="tip-author">Vedanshi's Tip</div>
              <p>{currentStep.vedanshiTip}</p>
            </div>
          </div>
        )}

        {/* Variable Watcher Box */}
        {currentStep.variables && Object.keys(currentStep.variables).length > 0 && (
          <div className="variable-watcher-box">
            <div className="watcher-header">
              <span className="watcher-icon">📦</span>
              <strong>Variable Watcher</strong>
            </div>
            <div className="watcher-grid">
              {Object.entries(currentStep.variables).map(([name, val]) => (
                <div key={name} className="variable-badge">
                  <span className="var-name">{name}</span>
                  <span className="var-arrow">➔</span>
                  <span className="var-value">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Checkpoint Quiz */}
        {currentStep.quiz && (
          <div className="quiz-card">
            <div className="quiz-header">
              <span className="quiz-icon">❓</span>
              <strong>Quick Checkpoint Quiz</strong>
            </div>
            <p className="quiz-question">{currentStep.quiz.question}</p>
            <div className="quiz-options">
              {currentStep.quiz.options.map((opt, idx) => {
                let btnClass = 'quiz-opt-btn';
                if (quizAnswered) {
                  if (idx === currentStep.quiz?.correctIndex) {
                    btnClass += ' correct';
                  } else if (idx === quizSelected) {
                    btnClass += ' incorrect';
                  }
                }
                return (
                  <button
                    key={idx}
                    className={btnClass}
                    onClick={() => handleSelectOption(idx)}
                    disabled={quizAnswered}
                  >
                    <span className="opt-letter">{String.fromCharCode(65 + idx)}.</span>
                    <span className="opt-text">{opt}</span>
                  </button>
                );
              })}
            </div>
            {quizAnswered && (
              <div className={`quiz-feedback ${isQuizCorrect ? 'success' : 'fail'}`}>
                {isQuizCorrect ? (
                  <span>🎉 <strong>Awesome job!</strong> {currentStep.quiz.explanation}</span>
                ) : (
                  <span>💡 <strong>Nice try!</strong> {currentStep.quiz.explanation}</span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Prev / Next Controls */}
      <div className="tutorial-nav-controls">
        <button
          className="btn-nav btn-prev"
          onClick={handlePrevStep}
          disabled={activeStepIndex === 0}
        >
          ← Previous
        </button>
        <button
          className="btn-nav btn-next"
          onClick={handleNextStep}
          disabled={activeStepIndex === totalSteps - 1}
        >
          Next Step →
        </button>
      </div>
    </div>
  );
}
