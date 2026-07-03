import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as employeeService from '../services/employeeService';
import { Save, Loader, ArrowLeft } from 'lucide-react';

const EmployeeForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (id) {
      loadEmployee();
    }
  }, [id]);

  const loadEmployee = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getEmployeeById(id);
      setValue('fullName', data.fullName);
      setValue('email', data.email);
      setValue('phoneNumber', data.phoneNumber);
      setValue('department', data.department);
      setValue('designation', data.designation);
      setValue('salary', data.salary);
      setValue('dateOfJoining', data.dateOfJoining?.split('T')[0]);
      setValue('gender', data.gender);
      setValue('address', data.address);
      setValue('status', data.status);
    } catch (error) {
      toast.error('Failed to load employee');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        if (key === 'profilePhoto' && data[key][0]) {
          formData.append('profilePhoto', data[key][0]);
        } else {
          formData.append(key, data[key]);
        }
      });

      if (id) {
        await employeeService.updateEmployee(id, formData);
        toast.success('Employee updated successfully');
      } else {
        await employeeService.createEmployee(formData);
        toast.success('Employee created successfully');
      }
      navigate('/employees');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          {id ? 'Edit Employee' : 'Add Employee'}
        </h1>
        <button
          onClick={() => navigate('/employees')}
          className="flex items-center rounded-lg border px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-900 dark:text-white"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Full Name *
            </label>
            <input
              type="text"
              {...register('fullName', { required: 'Full Name is required' })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            />
            {errors.fullName && (
              <p className="mt-1 text-sm text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Email *</label>
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Invalid email address',
                },
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Phone Number *
            </label>
            <input
              type="tel"
              {...register('phoneNumber', {
                required: 'Phone Number is required',
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            />
            {errors.phoneNumber && (
              <p className="mt-1 text-sm text-red-600">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Department *
            </label>
            <select
              {...register('department', { required: 'Department is required' })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Operations">Operations</option>
            </select>
            {errors.department && (
              <p className="mt-1 text-sm text-red-600">
                {errors.department.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Designation *
            </label>
            <input
              type="text"
              {...register('designation', {
                required: 'Designation is required',
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            />
            {errors.designation && (
              <p className="mt-1 text-sm text-red-600">
                {errors.designation.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Salary *</label>
            <input
              type="number"
              {...register('salary', {
                required: 'Salary is required',
                min: { value: 0, message: 'Salary must be positive' },
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            />
            {errors.salary && (
              <p className="mt-1 text-sm text-red-600">
                {errors.salary.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Date of Joining *
            </label>
            <input
              type="date"
              {...register('dateOfJoining', {
                required: 'Date of Joining is required',
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            />
            {errors.dateOfJoining && (
              <p className="mt-1 text-sm text-red-600">
                {errors.dateOfJoining.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Gender *</label>
            <select
              {...register('gender', { required: 'Gender is required' })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && (
              <p className="mt-1 text-sm text-red-600">
                {errors.gender.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">Address *</label>
            <textarea
              {...register('address', { required: 'Address is required' })}
              rows="3"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            />
            {errors.address && (
              <p className="mt-1 text-sm text-red-600">
                {errors.address.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Status</label>
            <select
              {...register('status')}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Profile Photo
            </label>
            <input
              type="file"
              accept="image/*"
              {...register('profilePhoto')}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 dark:border-gray-600 dark:bg-gray-800"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/employees')}
            className="rounded-lg border px-6 py-2.5 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center rounded-lg bg-blue-600 px-6 py-2.5 text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? (
              <Loader className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Save className="mr-2 h-5 w-5" />
            )}
            {id ? 'Update' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
