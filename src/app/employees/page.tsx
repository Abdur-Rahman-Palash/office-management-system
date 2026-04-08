'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, Badge } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { EmployeeForm } from '@/components/EmployeeForm';
import { useCRUDStore } from '@/store/crud';
import { STATUS_COLORS, ANIMATION_DURATION, ANIMATION_VARIANTS } from '@/constants';
import { Employee } from '@/types';

const EmployeeModal = ({
  employee,
  isOpen,
  onClose,
}: {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { createEmployee, updateEmployee } = useCRUDStore();
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (data: Omit<Employee, 'id'>) => {
    setLoading(true);
    try {
      if (employee) {
        await updateEmployee(employee.id, data);
      } else {
        await createEmployee(data);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save employee:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed right-0 top-0 h-screen w-full max-w-md bg-white shadow-xl z-50 overflow-y-auto"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <div className="p-6">
              {isEditing || !employee ? (
                <EmployeeForm
                  employee={employee}
                  onSubmit={handleSubmit}
                  onCancel={() => {
                    if (!employee) {
                      onClose();
                    } else {
                      setIsEditing(false);
                    }
                  }}
                  loading={loading}
                />
              ) : (
                <>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      Employee Profile
                    </h2>
                    <div className="flex gap-2">
                      <motion.button
                        onClick={() => setIsEditing(true)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icons.Edit className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icons.X className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Content */}
                  <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: ANIMATION_DURATION.NORMAL }}
                  >
                    {/* Avatar & Basic Info */}
                    <div className="text-center">
                      <motion.div
                        className="w-20 h-20 mx-auto mb-4"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Avatar
                          src={employee.avatar}
                          alt={employee.name}
                          size="xl"
                          status={employee.status === 'active' ? 'online' : 'offline'}
                        />
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {employee.name}
                      </h3>
                      <p className="text-gray-600">{employee.position}</p>
                      <div className="mt-2">
                        <Badge variant="success">{employee.department}</Badge>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-900 mb-3">
                        Contact Information
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Icons.Mail className="w-4 h-4 text-gray-400" />
                          <p className="text-sm text-gray-600">{employee.email}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Icons.Phone className="w-4 h-4 text-gray-400" />
                          <p className="text-sm text-gray-600">{employee.phone}</p>
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-900 mb-3">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {employee.skills.map((skill) => (
                          <motion.span
                            key={skill}
                            className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="border-t pt-4 flex gap-2">
                      <Button variant="primary" className="flex-1">
                        Send Message
                      </Button>
                      <Button variant="secondary" className="flex-1">
                        Schedule Meeting
                      </Button>
                    </div>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function EmployeesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { employees, loadingEmployees, fetchEmployees, createEmployee, updateEmployee, deleteEmployee } = useCRUDStore();
  
  React.useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout title="Employees" showSearch={false}>
      <div className="space-y-6">
        {/* Header with Actions */}
        <motion.div
          className="flex items-center justify-between gap-4"
          initial="hidden"
          animate="visible"
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ duration: ANIMATION_DURATION.NORMAL }}
        >
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Icons.Search className="w-4 h-4" />}
            />
          </div>
          <Button 
            variant="primary" 
            className="flex items-center gap-2"
            onClick={() => {
              setSelectedEmployee(null);
              setIsModalOpen(true);
            }}
          >
            <Icons.Plus className="w-4 h-4" />
            Add Employee
          </Button>
        </motion.div>

        {/* Employees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee, index) => (
            <motion.div
              key={employee.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{
                delay: index * 0.1,
                duration: ANIMATION_DURATION.NORMAL,
              }}
            >
              <motion.div
                className="cursor-pointer"
                onClick={() => {
                  setSelectedEmployee(employee);
                  setIsModalOpen(true);
                }}
                whileHover={{ y: -4 }}
              >
                <Card
                  className="flex flex-col items-center text-center"
                  hover="glow"
                >
                  <motion.div className="mb-4" whileHover={{ scale: 1.1 }}>
                    <Avatar
                      src={employee.avatar}
                      alt={employee.name}
                      size="lg"
                      status={
                        employee.status === 'active'
                          ? 'online'
                          : employee.status === 'on-leave'
                            ? 'away'
                            : 'offline'
                      }
                    />
                  </motion.div>

                  <h3 className="text-lg font-semibold text-gray-900">
                    {employee.name}
                  </h3>
                  <p className="text-sm text-gray-600">{employee.position}</p>

                  <div className="mt-3 mb-4">
                    <Badge variant="info">{employee.department}</Badge>
                  </div>

                  <motion.div
                    className="w-full pt-4 border-t border-gray-100"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="flex gap-2 text-xs text-gray-600">
                      <span className="flex-1 flex items-center justify-center gap-1">
                        <Icons.Mail className="w-3 h-3" />
                        {employee.email.split('@')[0]}
                      </span>
                      <span className="flex-1 flex items-center justify-center gap-1">
                        <Icons.Calendar className="w-3 h-3" />
                        {new Date(employee.joinDate).getFullYear()}
                      </span>
                    </div>
                  </motion.div>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {filteredEmployees.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Icons.Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No employees found</p>
          </motion.div>
        )}
      </div>

      {/* Employee Modal */}
      <EmployeeModal
        employee={selectedEmployee}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </MainLayout>
  );
}
