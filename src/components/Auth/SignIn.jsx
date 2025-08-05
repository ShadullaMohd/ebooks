import { useDispatch } from 'react-redux';
import { signIn } from '../../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import * as animationData from '../../animations/readingMan.json';
import Lottie from 'lottie-react';
import { loginAPI, registerAPI } from '../../features/auth/authAPI';
import api from '../../app/axios';

const SignIn = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  // const [email, setEmail] = useState('');
  const [username,setUserName] = useState(''); 
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

 const handleLogin = async () => {
   try {
     debugger
     const data = await loginAPI({ username, password });
     dispatch(signIn({ user: data.user, token: data.token }));
     localStorage.setItem("token", data.token);
     navigate('/dashboard');
   } catch (err) {
     console.error(err);
     alert('Invalid login');
   }
 };
 
const handleRegister = async () => {
  try {
    debugger
    const response = await api.post("/auth/signup", {
      username,
      password,
    });
    console.log("✅ Signup success:", response.data);
    alert("User registered successfully!");
  } catch (error) {
    console.error("❌ Signup error:", error);

    if (error.response && error.response.status === 400) {
      alert(error.response.data.error); // show "User already exists"
    } else {
      alert("Something went wrong!");
    }
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:shadow-3xl">
        {/* Toggle Tabs */}
        <div className="p-2 bg-gradient-to-r from-gray-50 to-gray-100">
          <div className="flex justify-center relative">
            <div className="flex space-x-px bg-white rounded-t-lg overflow-hidden">
              <button
                onClick={() => setIsSignIn(true)}
                className={`px-6 py-2 text-sm font-semibold transition-all duration-300 ${
                  isSignIn
                    ? 'text-indigo-700 bg-indigo-100'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsSignIn(false)}
                className={`px-6 py-2 text-sm font-semibold transition-all duration-300 ${
                  !isSignIn
                    ? 'text-indigo-700 bg-indigo-100'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                Sign Up
              </button>
            </div>
           
          </div>
        </div>

        {/* Form and Animation Side by Side */}
        <div className="flex flex-row p-16">
          <div className="w-1/2 flex">
            <div className="w-76 h-76">
              <Lottie
                animationData={animationData.default}
                loop={true}
                autoplay={true}
                style={{ width: '100%', height: '100%' }}
                rendererSettings={{
                  preserveAspectRatio: 'xMidYMid slice',
                }}
              />
                <p className="text-center  text-gray-600 font-medium">
              "Knowledge is power. Sign in to unlock your potential!"
            </p>
            </div>
          
          </div>
          <div className="w-1/2 p-4">
            {isSignIn ? (
              <>
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full p-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 transition-all duration-300"
                      value={username}
                      onChange={(e) => setUserName(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full p-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 transition-all duration-300"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={handleLogin}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all duration-300"
                  >
                    Sign In
                  </button>
                </div>
                <p className="mt-4 text-center text-gray-600">
                  Don't have an account?{' '}
                  <a
                    href="#"
                    onClick={() => setIsSignIn(false)}
                    className="text-indigo-600 hover:underline"
                  >
                    Sign Up
                  </a>
                </p>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                    onChange={(e) => setUserName(e.target.value)}
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={handleRegister}
                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all duration-300"
                  >
                    Register
                  </button>
                </div>
                <p className="mt-4 text-center text-gray-600">
                  Already have an account?{' '}
                  <a
                    href="#"
                    onClick={() => setIsSignIn(true)}
                    className="text-indigo-600 hover:underline"
                  >
                    Sign In
                  </a>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;