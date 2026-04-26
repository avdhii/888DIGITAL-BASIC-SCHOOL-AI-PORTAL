import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { db } from '../firebase';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
} from 'firebase/firestore';
import { School, Student, Staff, Notice, GalleryImage, ResultRecord, Homework } from '../types';

interface AppContextType {
  schools: School[];
  currentSchool: School | null;
  setCurrentSchool: (school: School | null) => void;
  students: Student[];
  staff: Staff[];
  notices: Notice[];
  gallery: GalleryImage[];
  results: ResultRecord[];
  homework: Homework[];
  isAuthReady: boolean;
  addStudent: (student: Omit<Student, 'id'>) => Promise<void>;
  updateStudent: (id: string, data: Partial<Student>) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
  addStaff: (member: Omit<Staff, 'id'>) => Promise<void>;
  updateStaff: (id: string, data: Partial<Staff>) => Promise<void>;
  deleteStaff: (id: string) => Promise<void>;
  addNotice: (notice: Omit<Notice, 'id'>) => Promise<void>;
  updateNotice: (id: string, data: Partial<Notice>) => Promise<void>;
  deleteNotice: (id: string) => Promise<void>;
  addGalleryImage: (image: Omit<GalleryImage, 'id'>) => Promise<void>;
  deleteGalleryImage: (id: string) => Promise<void>;
  addResult: (result: Omit<ResultRecord, 'id'>) => Promise<void>;
  updateResult: (id: string, data: Partial<ResultRecord>) => Promise<void>;
  deleteResult: (id: string) => Promise<void>;
  addHomework: (hw: Omit<Homework, 'id'>) => Promise<void>;
  updateHomework: (id: string, data: Partial<Homework>) => Promise<void>;
  deleteHomework: (id: string) => Promise<void>;
  addSchool: (school: Omit<School, 'id'>) => Promise<void>;
  updateSchool: (id: string, data: Partial<School>) => Promise<void>;
  deleteSchool: (id: string) => Promise<void>;
  showNotification: (message: string, type?: 'success' | 'error' | 'info') => void;
  notification: { message: string; type: 'success' | 'error' | 'info' } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [schools, setSchools] = useState<School[]>([]);
  const [currentSchool, setCurrentSchool] = useState<School | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [results, setResults] = useState<ResultRecord[]>([]);
  const [homework, setHomework] = useState<Homework[]>([]);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  // Load schools
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'schools'), (snapshot) => {
      const schoolList: School[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      } as School));
      setSchools(schoolList);
      setIsAuthReady(true);
    }, (error) => {
      console.error('Error loading schools:', error);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Load school-specific data when currentSchool changes
  useEffect(() => {
    if (!currentSchool) {
      setStudents([]);
      setStaff([]);
      setNotices([]);
      setGallery([]);
      setResults([]);
      setHomework([]);
      return;
    }

    const schoolId = currentSchool.id;
    const unsubscribers: (() => void)[] = [];

    // Students
    const studentsQuery = query(collection(db, 'students'), where('schoolId', '==', schoolId));
    unsubscribers.push(onSnapshot(studentsQuery, (snap) => {
      setStudents(snap.docs.map(d => ({ id: d.id, ...d.data() } as Student)));
    }));

    // Staff
    const staffQuery = query(collection(db, 'staff'), where('schoolId', '==', schoolId));
    unsubscribers.push(onSnapshot(staffQuery, (snap) => {
      setStaff(snap.docs.map(d => ({ id: d.id, ...d.data() } as Staff)));
    }));

    // Notices
    const noticesQuery = query(collection(db, 'notices'), where('schoolId', '==', schoolId));
    unsubscribers.push(onSnapshot(noticesQuery, (snap) => {
      setNotices(snap.docs.map(d => ({ id: d.id, ...d.data() } as Notice)));
    }));

    // Gallery
    const galleryQuery = query(collection(db, 'gallery'), where('schoolId', '==', schoolId));
    unsubscribers.push(onSnapshot(galleryQuery, (snap) => {
      setGallery(snap.docs.map(d => ({ id: d.id, ...d.data() } as GalleryImage)));
    }));

    // Results
    const resultsQuery = query(collection(db, 'results'), where('schoolId', '==', schoolId));
    unsubscribers.push(onSnapshot(resultsQuery, (snap) => {
      setResults(snap.docs.map(d => ({ id: d.id, ...d.data() } as ResultRecord)));
    }));

    // Homework
    const hwQuery = query(collection(db, 'homework'), where('schoolId', '==', schoolId));
    unsubscribers.push(onSnapshot(hwQuery, (snap) => {
      setHomework(snap.docs.map(d => ({ id: d.id, ...d.data() } as Homework)));
    }));

    return () => unsubscribers.forEach(u => u());
  }, [currentSchool]);

  // CRUD operations
  const addStudent = async (student: Omit<Student, 'id'>) => {
    await addDoc(collection(db, 'students'), student);
    showNotification('Student added successfully', 'success');
  };
  const updateStudent = async (id: string, data: Partial<Student>) => {
    await updateDoc(doc(db, 'students', id), data);
    showNotification('Student updated successfully', 'success');
  };
  const deleteStudent = async (id: string) => {
    await deleteDoc(doc(db, 'students', id));
    showNotification('Student deleted', 'info');
  };

  const addStaff = async (member: Omit<Staff, 'id'>) => {
    await addDoc(collection(db, 'staff'), member);
    showNotification('Staff member added', 'success');
  };
  const updateStaff = async (id: string, data: Partial<Staff>) => {
    await updateDoc(doc(db, 'staff', id), data);
    showNotification('Staff member updated', 'success');
  };
  const deleteStaff = async (id: string) => {
    await deleteDoc(doc(db, 'staff', id));
    showNotification('Staff member removed', 'info');
  };

  const addNotice = async (notice: Omit<Notice, 'id'>) => {
    await addDoc(collection(db, 'notices'), notice);
    showNotification('Notice published', 'success');
  };
  const updateNotice = async (id: string, data: Partial<Notice>) => {
    await updateDoc(doc(db, 'notices', id), data);
    showNotification('Notice updated', 'success');
  };
  const deleteNotice = async (id: string) => {
    await deleteDoc(doc(db, 'notices', id));
    showNotification('Notice deleted', 'info');
  };

  const addGalleryImage = async (image: Omit<GalleryImage, 'id'>) => {
    await addDoc(collection(db, 'gallery'), image);
    showNotification('Image added to gallery', 'success');
  };
  const deleteGalleryImage = async (id: string) => {
    await deleteDoc(doc(db, 'gallery', id));
    showNotification('Image removed', 'info');
  };

  const addResult = async (result: Omit<ResultRecord, 'id'>) => {
    await addDoc(collection(db, 'results'), result);
    showNotification('Result saved', 'success');
  };
  const updateResult = async (id: string, data: Partial<ResultRecord>) => {
    await updateDoc(doc(db, 'results', id), data);
    showNotification('Result updated', 'success');
  };
  const deleteResult = async (id: string) => {
    await deleteDoc(doc(db, 'results', id));
    showNotification('Result deleted', 'info');
  };

  const addHomework = async (hw: Omit<Homework, 'id'>) => {
    await addDoc(collection(db, 'homework'), hw);
    showNotification('Homework assigned', 'success');
  };
  const updateHomework = async (id: string, data: Partial<Homework>) => {
    await updateDoc(doc(db, 'homework', id), data);
    showNotification('Homework updated', 'success');
  };
  const deleteHomework = async (id: string) => {
    await deleteDoc(doc(db, 'homework', id));
    showNotification('Homework removed', 'info');
  };

  const addSchool = async (school: Omit<School, 'id'>) => {
    await addDoc(collection(db, 'schools'), school);
    showNotification('School added', 'success');
  };
  const updateSchool = async (id: string, data: Partial<School>) => {
    await updateDoc(doc(db, 'schools', id), data);
    showNotification('School updated', 'success');
  };
  const deleteSchool = async (id: string) => {
    await deleteDoc(doc(db, 'schools', id));
    showNotification('School removed', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        schools,
        currentSchool,
        setCurrentSchool,
        students,
        staff,
        notices,
        gallery,
        results,
        homework,
        isAuthReady,
        addStudent,
        updateStudent,
        deleteStudent,
        addStaff,
        updateStaff,
        deleteStaff,
        addNotice,
        updateNotice,
        deleteNotice,
        addGalleryImage,
        deleteGalleryImage,
        addResult,
        updateResult,
        deleteResult,
        addHomework,
        updateHomework,
        deleteHomework,
        addSchool,
        updateSchool,
        deleteSchool,
        showNotification,
        notification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
