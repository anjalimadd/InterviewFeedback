import { useAppSelector } from '../app/hooks';
import { formatDate } from '../utils/helpers';

const Dashboard = () => {
  const { user } = useAppSelector((state) => state.auth);

  const roleBadgeColor = {
    user: 'bg-blue-100 text-blue-800',
    interviewer: 'bg-purple-100 text-purple-800',
    admin: 'bg-red-100 text-red-800',
  };

  const featureCards = [
    {
      title: 'Interview Board',
      description: 'Create and manage interview sessions with real-time feedback',
      badge: 'Coming in Phase 2',
      borderColor: 'border-blue-500',
    },
    {
      title: 'Notifications',
      description: 'Get notified about comments, likes, and interactions on your questions',
      badge: 'Coming in Phase 3',
      borderColor: 'border-green-500',
    },
    {
      title: 'Analytics',
      description: 'View detailed analytics and insights about your interview questions',
      badge: 'Coming in Phase 4',
      borderColor: 'border-purple-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                Welcome back, {user?.firstName}!
              </h1>
              <p className="text-gray-600 mt-2">{user?.email}</p>
              <span
                className={`inline-flex mt-3 px-3 py-1 rounded-full text-sm font-semibold ${
                  roleBadgeColor[user?.role as keyof typeof roleBadgeColor] || roleBadgeColor.user
                }`}
              >
                {user?.role || 'user'}
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Member since</p>
              <p className="text-lg font-semibold text-gray-900">
                {user?.createdAt ? formatDate(new Date(user.createdAt)) : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featureCards.map((card, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow p-6 border-l-4 ${card.borderColor}`}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">{card.description}</p>
              <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-yellow-100 text-yellow-700">
                {card.badge}
              </span>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600">Questions Created</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600">Total Likes Received</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600">Comments Received</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
