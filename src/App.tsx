import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Practice from './pages/Practice'
import Mains from './pages/Mains'
import MainsPyq from './pages/MainsPyq'
import McqRunner from './pages/McqRunner'
import Csat from './pages/Csat'
import Tests from './pages/Tests'
import TestRunner from './pages/TestRunner'
import Doubts from './pages/Doubts'
import Learn from './pages/Learn'
import LearnSubject from './pages/LearnSubject'
import LessonPage from './pages/LessonPage'
import News from './pages/News'
import Targets from './pages/Targets'
import Plans from './pages/Plans'
import Refer from './pages/Refer'
import OptionalPage from './pages/Optional'
import Mistakes from './pages/Mistakes'
import PracticeSet from './pages/PracticeSet'
import Writing from './pages/Writing'
import Interview from './pages/Interview'
import Community from './pages/Community'
import Maps from './pages/Maps'
import Shorts from './pages/Shorts'
import ProgressPage from './pages/Progress'
import DesignSystem from './pages/DesignSystem'
import { useStore } from './lib/store'

export default function App() {
  const user = useStore((s) => s.user)
  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/start" element={<Onboarding />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="targets" element={<Targets />} />
        <Route path="learn" element={<Learn />} />
        <Route path="learn/:sid" element={<LearnSubject />} />
        <Route path="learn/:sid/:lid" element={<LessonPage />} />
        <Route path="practice" element={<Practice />} />
        <Route path="practice/mcq" element={<McqRunner />} />
        <Route path="csat" element={<Csat />} />
        <Route path="tests" element={<Tests />} />
        <Route path="tests/:tid" element={<TestRunner />} />
        <Route path="mains" element={<Mains />} />
        <Route path="mains/pyq" element={<MainsPyq />} />
        <Route path="doubts" element={<Doubts />} />
        <Route path="news" element={<News />} />
        <Route path="plans" element={<Plans />} />
        <Route path="wallet" element={<Navigate to="/plans" replace />} />
        <Route path="refer" element={<Refer />} />
        <Route path="optional" element={<OptionalPage />} />
        <Route path="mistakes" element={<Mistakes />} />
        <Route path="daily-practice" element={<PracticeSet />} />
        <Route path="writing" element={<Writing />} />
        <Route path="interview" element={<Interview />} />
        <Route path="community" element={<Community />} />
        <Route path="maps" element={<Maps />} />
        <Route path="shorts" element={<Shorts />} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="design-system" element={<DesignSystem />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
