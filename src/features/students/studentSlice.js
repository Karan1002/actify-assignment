
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    nextId: 13,

    students: [
        { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", age: 22, course: "React JS" },
        { id: 2, name: "Priya Patel", email: "priya@gmail.com", age: 21, course: "JavaScript" },
        { id: 3, name: "Amit Kumar", email: "amit@gmail.com", age: 23, course: "Python" },
        { id: 4, name: "Sneha Shah", email: "sneha@gmail.com", age: 20, course: "HTML & CSS" },
        { id: 5, name: "Rohan Mehta", email: "rohan@gmail.com", age: 24, course: "React JS" },
        { id: 6, name: "Neha Verma", email: "neha@gmail.com", age: 22, course: "Python" },
        { id: 7, name: "Vikram Singh", email: "vikram@gmail.com", age: 25, course: "JavaScript" },
        { id: 8, name: "Anjali Gupta", email: "anjali@gmail.com", age: 21, course: "HTML & CSS" },
        { id: 9, name: "Karan Joshi", email: "karan@gmail.com", age: 23, course: "React JS" },
        { id: 10, name: "Pooja Mehta", email: "pooja@gmail.com", age: 20, course: "Python" },
        { id: 11, name: "Arjun Patel", email: "arjun@gmail.com", age: 24, course: "JavaScript" },
        { id: 12, name: "Meera Shah", email: "meera@gmail.com", age: 22, course: "React JS" }
    ]
};

const studentSlice = createSlice({
    name: "students",
    initialState,
    reducers: {
        addStudent: (state, action) => {
            state.students.push({
                ...action.payload,
                id: state.nextId
            });
            state.nextId += 1;
        },

      updateStudent: (state, action) => {
    const index = state.students.findIndex(
        (student) => String(student.id) === String(action.payload.id)
    );

    if (index !== -1) {
        state.students[index] = {
            ...state.students[index],
            ...action.payload
        };
    }
},
        deleteStudent: (state, action) => {
            state.students = state.students.filter(
                student => String(student.id) !== String(action.payload)
            );
        }
    }
});

export const { addStudent, updateStudent, deleteStudent } = studentSlice.actions;

export default studentSlice.reducer;
