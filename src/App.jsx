import React from "react";
import AppRoutes from "./routes/AppRoutes";

// --- Context Providers ---
import { AuthProvider } from "./store/AuthContext";
import { StudentProvider } from "./store/StudentContext";
import { TeacherProvider } from "./store/TeacherContext";
import { ClassProvider } from "./store/ClassContext";
import { AttendanceProvider } from "./store/AttendanceContext";
import { FeeProvider } from "./store/FeeContext";

import { ParentProvider } from "./store/ParentContext";
import { SubjectProvider } from "./store/SubjectContext";
import { TimetableProvider } from "./store/TimetableContext";
import { ExamProvider } from "./store/ExamContext";
import { HomeworkProvider } from "./store/HomeworkContext";
import { ResultProvider } from "./store/ResultContext";

function App() {
  return (
    <AuthProvider>
      <StudentProvider>
        <TeacherProvider>
          <ClassProvider>
            <ParentProvider>
              <SubjectProvider>
                <TimetableProvider>
                  <AttendanceProvider>
                    <FeeProvider>
                      <ExamProvider>
                        <HomeworkProvider>
                          <ResultProvider>
                            <AppRoutes />
                          </ResultProvider>
                        </HomeworkProvider>
                      </ExamProvider>
                    </FeeProvider>
                  </AttendanceProvider>
                </TimetableProvider>
              </SubjectProvider>
            </ParentProvider>
          </ClassProvider>
        </TeacherProvider>
      </StudentProvider>
    </AuthProvider>
  );
}

export default App;
