import * as React from "react";

type LoginProps = {
  onLogin: (email: string, password: string) => void;
};

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome</h2>
        <p style={styles.subtitle}>Login to your account</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.button}>Login</button>
        </form>

        <p style={styles.demo}>
          Demo: <br />
          admin@test.com / 1234
        </p>
      </div>
    </div>
  );
}

const styles: any = {
  container: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f3f4f6",
  },
  card: {
    width: 300,
    padding: 30,
    background: "white",
    borderRadius: 10,
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: { marginBottom: 5 },
  subtitle: { color: "#777", marginBottom: 20 },
  form: { display: "flex", flexDirection: "column", gap: 10 },
  input: {
    padding: 10,
    borderRadius: 6,
    border: "1px solid #ddd",
  },
  button: {
    padding: 10,
    border: "none",
    background: "#4f46e5",
    color: "white",
    borderRadius: 6,
    cursor: "pointer",
  },
  demo: {
    fontSize: 12,
    marginTop: 15,
    color: "#888",
  },
};
