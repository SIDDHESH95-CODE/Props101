import Card from "./Card";
// import EmployeeCard from "./EmployeeCard";

const Employees = ({ data }) => {

  console.log(data);
  
  return (
    <div className="w-full min-h-screen py-10">
      <h1 className="font-semibold text-xl text-amber-100 mx-10">
        Employee List:
      </h1>
      {/* <EmployeeCard /> */}
      <div className="cards flex items-center flex-wrap">
        {data.map((card, idx) => {
        return <Card key={idx} dets={card} />
        })}
      </div>
    </div>
  );
};

export default Employees;
