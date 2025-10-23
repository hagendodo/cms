import React from 'react';
import { useAuthStore } from '@/pages/auth/use-auth-store';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate

const LoginPage: React.FC = () => {
    // 2. Initialize the navigate function
    const navigate = useNavigate();

    // Get state and actions from the Zustand store
    const {
        email,
        password,
        isLoading,
        error,
        setEmail,
        setPassword,
        setIsLoading,
        setError,
    } = useAuthStore();

    // --- Mocked Login Logic ---
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // Prevent default form submission

        // Clear previous errors and set loading state (using store actions)
        setError(null);
        setIsLoading(true);

        // Simulate an API call
        setTimeout(() => {
            // Mocked credentials
            const MOCK_EMAIL = 'admin@gmail.com';
            const MOCK_PASSWORD = 'password';

            if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
                // Successful login
                console.log('Login successful!', { email });
                localStorage.setItem('authToken', 'mocked-jwt-token');
                alert('Login Successful!');
                setIsLoading(false);
                setPassword(''); // Clear password on success

                // 3. Use the navigate function for redirection
                navigate('/dashboard', { replace: true });
            } else {
                // Failed login
                setError('Invalid email or password. Please try again.');
                setIsLoading(false);
            }
        }, 1000); // Simulate 1 second network delay
    };
    // --- End of Logic ---

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
                    Login to Your Account
                </h2>

                {/* Pass the handleSubmit function to the form's onSubmit event */}
                <form onSubmit={handleSubmit}>
                    {/* Email Input */}
                    <div className="mb-4">
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                            placeholder="you@example.com"
                            required
                            // Bind value and onChange handler to the store
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isLoading} // Disable input when loading
                        />
                    </div>

                    {/* Password Input */}
                    <div className="mb-6">
                        <div className="flex justify-between">
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>
                            <a href="#" className="text-sm text-blue-600 hover:underline">
                                Forgot password?
                            </a>
                        </div>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                            placeholder="••••••••"
                            required
                            // Bind value and onChange handler to the store
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isLoading} // Disable input when loading
                        />
                    </div>

                    {/* Error Message Display (from store) */}
                    {error && (
                        <div className="mb-4 rounded-md border border-red-300 bg-red-50 p-3 text-center text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={isLoading} // Disable button when loading
                        >
                            {isLoading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </div>
                </form>

                {/* Link to Register */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <a
                        href="/register"
                        className="font-medium text-blue-600 hover:underline"
                    >
                        Sign up
                    </a>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;