import React from 'react'
// import profileImg from "../assets/profile.png";

const TableSection = () => {
  const tableHead = [
    { colName: "Avatar" },
    { colName: "Name" },
    { colName: "Status" }
  ];

  const tableData = [
    {
      avatar: <img src="/assets/profile.png" alt="profile" className="w-8 h-8 rounded-full mx-auto" />,
      name: "Kabilan",
      status: "Active"
    },
    {
        avatar: <img src="/assets/profile.png" alt="profile" className='w-8 h-8 rounded-full mx-auto' />,
        name: "Ram",
        status: "Active"
    },
    {
        avatar: <img src="/assets/profile.png" alt="profile" className='w-8 h-8 rounded-full mx-auto' />,
        name: "Vicky",
        status: "InActive"
    },
  ];

  return (
    <section className="p-6 mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold mb-4 text-center">User Data</h1>

      <table className="border-collapse border border-gray-300 w-full text-center">
        <thead>
          <tr className="bg-gray-800 text-white">
            {tableHead.map((item, index) => (
              <th key={index} className="border border-gray-300 p-2">
                {item.colName}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {tableData.map((item, index) => (
            <tr key={index} className="border border-gray-300">
              <td className="border border-gray-200 py-3">
                {item.avatar}
              </td>
              <td className="border border-gray-300">
                {item.name}
              </td>
              <td className={`${item.status === "Active" ? "text-green-500" : "text-red-500"}`}>
                {item.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default TableSection;
