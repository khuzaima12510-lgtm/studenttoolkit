export interface GradeBand {
  grade: string;
  min: number;
  max: number;
  gpa: number;
}

export interface University {
  id: string;
  name: string;
  city: string;
  departments: string[];
  gradingScale: {
    scaleType: string;
    gradeBands: GradeBand[];
  };
  coverPageTemplate: {
    fields: string[];
    layoutConfig: {
      font: string;
      titleSize: string;
      margins: string;
    };
  };
}

export const UNIVERSITIES: University[] = [
  {
    id: "nfc-iet",
    name: "NFC Institute of Engineering and Technology",
    city: "Multan",
    departments: [
      "Computer Science",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Civil Engineering",
      "Chemical Engineering",
      "Business Administration"
    ],
    gradingScale: {
      scaleType: "4.0",
      gradeBands: [
        { grade: "A", min: 85, max: 100, gpa: 4.0 },
        { grade: "B", min: 70, max: 84, gpa: 3.0 },
        { grade: "C", min: 60, max: 69, gpa: 2.0 },
        { grade: "D", min: 50, max: 59, gpa: 1.0 },
        { grade: "F", min: 0, max: 49, gpa: 0.0 }
      ]
    },
    coverPageTemplate: {
      fields: ["studentName", "rollNumber", "session", "instructorName", "subjectName", "assignmentTitle", "submissionDate"],
      layoutConfig: {
        font: "Times New Roman",
        titleSize: "24pt",
        margins: "1 inch"
      }
    }
  },
  {
    id: "nust",
    name: "National University of Sciences and Technology (NUST)",
    city: "Islamabad",
    departments: [
      "Software Engineering",
      "Computer Science",
      "Mechanical Engineering",
      "Electrical Engineering",
      "Business School",
      "Social Sciences"
    ],
    gradingScale: {
      scaleType: "4.0",
      gradeBands: [
        { grade: "A", min: 80, max: 100, gpa: 4.0 },
        { grade: "B+", min: 75, max: 79, gpa: 3.5 },
        { grade: "B", min: 70, max: 74, gpa: 3.0 },
        { grade: "C+", min: 65, max: 69, gpa: 2.5 },
        { grade: "C", min: 60, max: 64, gpa: 2.0 },
        { grade: "D", min: 50, max: 59, gpa: 1.0 },
        { grade: "F", min: 0, max: 49, gpa: 0.0 }
      ]
    },
    coverPageTemplate: {
      fields: ["studentName", "registrationNumber", "classSection", "instructorName", "courseTitle", "assignmentTitle", "submissionDate"],
      layoutConfig: {
        font: "Arial",
        titleSize: "26pt",
        margins: "1 inch"
      }
    }
  },
  {
    id: "fast-nu",
    name: "National University of Computer and Emerging Sciences (FAST-NU)",
    city: "Lahore / Islamabad / Karachi",
    departments: [
      "Computer Science",
      "Software Engineering",
      "Artificial Intelligence",
      "Data Science",
      "Cyber Security",
      "Electrical Engineering",
      "Management Sciences"
    ],
    gradingScale: {
      scaleType: "4.0",
      gradeBands: [
        { grade: "A", min: 90, max: 100, gpa: 4.0 },
        { grade: "A-", min: 86, max: 89, gpa: 3.67 },
        { grade: "B+", min: 82, max: 85, gpa: 3.33 },
        { grade: "B", min: 78, max: 81, gpa: 3.0 },
        { grade: "B-", min: 74, max: 77, gpa: 2.67 },
        { grade: "C+", min: 70, max: 73, gpa: 2.33 },
        { grade: "C", min: 66, max: 69, gpa: 2.0 },
        { grade: "C-", min: 62, max: 65, gpa: 1.67 },
        { grade: "D+", min: 58, max: 61, gpa: 1.33 },
        { grade: "D", min: 50, max: 57, gpa: 1.0 },
        { grade: "F", min: 0, max: 49, gpa: 0.0 }
      ]
    },
    coverPageTemplate: {
      fields: ["studentName", "rollNumber", "section", "instructorName", "courseName", "assignmentTitle", "submissionDate"],
      layoutConfig: {
        font: "Times New Roman",
        titleSize: "22pt",
        margins: "1.25 inch"
      }
    }
  },
  {
    id: "comsats",
    name: "COMSATS University Islamabad",
    city: "Islamabad / Lahore / Abbottabad",
    departments: [
      "Computer Science",
      "Software Engineering",
      "Computer Engineering",
      "Electrical Engineering",
      "Mathematics",
      "Management Sciences"
    ],
    gradingScale: {
      scaleType: "4.0",
      gradeBands: [
        { grade: "A", min: 90, max: 100, gpa: 4.0 },
        { grade: "A-", min: 85, max: 89, gpa: 3.7 },
        { grade: "B+", min: 80, max: 84, gpa: 3.3 },
        { grade: "B", min: 75, max: 79, gpa: 3.0 },
        { grade: "B-", min: 70, max: 74, gpa: 2.7 },
        { grade: "C+", min: 65, max: 69, gpa: 2.3 },
        { grade: "C", min: 60, max: 64, gpa: 2.0 },
        { grade: "C-", min: 55, max: 59, gpa: 1.7 },
        { grade: "D", min: 50, max: 54, gpa: 1.0 },
        { grade: "F", min: 0, max: 49, gpa: 0.0 }
      ]
    },
    coverPageTemplate: {
      fields: ["studentName", "registrationNumber", "session", "instructorName", "courseTitle", "assignmentTitle", "submissionDate"],
      layoutConfig: {
        font: "Times New Roman",
        titleSize: "24pt",
        margins: "1 inch"
      }
    }
  },
  {
    id: "pu",
    name: "University of the Punjab (PU)",
    city: "Lahore",
    departments: [
      "Information Technology",
      "Computer Science",
      "Software Engineering",
      "Electrical Engineering",
      "English Literature",
      "Commerce / Finance"
    ],
    gradingScale: {
      scaleType: "4.0",
      gradeBands: [
        { grade: "A", min: 85, max: 100, gpa: 4.0 },
        { grade: "B", min: 70, max: 84, gpa: 3.0 },
        { grade: "C", min: 60, max: 69, gpa: 2.0 },
        { grade: "D", min: 50, max: 59, gpa: 1.0 },
        { grade: "F", min: 0, max: 49, gpa: 0.0 }
      ]
    },
    coverPageTemplate: {
      fields: ["studentName", "rollNumber", "session", "instructorName", "courseName", "assignmentTitle", "submissionDate"],
      layoutConfig: {
        font: "Arial",
        titleSize: "24pt",
        margins: "1 inch"
      }
    }
  }
];
