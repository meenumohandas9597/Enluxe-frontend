import AdminSidebar from "../components/AdminSidebar";

const Packages = () => {
    const packages = [
        {
            id: 1,
            name: "Premium Interior Package",
            price: "₹2,50,000",
            features: "Modular kitchen, wardrobes, TV unit, false ceiling"
        },
        {
            id: 2,
            name: "Luxury Home Package",
            price: "₹5,40,000",
            features: "Full home interiors, lighting, decor, premium finishes"
        },
        {
            id: 3,
            name: "Basic Modular Package",
            price: "₹1,20,000",
            features: "Essentials only: kitchen + wardrobes"
        }
    ];

    return (
        <div className="flex bg-[#F6F2ED] min-h-screen">
            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <main className="flex-1 p-8">
                <h1 className="text-3xl font-bold text-[#7D5A47] mb-6">
                    Design Packages
                </h1>

                {/* Add Package Button */}
                <div className="mb-6 flex justify-end">
                    <button className="px-6 py-3 bg-[#7D5A47] text-white font-semibold rounded-lg shadow hover:bg-[#6a4d3d]">
                        + Add New Package
                    </button>
                </div>

                {/* Packages Table */}
                <div className="bg-white shadow-lg rounded-xl overflow-hidden">
                    <table className="w-full border-collapse">
                        <thead className="bg-[#F3EAE4]">
                            <tr>
                                <th className="p-4 text-left text-[#7D5A47]">Package Name</th>
                                <th className="p-4 text-left text-[#7D5A47]">Price</th>
                                <th className="p-4 text-left text-[#7D5A47]">Features</th>
                                <th className="p-4 text-left text-[#7D5A47]">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {packages.map((pkg) => (
                                <tr
                                    key={pkg.id}
                                    className="border-b hover:bg-[#F9F5F2]"
                                >
                                    <td className="p-4 font-medium text-gray-700">
                                        {pkg.name}
                                    </td>
                                    <td className="p-4 text-gray-700">{pkg.price}</td>
                                    <td className="p-4 text-gray-600">{pkg.features}</td>
                                    <td className="p-4 flex gap-4">
                                        <button className="text-blue-600 hover:underline">
                                            Edit
                                        </button>
                                        <button className="text-red-600 hover:underline">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default Packages;
