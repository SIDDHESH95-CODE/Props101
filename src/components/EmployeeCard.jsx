const EmployeeCard = () => {
  return (
    <div className="w-52 h-58 px-4 py-3 bg-white rounded">
      <h1 className="text-lg">👤EmployeeName</h1>
      <h3 className="text-xl pt-4">Designation</h3>
      <div className="pt-2 text-sm flex gap-2">
        <p className="px-4 py-1 bg-gray-300 rounded-full">Age</p>
        <p className="px-4 py-1 bg-gray-300 rounded-full">Location</p>
      </div>
      <button className="follow rounded-md px-5 py-2 mt-5 bg-amber-50">Follow +</button>
    </div>
  );
};

export default EmployeeCard;
