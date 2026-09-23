import {BrowserRouter, Route, Routes} from 'react-router-dom';
import TrackPage from "./Applications.tsx";
import CalendarPage from "./Calendar.tsx";
import TestPage from "./testtimeline.tsx";

export default function App() {

  return (
         <BrowserRouter>
           <Routes>
              <Route path="/" element={<TrackPage />} />
              <Route path="/track" element={<TrackPage />} />
             <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/test" element={<TestPage />} />
          </Routes>
         </BrowserRouter>
  )
}
