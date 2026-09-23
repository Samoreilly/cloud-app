import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import {Link} from "react-router-dom";
import axios from "axios";
import {useEffect, useState} from "react";

type AppRow = {
    job: string,
    position: string,
    status: string,
    interviewDate: string,
}

export default function CalendarPage() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
    const [events, setEvents] = useState<{title: string, start: string, className: string}[]>([])

    useEffect(() => {
        axios.get<AppRow[]>(`${apiBaseUrl}/appdata`)
            .then(res => {
                setEvents(res.data.map(item => ({
                    title: `${item.job} - ${item.position} | ${item.status}`,
                    start: item.interviewDate,
                    className: `status-${item.status.toLowerCase()}`
                })))
            })
            .catch(err => console.error('Calendar load error:', err))
    }, [])

    return (
        <div className="page">
            <nav>
                <span className="brand">PathToHire</span>
                <Link to="/track">Applications</Link>
                <Link to="/calendar">Calendar</Link>
            </nav>
            <h2>Calendar</h2>
            <FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" events={events} />
        </div>
    )
}
