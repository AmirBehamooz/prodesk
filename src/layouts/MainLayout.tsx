import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MainLayout() {
    const { logout } = useAuth();

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            <aside
                style={{
                    width: 220,
                    background: "#111",
                    color: "#fff",
                    padding: 16
                }}
            >
                <h2>ProDesk</h2>

                <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <Link to="/dashboard" style={{ color: "#fff" }}>
                        Dashboard
                    </Link>

                    <button
                        onClick={logout}
                        style={{
                            marginTop: 16,
                            background: "transparent",
                            border: "1px solid #fff",
                            color: "#fff",
                            padding: "6px 8px",
                            cursor: "pointer"
                        }}
                    >
                        Logout
                    </button>
                </nav>
            </aside>

            <main style={{ flex: 1, padding: 24 }}>
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;