'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { mockDocuments } from '@/lib/mock-data';
import { ANIMATION_DURATION, ANIMATION_VARIANTS } from '@/constants';
import { formatDate, formatFileSize } from '@/utils';

type ViewType = 'grid' | 'list';

export default function DocumentsPage() {
  const [viewType, setViewType] = useState<ViewType>('grid');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Simulate upload
    setUploadProgress(0);
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress > 100) {
        clearInterval(interval);
        setUploadProgress(0);
      } else {
        setUploadProgress(progress);
      }
    }, 300);
  };

  return (
    <MainLayout title="Documents" showSearch={true}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between gap-4"
          initial="hidden"
          animate="visible"
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ duration: ANIMATION_DURATION.NORMAL }}
        >
          <div className="flex gap-2">
            <motion.button
              onClick={() => setViewType('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewType === 'grid'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-gray-100 text-gray-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icons.Grid3x3 className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={() => setViewType('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewType === 'list'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-gray-100 text-gray-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icons.List className="w-5 h-5" />
            </motion.button>
          </div>

          <Button variant="primary" className="flex items-center gap-2">
            <Icons.Upload className="w-4 h-4" />
            Upload
          </Button>
        </motion.div>

        {/* Upload Drop Zone */}
        <motion.div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-xl border-2 border-dashed p-12 text-center transition-all ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 bg-gray-50'
          }`}
          animate={{
            borderColor: isDragging ? '#3B82F6' : '#D1D5DB',
            backgroundColor: isDragging ? '#EFF6FF' : '#F9FAFB',
          }}
        >
          <motion.div
            className="flex flex-col items-center gap-3"
            animate={{ scale: isDragging ? 1.05 : 1 }}
          >
            <motion.div
              animate={{ rotate: isDragging ? 360 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Icons.UploadCloud className="w-12 h-12 text-gray-400 mx-auto" />
            </motion.div>
            <div>
              <p className="font-semibold text-gray-900">
                Drag files here or click to browse
              </p>
              <p className="text-sm text-gray-600">
                Supported formats: PDF, DOC, XLS, PPT, Images
              </p>
            </div>
          </motion.div>

          {uploadProgress > 0 && (
            <motion.div
              className="mt-6 mx-auto max-w-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  transition={{ type: 'spring', damping: 20 }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-2">
                {Math.round(uploadProgress)}% uploaded
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Documents */}
        <div
          className={
            viewType === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-3'
          }
        >
          {mockDocuments.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: (i: number) => ({
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: i * 0.05,
                    duration: ANIMATION_DURATION.NORMAL,
                  },
                }),
              }}
            >
              {viewType === 'grid' ? (
                <motion.div
                  className="cursor-pointer group"
                  whileHover={{ y: -4 }}
                >
                  <Card
                    className="flex flex-col items-center justify-center text-center relative overflow-hidden"
                    hover="glow"
                  >
                    <motion.div
                      className="text-6xl mb-4"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      whileHover={{ scale: 1.2 }}
                    >
                      {doc.type === 'folder' ? '📁' : '📄'}
                    </motion.div>

                    <h3 className="font-semibold text-gray-900 line-clamp-2">
                      {doc.name}
                    </h3>

                    {doc.type === 'file' && doc.size && (
                      <p className="text-xs text-gray-600 mt-2">
                        {formatFileSize(doc.size)}
                      </p>
                    )}

                    <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 w-full px-4">
                      <Avatar
                        src={doc.createdBy.avatar}
                        alt={doc.createdBy.name}
                        size="xs"
                      />
                      <div className="text-left text-xs flex-1">
                        <p className="font-medium text-gray-900">
                          {doc.createdBy.name}
                        </p>
                        <p className="text-gray-600">
                          {formatDate(doc.createdAt)}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors cursor-pointer"
                  whileHover={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="text-4xl">
                    {doc.type === 'folder' ? '📁' : '📄'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">
                      {doc.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {doc.type === 'file'
                        ? `${doc.size ? formatFileSize(doc.size) : ''} • `
                        : ''}
                      {formatDate(doc.createdAt)}
                    </p>
                  </div>
                  <motion.button
                    className="p-2 hover:bg-gray-100 rounded-lg"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Icons.MoreVertical className="w-5 h-5 text-gray-400" />
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
