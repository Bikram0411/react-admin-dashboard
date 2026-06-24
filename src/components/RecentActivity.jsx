function RecentActivity() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">

      <h2 className="text-xl font-bold mb-4">
        Recent Activity
      </h2>

      <ul className="space-y-3">

        <li>
          New User Registered
        </li>

        <li>
          Product Added
        </li>

        <li>
          Order Delivered
        </li>

      </ul>

    </div>
  );
}

export default RecentActivity;