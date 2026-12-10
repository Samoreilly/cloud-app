import {type FormEvent, useEffect, useState} from 'react';
import axios from "axios";
import { Link } from "react-router-dom";
import Timeline from "./Timeline.tsx"


interface formData {
    job:string;
    position:string;
    status:string;
    description:string;
    interviewDate:string;
}
interface trackData{
    id:string;
    job:string;
    position:string;
    status:string;
    description:string;
    date: string;
    interviewDate:string;
}
interface editFormData{
    id:string;
    job:string;
    position:string;
    status:string;
    description:string;
    interviewDate:string;
}
interface appStats{
    interviews:number;
    offers:number;
    hired:number;
    rejections:number;
}

const initialEditState: editFormData = {
    id:'',
    job: '',
    position: '',
    status: '',
    description: '',
    interviewDate:''
};

const initialFormState: formData = {
    job: '',
    position: '',
    status: '',
    description: '',
    interviewDate:''
};

function readError(err: unknown) {
    if (axios.isAxiosError(err) && typeof err.response?.data === 'string') {
        return err.response.data;
    }
    return 'Could not save the application';
}

export default function TrackPage(){
    const [form, setForm] = useState<formData>(initialFormState);
    const [hideForm, setHideForm] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    const [track, setTrack] = useState<trackData[]>([]);
    const [editForm, setEditForm] = useState<editFormData>(initialEditState)
    const [timeline , showTimeline] = useState<boolean>(false);
    const [tlId, setTlId] = useState<string>('');

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

    const initialStats : appStats = {
        interviews:0,
        offers:0,
        hired:0,
        rejections:0,
    }
    const [stats, setStats] = useState<appStats>(initialStats);
    const [trackId, setTrackId] = useState<string | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [updStats,setUpdStats] = useState<boolean>(false);

    const cancelForm = () => {
        setForm(initialFormState);
        setHideForm(true);
    }

    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    useEffect(() => {
        fetch(`${apiBaseUrl}/appdata`)
            .then(response => {
                console.log(response);
                return response.json();
            })
            .then(data => {
                console.log(data);
                setTrack(data);

                const stats : appStats = {
                    interviews:0,
                    offers:0,
                    hired:0,
                    rejections:0,
                }
                for (let i = 0; i < data.length; i++) {
                    if(data[i].status === 'Interviewing'){
                        stats.interviews++;
                    }else if(data[i].status === 'Rejected'){
                        stats.rejections++;
                    }
                    else if(data[i].status === 'Offered'){
                        stats.offers++;
                    }else if(data[i].status === 'Hired'){
                        stats.hired++;
                    }
                    setStats(stats)
                }
            })
            .catch(error => console.error('error', error));
    }, [form, editForm,deleteId,updStats]);



    const handleSubmit = async(e: FormEvent<HTMLFormElement>) => {
        console.log("submitted")
        e.preventDefault();
        console.log("adjilajdalidjaldija>>>>", form);
        try {
            const response = await axios.post(`${apiBaseUrl}/application`, {
                ...form,
                interviewDate: form.interviewDate || null,
            });

            if(response.status === 200){
                setHideForm(true)
                setForm(initialFormState)

            }
            console.log(response.data)
        } catch (err) {
            setError(readError(err));
            console.error(err);
        }
    };


    const handleEdit = async(e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        try {
            const response = await axios.post(`${apiBaseUrl}/editapp`, {
                ...editForm,
                interviewDate: editForm.interviewDate || null,
            })

            if(response.status === 200){
                const updated = await axios.get(`${apiBaseUrl}/appdata`);
                setTrack(updated.data);
                setTrackId(null)
                setHideForm(true)
                setEditForm(initialEditState);
            }
            console.log(response.data)
        } catch (err) {
            setError(readError(err));
            console.error(err);
        }
    };
    const handleDelete = async(id: string) => {
        console.log("before delete",id)

        try {
            const response = await axios.post(`${apiBaseUrl}/deleteapp?id=${encodeURIComponent(id)}`);


            if(response.status === 200){
                const updated = await axios.get(`${apiBaseUrl}/appdata`);
                setTrack(updated.data);
                setDeleteId(null);
                console.log("deleted")
                console.log(track)


            }
            console.log(response.data)
        } catch (err) {
            setError('Could not delete the application');
            console.error(err);
        }
    };

    return(
        <>
            <div className="page">
                <nav>
                    <span className="brand">PathToHireDemo</span>
                    <Link to="/track">Applications</Link>
                    <Link to="/calendar">Calendar</Link>
                </nav>

                <div className="stats">
                    <div className="stat hired">Jobs landed <b>{stats.hired}</b></div>
                    <div className="stat interviewing">Interviews <b>{stats.interviews}</b></div>
                    <div className="stat offered">Offers <b>{stats.offers}</b></div>
                    <div className="stat rejected">Rejections <b>{stats.rejections}</b></div>
                </div>

                {timeline && <Timeline currentStep={tlId} />}

                {hideForm ? (
                    <button type="button" onClick={() => setHideForm(false)}>Add Application</button>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="job">Company</label>
                        <input id="job" type="text" value={form.job} onChange={(e) => setForm({...form, job:e.target.value})} required />
                        <label htmlFor="position">Position</label>
                        <input id="position" type="text" value={form.position} onChange={(e) => setForm({...form, position:e.target.value})} required />
                        <label htmlFor="status">Status</label>
                        <select id="status" value={form.status} onChange={(e) => setForm({...form, status:e.target.value})} required>
                            <option value="">No status</option>
                            <option value="Hired">Hired</option>
                            <option value="Interviewing">Interviewing</option>
                            <option value="Offered">Offered</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                        <label htmlFor="interviewDate">Interview date</label>
                        <input id="interviewDate" type="datetime-local" onChange={(e) => setForm({...form, interviewDate:e.target.value})} />
                        <label htmlFor="description">Description</label>
                        <textarea id="description" value={form.description} onChange={(e) => setForm({...form, description:e.target.value})} required />
                        <button type="submit">Track your application</button>
                        <button className="cancel" type="button" onClick={cancelForm}>Cancel</button>
                        {error && <p className="error">{error}</p>}
                    </form>
                )}

                <h2>Your applications</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Position</th>
                            <th>Status</th>
                            <th>Description</th>
                            <th>Interview date</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {track?.map((t: trackData) => (
                            trackId === t.id ? (
                                <tr key={t.id}>
                                    <td colSpan={6}>
                                        <form onSubmit={handleEdit}>
                                            <input type="text" value={editForm.job} onChange={(e) => setEditForm({ ...editForm, job: e.target.value })} />
                                            <input type="text" value={editForm.position} onChange={(e) => setEditForm({ ...editForm, position: e.target.value })} />
                                            <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}>
                                                <option value="">No status</option>
                                                <option value="Hired">Hired</option>
                                                <option value="Interviewing">Interviewing</option>
                                                <option value="Offered">Offered</option>
                                                <option value="Rejected">Rejected</option>
                                            </select>
                                            <input type="text" value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
                                            <input type="datetime-local" onChange={(e) => setEditForm({ ...editForm, interviewDate: e.target.value })} />
                                            <button type="submit">Save</button>
                                        </form>
                                    </td>
                                </tr>
                            ) : (
                                <tr key={t.id} onClick={() => { setTlId(t.status); showTimeline(true); }}>
                                    <td>{t.job}</td>
                                    <td>{t.position}</td>
                                    <td className={t.status.toLowerCase()}>{t.status}</td>
                                    <td>{t.description}</td>
                                    <td>{t.interviewDate ? formatDate(t.interviewDate) : ''}</td>
                                    <td>
                                        <button type="button" onClick={(e) => {
                                            e.stopPropagation();
                                            setEditForm({
                                                id: t.id,
                                                job: t.job,
                                                position: t.position,
                                                status: t.status,
                                                description: t.description,
                                                interviewDate: t.interviewDate
                                            });
                                            setTrackId(t.id);
                                        }}>Edit</button>
                                        <button type="button" onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(t.id);
                                        }}>Delete</button>
                                    </td>
                                </tr>
                            )
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}
