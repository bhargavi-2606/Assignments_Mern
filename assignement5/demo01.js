const students=[
            {
                id: 1,
                name: "Rahul Patil",
                email: "rahul@gmail.com",
                course: "MERN Stack",
                marks: 85,
                city: "Pune",
                isActive: true
            },
            {
                id: 2,
                name: "Priya Sharma",
                email: "priya@gmail.com",
                course: "Java",
                marks: 92,
                city: "Mumbai",
                isActive: true
            },
            {
                id: 3,
                name: "Amit Deshmukh",
                email: "amit@gmail.com",
                course: "Python",
                marks: 68,
                city: "Pune",
                isActive: false
            },
            {
                id: 4,
                name: "Sneha Joshi",
                email: "sneha@gmail.com",
                course: "MERN Stack",
                marks: 75,
                city: "Nashik",
                isActive: true
            },
            {
                id: 5,
                name: "Rohan Shinde",
                email: "rohan@gmail.com",
                course: "Java",
                marks: 55,
                city: "Mumbai",
                isActive: true
            },
            {
                id: 6,
                name: "neha Pawar",
                email: "neha@gmail.com",
                course: "Python",
                marks: 88,
                city: "Pune",
                isActive: true
            }
        ];

       console.log("all students records:");
       console.log(students);

       console.log("name,email,course of each students:");
       const studentDetails = students.map((student)=>{
        return{
            name : student.name,
            email : student.name,
            course : student.course
        };
       });
       console.log(studentDetails);

       console.log("Students enrolled in mern stack course:");
       const mernstudents = students.filter((student)=> {
        return student.course == "MERN Stack"
    });
    console.log(mernstudents);
    
    console.log("Students scored more than 75:");
    const HighScore = students.filter((student)=>{
        return student.marks > 75
    });
    console.log(HighScore);

    console.log("Student with id 3:" );
    const Studentid = students.find((student)=> {
        return student.id == 3;
    });
    console.log(Studentid);

    console.log("Displaying students by descending order of marks:");
    const StudentMarks = students.sort((a,b)=>{
        return b.marks - a.marks
    });
    console.log(StudentMarks);

    console.log("Displaying students name with uppercase:");
    const Uppername = students.map((student)=>{
        return student.name.toUpperCase();
    });
    console.log(Uppername);
