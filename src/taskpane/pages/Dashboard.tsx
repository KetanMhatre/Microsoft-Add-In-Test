import * as React from "react";

type DashboardProps = {
  onLogout: () => void;
};

export default function Dashboard({ onLogout }: DashboardProps) {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Dashboard</h2>
        <button style={styles.logout} onClick={onLogout}>
          Logout
        </button>
      </div>

      <div style={styles.grid}>
        <Card title="Documents Processed" value="124" />
        <Card title="Active Tasks" value="8" />
        <Card title="Team Members" value="5" />
        <Card title="Reports Generated" value="32" />
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div style={styles.card}>
      <h3>{value}</h3>
      <p>{title}</p>
    </div>
  );
}

const styles: any = {
  container: {
    padding: 20,
    background: "#f3f4f6",
    height: "100vh",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  logout: {
    border: "none",
    background: "#ef4444",
    color: "white",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 15,
  },
  card: {
    background: "white",
    padding: 20,
    borderRadius: 10,
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
};
