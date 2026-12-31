import { useState } from 'react'
import { intialUsers } from '../data/users'

function Login({ onLogin }) {
    const [users, setUsers] = useState(initialUsers);
    const [username, setUsername] = useState(" ");
    const [password, setPassword] = useState(" ");
    const [error, setError] = useState(" ");
    const handleSubmit = (event) => {
        Event.preventDefault();
        const validUser = users.find(
        (item)  => 
            item.username === username && 
        item.password === password 
    );
        if (validUser) {
            onLogin({
                username: validUser.username,
                role: validUser.role
            });
        } else {
            setError("Invalid username or password");
            }
        };
        return (
            <div className="login-container">
                <form className="login-form" onSubmit={handleLogin}>
                    <h2>NETRA Login</h2>
                    <p>Rover Fleet Monitoring System</p>
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(event) => 
                                setUsername(event.target.value)
                            }
                            placeholder="Enter username"
                            required
                            />
                            </div>
                            <div className="form-group">
                                <label>Password</label>
                                <input
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="Enter password"
                                required
                                />
                            </div>
                            {error && <p className="login-error">{error}</p>}
                            <button type="submit" className="login-button">
                                Login
                                </button>
                        </form>
                    </div>
                );
            }