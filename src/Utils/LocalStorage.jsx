const employees = [
  {
    id: 1,
    email: "akash@gmail.com",
    password: "123",

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create responsive login UI",
        taskDate: "2026-05-22",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar",
        taskDescription: "Resolve navbar responsiveness",
        taskDate: "2026-05-21",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard",
        taskDescription: "Build admin dashboard UI",
        taskDate: "2026-05-23",
        category: "UI Development"
      }
    ]
  },

  {
    id: 2,
    email: "rahul@gmail.com",
    password: "123",

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend",
        taskDate: "2026-05-22",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Footer",
        taskDescription: "Design website footer",
        taskDate: "2026-05-20",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Website",
        taskDescription: "Deploy project on Vercel",
        taskDate: "2026-05-18",
        category: "Deployment"
      }
    ]
  },

  {
    id: 3,
    email: "priya@gmail.com",
    password: "123",

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Profile Page",
        taskDescription: "Create user profile section",
        taskDate: "2026-05-24",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Color Fixes",
        taskDescription: "Improve UI color palette",
        taskDate: "2026-05-20",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Task Manager UI",
        taskDescription: "Create task cards section",
        taskDate: "2026-05-25",
        category: "UI"
      }
    ]
  },

  {
    id: 4,
    email: "sneha@gmail.com",
    password: "123",

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Authentication",
        taskDescription: "Implement login authentication",
        taskDate: "2026-05-26",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Responsive Cards",
        taskDescription: "Improve card responsiveness",
        taskDate: "2026-05-21",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Bug Fixing",
        taskDescription: "Fix dashboard bugs",
        taskDate: "2026-05-19",
        category: "Debugging"
      }
    ]
  },

  {
    id: 5,
    email: "arjun@gmail.com",
    password: "123",

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Sidebar",
        taskDescription: "Build sidebar navigation",
        taskDate: "2026-05-27",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize Images",
        taskDescription: "Compress website assets",
        taskDate: "2026-05-20",
        category: "Optimization"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Build Charts",
        taskDescription: "Create analytics charts",
        taskDate: "2026-05-28",
        category: "Data Visualization"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];


export  const setLocalStorage =()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export  const getLocalStorage =()=>{
   const enployees = JSON.parse(localStorage.getItem('employees'));
   const admin = JSON.parse(localStorage.getItem('admin'));
 

   return{employees,admin};
}