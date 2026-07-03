import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as employeeService from '../services/employeeService';
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  TrendingUp,
  Loader,
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await employeeService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Employees',
      value: stats?.totalEmployees || 0,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Active Employees',
      value: stats?.activeEmployees || 0,
      icon: UserCheck,
      color: 'bg-green-500',
    },
    {
      title: 'Inactive Employees',
      value: stats?.inactiveEmployees || 0,
      icon: UserX,
      color: 'bg-red-500',
    },
    {
      title: 'Departments',
      value: stats?.totalDepartments || 0,
      icon: Building2,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Link
          to="/employees/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
        >
          Add Employee
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="rounded-xl bg-white p-6 shadow-md transition-transform hover:scale-105 dark:bg-gray-900"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {card.title}
                </p>
                <p className="mt-2 text-3xl font-bold">{card.value}</p>
              </div>
              <div className={`rounded-lg p-3 ${card.color} text-white`}>
                <card.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Employees */}
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-900">
          <h2 className="mb-4 text-xl font-semibold">Recent Employees</h2>
          {stats?.recentEmployees?.length > 0 ? (
            <div className="space-y-4">
              {stats.recentEmployees.map((employee) => (
                <div
                  key={employee._id}
                  className="flex items-center justify-between rounded-lg border p-3 dark:border-gray-700"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{employee.fullName}</p>
                      <p className="text-sm text-gray-500">
                        {employee.department}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      employee.status === 'Active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {employee.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No employees yet.</p>
          )}
        </div>

        {/* Departments */}
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-900">
          <h2 className="mb-4 text-xl font-semibold">Employees by Department</h2>
          {stats?.departments?.length > 0 ? (
            <div className="space-y-4">
              {stats.departments.map((dept) => (
                <div key={dept._id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{dept._id}</span>
                    <span className="text-sm text-gray-500">
                      {dept.count} employees
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-500"
                      style={{
                        width: `${
                          stats.totalEmployees > 0
                            ? (dept.count / stats.totalEmployees) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No departments data.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
