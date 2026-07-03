import Employees from "./components/Employees";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  const data = [
    {
      name: "Ethan Carter",
      role: "Backend Developer",
      age: 29,
      location: "Bangalore",
    },
    {
      name: "Sophia Mitchell",
      role: "UI/UX Designer",
      age: 27,
      location: "Pune",
    },
    {
      name: "Liam Anderson",
      role: "Data Analyst",
      age: 31,
      location: "Hyderabad",
    },
    {
      name: "Ava Thompson",
      role: "Product Manager",
      age: 34,
      location: "Chennai",
    },
    {
      name: "Noah Wilson",
      role: "DevOps Engineer",
      age: 28,
      location: "Delhi",
    },
    {
      name: "Isabella Moore",
      role: "Mobile App Developer",
      age: 26,
      location: "Kochi",
    },
    {
      name: "Mason Taylor",
      role: "QA Engineer",
      age: 30,
      location: "Ahmadabad",
    },
    {
      name: "Olivia Harris",
      role: "Full Stack Developer",
      age: 24,
      location: "Jaipur",
    },
    {
      name: "James Walker",
      role: "Cloud Engineer",
      age: 33,
      location: "Kolkata",
    },
    {
      name: "Emily Young",
      role: "Machine Learning Engineer",
      age: 29,
      location: "Chandigarh",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-zinc-500">
      <Header />
      <Employees data={data}  />
      <Footer />
    </div>
  );
}

export default App;
