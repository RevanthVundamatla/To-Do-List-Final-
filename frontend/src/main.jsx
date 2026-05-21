import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';
import { API } from './api/api';
import './style.css';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  async function signup(e) {
    e.preventDefault();
    setMsg('');

    try {
      const res = await API.post('/api/auth/signup', form);
      setMsg(res.data.message || 'OTP sent');
      setStep(2);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Signup failed');
    }
  }

  async function verify(e) {
    e.preventDefault();
    setMsg('');

    try {
      const res = await API.post('/api/auth/verify-otp', {
        email: form.email,
        otp,
      });

      localStorage.setItem('token', res.data.token);
      nav('/todos');
    } catch (err) {
      setMsg(err.response?.data?.message || 'OTP verification failed');
    }
  }

  return (
    <div className="card">
      <h2>Signup</h2>

      {msg && <p>{msg}</p>}

      {step === 1 ? (
        <form onSubmit={signup}>
          <input
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button type="submit">Send OTP</button>
        </form>
      ) : (
        <form onSubmit={verify}>
          <input
            placeholder="Enter OTP"
            onChange={(e) => setOtp(e.target.value)}
          />

          <button type="submit">Verify OTP</button>
        </form>
      )}

      <a href="/login">Login</a>
    </div>
  );
}

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  async function login(e) {
    e.preventDefault();
    setMsg('');

    try {
      const res = await API.post('/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      nav('/todos');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Login failed');
    }
  }

  function googleLogin() {
    window.location.href = `${
      import.meta.env.VITE_API_URL || 'http://localhost:5000'
    }/api/auth/google`;
  }

  return (
    <div className="card">
      <h2>Login</h2>

      {msg && <p>{msg}</p>}

      <form onSubmit={login}>
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button type="submit">Login</button>
      </form>

      <button type="button" onClick={googleLogin}>
        Login with Google
      </button>

      <a href="/signup">Signup</a>
    </div>
  );
}

function OAuthSuccess() {
  const nav = useNavigate();

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('token');

    if (token) {
      localStorage.setItem('token', token);
      nav('/todos');
    } else {
      nav('/login');
    }
  }, []);

  return <p>Signing in...</p>;
}

function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [msg, setMsg] = useState('');

  async function load() {
    try {
      const res = await API.get('/api/todos');
      setTodos(res.data.todos);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Please login again');
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function add(e) {
    e.preventDefault();
    setMsg('');

    try {
      await API.post('/api/todos', { title });
      setTitle('');
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Todo add failed');
    }
  }

  async function upgrade() {
    setMsg('');

    try {
      if (!window.Razorpay) {
        setMsg('Razorpay script not loaded. Check index.html.');
        return;
      }

      const res = await API.post('/api/payments/create-order');

      const options = {
        key: res.data.key,
        amount: res.data.order.amount,
        currency: 'INR',
        name: 'Todo Premium',
        description: 'Premium upgrade',
        order_id: res.data.order.id,
        handler: async function (response) {
          try {
            await API.post('/api/payments/verify', response);
            setMsg('Premium activated successfully');
            load();
          } catch (err) {
            setMsg(err.response?.data?.message || 'Payment verification failed');
          }
        },
        prefill: {
          name: 'Test User',
          email: 'test@example.com',
        },
        theme: {
          color: '#111111',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Payment failed');
    }
  }

  function logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  return (
    <div className="card wide">
      <h2>My Todos</h2>

      <button type="button" onClick={logout}>
        Logout
      </button>

      <form onSubmit={add}>
        <input
          value={title}
          placeholder="Todo title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      {msg && <p>{msg}</p>}

      <button type="button" onClick={upgrade}>
        Upgrade Premium ₹99 Test
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {todo.title}
            <button
              type="button"
              onClick={async () => {
                await API.delete('/api/todos/' + todo._id);
                load();
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />
        <Route path="/todos" element={<Todos />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);