import { Link } from 'react-router-dom';
import './index.css';

export default function Home() {

    return (
        <div className="min-h-screen bg-white">

            <nav className="bg-white shadow-sm relative">
                <div className="max-w-7xl px-4 sm:px-6 py-2 flex items-center">

                    <Link to="/" className="flex items-center">
                        <span className="text-xl md:text-3xl font-bold text-blue-600">PathToHire</span>
                    </Link>

                    <div className="flex justify-start gap-4 font-medium md:text-sm text-xs items-center ml-3 pt-1">
                        <Link to="/track" className="text-gray-700 hover:text-blue-600">Applications</Link>
                        <Link to="/calendar" className="text-gray-700 hover:text-blue-600">Calendar</Link>
                    </div>

                </div>

            </nav>

            <div className="max-w-3xl mx-auto p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-3">Your applications</h1>
                <p className="text-gray-600 mb-6">Track each application and see interview dates on the calendar.</p>
                <div className="flex gap-3">
                    <Link to="/track" className="px-4 py-2 bg-blue-600 text-white rounded-md">Open tracker</Link>
                    <Link to="/calendar" className="px-4 py-2 border border-gray-300 rounded-md text-gray-700">Open calendar</Link>
                </div>
            </div>
        </div>
    );
}
