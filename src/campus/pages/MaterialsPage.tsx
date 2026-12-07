import React, { useEffect, useState } from 'react';
import { sampleCourses } from '../data/mockData';
import { CourseMaterial } from '../types/material';
import { MaterialsExplorer } from '../components/materials/MaterialsExplorer';
import {
  getAllCourseMaterials,
  MATERIALS_UPDATED_EVENT,
  publishMaterialFromChat,
} from '../../shared/courseMaterialsStore';

interface MaterialsPageProps {
  embeddedCourseCode?: string;
}

export const MaterialsPage: React.FC<MaterialsPageProps> = ({ embeddedCourseCode }) => {
  const [materials, setMaterials] = useState<CourseMaterial[]>(() =>
    getAllCourseMaterials()
  );

  useEffect(() => {
    const syncMaterials = () => {
      setMaterials(getAllCourseMaterials());
    };
    window.addEventListener(MATERIALS_UPDATED_EVENT, syncMaterials);
    window.addEventListener('storage', syncMaterials);
    return () => {
      window.removeEventListener(MATERIALS_UPDATED_EVENT, syncMaterials);
      window.removeEventListener('storage', syncMaterials);
    };
  }, []);

  const handleUploadMaterial = (newMat: Partial<CourseMaterial>) => {
    publishMaterialFromChat({
      courseCode: newMat.courseCode || 'CS301',
      courseName: newMat.courseName || 'Course',
      title: newMat.title || 'Untitled Material',
      type: newMat.type || 'lecture',
      uploadedBy: newMat.uploadedBy || 'Student',
      uploaderRole: newMat.uploaderRole || 'student',
      fileName: `${newMat.title || 'material'}.${newMat.fileType || 'pdf'}`,
      fileSize: newMat.fileSize || '2.0 MB',
    });
    setMaterials(getAllCourseMaterials());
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

