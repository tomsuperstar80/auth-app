import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 text-center">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-indigo-600">
            {user.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <h2 className="text-xl font-bold text-gray-800">Hello, {user.name}!</h2>
        <p className="text-gray-500 text-sm mt-1 mb-6">{user.email}</p>

        <div className="bg-gray-50 rounded-xl p-4 text-left mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Account info</p>
          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Name</span>
              <span className="font-medium text-gray-800">{user.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Email</span>
              <span className="font-medium text-gray-800">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span>User ID</span>
              <span className="font-medium text-gray-800">#{user.id}</span>
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full border border-gray-300 hover:border-red-300 hover:text-red-500 text-gray-600 font-semibold rounded-lg py-2.5 text-sm transition"
        >
          Sign out
        </button>
      </div>
    </div>
  )
}
