import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        login();                 // set auth + localStorage
        navigate("/dashboard");  // برو داشبورد
    };

    return (
        <div style={{ padding: 24 }}>
            <h2>Login</h2>
            <p>This is a mock login page.</p>

            <button
                onClick={handleLogin}
                style={{
                    marginTop: 12,
                    padding: "8px 12px",
                    cursor: "pointer"
                }}
            >
                Login
            </button>
        </div>
    );
}

export default LoginPage;