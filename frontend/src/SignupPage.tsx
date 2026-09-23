import {type FormEvent, useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import backBtn from "./assets/backbutton.png"

function SignupPage() {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const[username,setUsername] = useState<string>('');
    const [error, setError] = useState<string | null>('');
    const navigate = useNavigate();


    const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!email || !username || !password){
            setError('fill in empty fields please');
            return;
        }
        setError('');

        try {
            const response = await axios.post('http://localhost:8080/signup', {
                email,
                username,
                password,
            });
            console.log('Signup successful:', response.data);
            navigate('/login');
        } catch (err) {
            setError('Details are invalid');
            console.error('Signup error:', err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="absolute top-2 left-3 w-10 h-10" >
                <a href="/"> <img src={backBtn} alt="back button"/>
                </a>
            </div>
            <div className="bg-white p-5 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Signup</h2>

                <div className = "text-center mb-5 text-xl font-semibold">

                    Create an account with PathToHire

                </div>

                {/* Email/Password Form */}
                <form onSubmit={handleSignup} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e)=> setUsername(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required


                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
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
                        Signup
                    </button>
                </form>

                {/* Signup Link */}
                <div className="mt-4 text-center text-sm">
                    Already have an account?{' '}
                    <a href="/login" className="text-blue-600 hover:underline">
                        Log in
                    </a>
                </div>
            </div>
        </div>
    );
}

export default SignupPage;