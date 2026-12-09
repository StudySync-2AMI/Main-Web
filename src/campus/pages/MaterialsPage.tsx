import React from 'react';
import { sampleCourses } from '../data/mockData';
import { CourseMaterial } from '../types/material';
import { MaterialsExplorer } from '../components/materials/MaterialsExplorer';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { publishMaterial } from '../../store/slices/coursesFeedSlice';

interface MaterialsPageProps {
  embeddedCourseCode?: string;
}

export const MaterialsPage: React.FC<MaterialsPageProps> = ({ embeddedCourseCode }) => {
  const dispatch = useAppDispatch();
  const materials = useAppSelector((s) => s.coursesFeed.materials);

  const handleUploadMaterial = (newMat: Partial<CourseMaterial>) => {
    dispatch(
      publishMaterial({
        courseCode: newMat.courseCode || 'CS301',
        courseName: newMat.courseName || 'Course',
        title: newMat.title || 'Untitled Material',
        type: newMat.type || 'lecture',
        uploadedBy: newMat.uploadedBy || 'Student',
        uploaderRole: newMat.uploaderRole || 'student',
        fileName: `${newMat.title || 'material'}.${newMat.fileType || 'pdf'}`,
        fileSize: newMat.fileSize || '2.0 MB',
      })
    );
  };

  return (
    <MaterialsExplorer
      courses={sampleCourses}
      materials={materials}
      onUploadMaterial={handleUploadMaterial}
      embeddedCourseCode={embeddedCourseCode}
    />
  );
};

