import React, { useState } from 'react';
import { sampleCourses, sampleMaterials } from '../data/mockData';
import { CourseMaterial } from '../types/material';
import { MaterialsExplorer } from '../components/materials/MaterialsExplorer';

export const MaterialsPage: React.FC = () => {
  const [materials, setMaterials] = useState<CourseMaterial[]>(sampleMaterials);

  const handleUploadMaterial = (newMat: Partial<CourseMaterial>) => {
    const fullMaterial: CourseMaterial = {
      id: 'mat-' + Date.now(),
      courseCode: newMat.courseCode || 'CS301',
      courseName: newMat.courseName || 'Course',
      title: newMat.title || 'Untitled Material',
      type: newMat.type || 'lecture',
      uploadedBy: newMat.uploadedBy || 'Student',
      uploaderRole: newMat.uploaderRole || 'student',
      uploadDate: newMat.uploadDate || '2026-11-18',
      fileSize: newMat.fileSize || '2.0 MB',
      fileType: newMat.fileType || 'pdf',
      downloadCount: 0,
      likes: 0,
      semester: 'Fall 2026',
    };

    setMaterials([fullMaterial, ...materials]);
  };

  return (
    <MaterialsExplorer
      courses={sampleCourses}
      materials={materials}
      onUploadMaterial={handleUploadMaterial}
    />
  );
};

