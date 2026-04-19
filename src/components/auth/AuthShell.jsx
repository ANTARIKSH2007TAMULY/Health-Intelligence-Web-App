const AuthShell = ({ title, children }) => (
  <div className="mx-auto max-w-md">
    <div className="glass-card p-6">
      <h1 className="mb-4 text-2xl font-semibold">{title}</h1>
      {children}
    </div>
  </div>
)

export default AuthShell
