"use client";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function UserCallTargets() {
    const teamData = [
        {
            name: "ByeWind",
            role: "PSR",
            calls: "30",
            violation: "2",
            status: "In Progress",
            statusColor: "bg-blue-100 text-blue-600",
            avatar: "/ByeWind.png",
        },
        {
            name: "Natali Craig",
            role: "ASM",
            calls: "50",
            violation: "5",
            status: "Complete",
            statusColor: "bg-green-100 text-green-600",
            avatar: "/avatars/Block (5).png",
        },
        {
            name: "Drew Cano",
            role: "PSR",
            calls: "49",
            violation: "3",
            status: "Pending",
            statusColor: "bg-[#FFF8DD] text-[#B98900]",
            avatar: "/avatars/AvatarMale01.png",
        },
        {
            name: "Orlando Diggs",
            role: "ASM",
            calls: "35",
            violation: "4",
            status: "Pending",
            statusColor: "bg-[#FFF8DD] text-[#B98900]",
            avatar: "/avatars/Block (6).png",
        },
        {
            name: "Andi Lane",
            role: "PSR",
            calls: "21",
            violation: "2",
            status: "Complete",
            statusColor: "bg-green-100 text-green-600",
            avatar: "/avatars/AvatarFemale06.png",
        },
    ];

    const TableSection = ({ breadcrumbs }: { breadcrumbs: string[] }) => (
        <div className="mb-12">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                {breadcrumbs.map((crumb, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <span className={index === breadcrumbs.length - 1 ? "text-gray-900 font-medium" : ""}>{crumb}</span>
                        {index < breadcrumbs.length - 1 && <span>/</span>}
                    </div>
                ))}
            </div>

            <div className="bg-[#F9F9FA] rounded-[24px] border border-[#3E4BFF] p-8 shadow-[2px_4px_0.5px_0px_rgba(0,0,0,0.1)] relative">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-gray-900">Team Summary Table</h2>
                    <button className="p-2 hover:bg-gray-200 rounded-full">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                        </svg>
                    </button>
                </div>

                <table className="w-full">
                    <thead>
                        <tr className="text-left text-xs font-normal text-gray-400">
                            <th className="pb-4 pl-4 font-normal">Name</th>
                            <th className="pb-4 font-normal">Role</th>
                            <th className="pb-4 font-normal">Calls</th>
                            <th className="pb-4 font-normal">Violation</th>
                            <th className="pb-4 font-normal">Status</th>
                        </tr>
                    </thead>
                    <tbody className="space-y-2">
                        {teamData.map((member, index) => (
                            <tr key={index} className="bg-[#EEF2FF] rounded-lg">
                                <td className="py-4 pl-4 rounded-l-lg">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={member.avatar}
                                            alt={member.name}
                                            className="w-8 h-8 rounded-full object-cover"
                                            onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/32' }}
                                        />
                                        <span className="text-sm font-medium text-gray-900">{member.name}</span>
                                    </div>
                                </td>
                                <td className="py-4 text-sm text-gray-900">{member.role}</td>
                                <td className="py-4 text-sm text-gray-900">{member.calls}</td>
                                <td className="py-4 text-sm text-gray-900">{member.violation}</td>
                                <td className="py-4 text-sm rounded-r-lg">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${member.statusColor}`}>
                                        {member.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar />
            <main className="flex-1 ml-64 bg-white min-h-screen flex flex-col">
                <Header />

                <div className="p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Call Targets</h1>
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-900">
                            This week
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>

                    <TableSection breadcrumbs={["Home", "RSM", "ASM"]} />
                    {/* The screenshot shows "Home / RSM / ASM / PSM" but the title in breadcrumb style 2 says PSM? 
                Actually, let's look closer at the screenshot. 
                First block: Home / RSM / ASM. 
                Second block: Home / RSM / ASM / PSM. 
                I'll allow passing dynamic breadcrumbs.
            */}
                    <TableSection breadcrumbs={["Home", "RSM", "ASM", "PSM"]} />

                </div>
            </main>
        </div>
    );
}
