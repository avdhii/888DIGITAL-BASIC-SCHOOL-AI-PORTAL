export interface School {
  id: string;
  name: string;
  block?: string; // Newly added
  logo?: string;
  address?: string;
  adminUsername?: string;
  adminPassword?: string;
  teacherUsername?: string;
  teacherPassword?: string;
  parentUsername?: string;
  parentPassword?: string;
}

export interface Homework {
  id: string;
  schoolId: string;
  class: string;
  subject: string;
  description: string;
  date: string;
  dueDate: string;
}

export interface Student {
  id: string;
  schoolId: string;
  name: string;
  class: string;
  rollNo: string;
  attendance: number;
  session?: string;
  serialNo?: string;
  admissionDate?: string;
  dob?: string;
  height?: string;
  weight?: string;
  bloodGroup?: string;
  specificDisease?: string;
  isDivyang?: string;
  aadhar?: string;
  gender?: string;
  category?: string;
  subCategory?: string;
  fatherName?: string;
  fatherAadhar?: string;
  motherName?: string;
  motherAadhar?: string;
  bankName?: string;
  accountNo?: string;
  accountHolder?: string;
  ifscCode?: string;
  uniqueId?: string;
  penNo?: string;
  aparId?: string;
  phoneNo?: string;
  address?: string;
  remark?: string;
  photo?: string;
  
  // TC Specific Fields
  tcDobWords?: string;
  tcFatherOccupation?: string;
  tcLastAdmissionDate?: string;
  tcLastAdmissionSerialNo?: string;
  tcStrikeOffDate?: string;
  tcStrikeOffReason?: string;
  tcHighestExamPassed?: string;
  tcLanguage?: string;
  tcConduct?: string;
  tcRemarks?: string;
  tcIssueDate?: string;
}

export interface GalleryImage {
  id: string;
  schoolId: string;
  url: string;
  title: string;
  date: string;
  category?: string;
}

export interface ResultRecord {
  id: string;
  schoolId: string;
  studentId: string;
  session: string;
  term: string;
  maxMarks: number;
  marks: Record<string, number>;
  totalObtained: number;
  totalMax: number;
  percentage: number;
  remarks: string;
  date: string;
}

export interface Notice {
  id: string;
  schoolId: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category?: string;
}

export interface Staff {
  id: string;
  schoolId: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photo?: string;
  qualification?: string;
  dojDepartment?: string;
  dojSchool?: string;
  experience?: string;
  username?: string;
  password?: string;
}
