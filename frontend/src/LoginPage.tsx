import {type FormEvent, useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import backBtn from "./assets/backbutton.png"

function LoginPage() {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string | null>('');
    const navigate = useNavigate();

    const handleLogin = async (e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault();
        if(!email || !password){
            setError('please fill in all fields');
            return;
        }
        setError('');

        try {
            const response = await axios.post('http://localhost:8080/login', {
                email,
                password,
            }, {withCredentials: true});
            console.log('Login successful:', response.data);
            navigate('/home');
        } catch (err) {
            setError('Invalid credentials or an error occurred');
            console.error('Login error:', err);
        }
    };

    return (

        <div className="min-h-screen bg-gray-50 flex items-center justify-center relative">
            <div className="absolute top-2 left-3 w-10 h-10" >
                <a href="/"> <img src={backBtn} alt="back button"/>
                </a>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login</h2>

                {/* Email/Password Form */}
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm">{error}</div>
                    )}

                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                    >
                        Login
                    </button>
                </form>

                <div className="mt-4 text-center text-sm">
                    Don't have an account?{' '}
                    <a href="/signup" className="text-blue-600 hover:underline">
                        Sign up
                    </a>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;