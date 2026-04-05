import React, { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import './TrackerPage.css';
import CycleCalendar from './CycleCalendar';
import FlowLogger from './FlowLogger';
import CyclePhaseBanner from './CyclePhaseBanner';
import PredictionCard from './PredictionCard';
import SymptomTags from './SymptomTags';
import KnowYourBody from './KnowYourBody';
import AICycleChecker from './AICycleChecker';

const CYCLE_LENGTH = 28;

const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const fromDateKey = (dateKey) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const getCycleDayFromStart = (startDate, todayDate) => {
  const start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const today = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate());
  const msInDay = 1000 * 60 * 60 * 24;
  const rawDiff = Math.floor((today - start) / msInDay);

  // Keep cycle day in a friendly 1-28 range even for long gaps.
  return ((rawDiff % CYCLE_LENGTH) + CYCLE_LENGTH) % CYCLE_LENGTH + 1;
};

function TrackerPage() {
  const today = new Date();
  const todayKey = toDateKey(today);

  const [periodDays, setPeriodDays] = useState([]);
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [flowByDate, setFlowByDate] = useState({});
  const [symptomsByDate, setSymptomsByDate] = useState({});

  const sortedPeriodDays = useMemo(() => [...periodDays].sort(), [periodDays]);

  const cycleAnchorDate = useMemo(() => {
    if (sortedPeriodDays.length > 0) {
      return fromDateKey(sortedPeriodDays[0]);
    }
    return today;
  }, [sortedPeriodDays, today]);

  const cycleDay = useMemo(
    () => getCycleDayFromStart(cycleAnchorDate, today),
    [cycleAnchorDate, today],
  );

  const selectedFlow = flowByDate[selectedDate] || '';
  const selectedSymptoms = symptomsByDate[selectedDate] || [];
  const isSelectedDatePeriod = periodDays.includes(selectedDate);

  const handleTogglePeriodDay = (dateKey) => {
    setPeriodDays((previousDays) => {
      if (previousDays.includes(dateKey)) {
        return previousDays.filter((dayKey) => dayKey !== dateKey);
      }
      return [...previousDays, dateKey];
    });

    setSelectedDate(dateKey);
  };

  const handleSelectFlow = (flowLevel) => {
    if (!isSelectedDatePeriod) {
      return;
    }

    setFlowByDate((previousFlowByDate) => ({
      ...previousFlowByDate,
      [selectedDate]: flowLevel,
    }));
  };

  const handleToggleSymptom = (symptomLabel) => {
    setSymptomsByDate((previousSymptomsByDate) => {
      const symptomsForDate = previousSymptomsByDate[selectedDate] || [];
      const hasSymptom = symptomsForDate.includes(symptomLabel);

      const nextSymptoms = hasSymptom
        ? symptomsForDate.filter((symptom) => symptom !== symptomLabel)
        : [...symptomsForDate, symptomLabel];

      return {
        ...previousSymptomsByDate,
        [selectedDate]: nextSymptoms,
      };
    });
  };

  const handleSaveDailyLog = () => {
    // Placeholder until backend integration is available.
    console.log('Saved tracker log', {
      date: selectedDate,
      flow: flowByDate[selectedDate] || 'Not logged',
      symptoms: symptomsByDate[selectedDate] || [],
      periodMarked: periodDays.includes(selectedDate),
    });
  };

  return (
    <section className="tracker-page" aria-label="Cycle tracking dashboard">
      <div className="stagger-card delay-1">
        <CyclePhaseBanner cycleDay={cycleDay} />
      </div>

      <div className="tracker-date-row stagger-card delay-2">
        <span className="tracker-date-chip">
          Tracking for {fromDateKey(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </span>
      </div>

      <section className="tracker-main-grid">
        <div className="tracker-left-column">
          <div className="stagger-card delay-2">
            <CycleCalendar
              periodDays={periodDays}
              selectedDate={selectedDate}
              onTogglePeriodDay={handleTogglePeriodDay}
              onSelectDate={setSelectedDate}
            />
          </div>

          <div className="stagger-card delay-3">
            <FlowLogger
              selectedDate={selectedDate}
              isActive={isSelectedDatePeriod}
              selectedFlow={selectedFlow}
              onSelectFlow={handleSelectFlow}
            />
          </div>
        </div>

        <div className="tracker-right-column">
          <div className="stagger-card delay-3">
            <PredictionCard cycleDay={cycleDay} cycleLength={CYCLE_LENGTH} periodDuration={5} />
          </div>

          <div className="stagger-card delay-4">
            <SymptomTags
              selectedDate={selectedDate}
              selectedSymptoms={selectedSymptoms}
              onToggleSymptom={handleToggleSymptom}
              onSaveLog={handleSaveDailyLog}
            />
          </div>
        </div>
      </section>

      <div className="stagger-card delay-4">
        <KnowYourBody />
      </div>

      <div className="stagger-card delay-5">
        <AICycleChecker />
      </div>

      <button type="button" className="tracker-page-fab" aria-label="Save tracker entry">
        <Plus size={24} />
      </button>
    </section>
  );
}

export default TrackerPage;
