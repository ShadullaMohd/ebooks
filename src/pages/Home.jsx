import { useSelector, useDispatch } from 'react-redux';
// import { signOut } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Welcome, {user?.email || 'Guest'}!</h1>
      <button
        onClick={() => {
          // dispatch(());
          navigate('/signin');
        }}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Sign Out
      </button>
    </div>
  );
};

export default Home;
