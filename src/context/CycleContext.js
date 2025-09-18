// src/context/CycleContext.js
import React, { createContext, useContext, useState } from "react";

const CycleContext = createContext();

export const useCycle = () => useContext(CycleContext);

export function CycleProvider({ children }) {
  const [ongoingClasses, setOngoingClasses] = useState([]); // array of class sessions
  const [activeClassId, setActiveClassId] = useState(null); // which class is currently open in UI

  // ✅ Start new class session
  const startClass = (classObj) => {
    const exists = ongoingClasses.find((c) => c.classId === classObj.classId);
    if (exists) return; // already running

    const newSession = {
      classId: classObj.classId,
      className: classObj.className,
      teacher: null,
      students: [], // all possible students (load separately from SQLite if needed)
      scannedStudents: [],
      isActive: true,
    };

    setOngoingClasses((prev) => [...prev, newSession]);
    setActiveClassId(classObj.classId);
  };

  // ✅ Assign teacher to class
  const assignTeacher = (classId, teacherObj) => {
    setOngoingClasses((prev) =>
      prev.map((c) =>
        c.classId === classId ? { ...c, teacher: teacherObj } : c
      )
    );
  };

  // ✅ Add student scan
  const addStudentToClass = (classId, studentObj) => {
    setOngoingClasses((prev) =>
      prev.map((c) =>
        c.classId === classId
          ? {
              ...c,
              scannedStudents: c.scannedStudents.some(
                (s) => s.stuId === studentObj.stuId
              )
                ? c.scannedStudents // don’t duplicate
                : [...c.scannedStudents, studentObj],
            }
          : c
      )
    );
  };

  // ✅ End class
  const endClass = (classId) => {
    setOngoingClasses((prev) =>
      prev.map((c) =>
        c.classId === classId ? { ...c, isActive: false } : c
      )
    );
    // If ended class was active, switch to another active one or reset
    if (activeClassId === classId) {
      const stillActive = ongoingClasses.find(
        (c) => c.classId !== classId && c.isActive
      );
      setActiveClassId(stillActive ? stillActive.classId : null);
    }
  };

  // ✅ Switch between classes
  const switchActiveClass = (classId) => {
    setActiveClassId(classId);
  };

  // Get the current class object
  const activeClass = ongoingClasses.find((c) => c.classId === activeClassId);

  return (
    <CycleContext.Provider
      value={{
        ongoingClasses,
        activeClassId,
        activeClass,
        startClass,
        assignTeacher,
        addStudentToClass,
        endClass,
        switchActiveClass,
      }}
    >
      {children}
    </CycleContext.Provider>
  );
}
