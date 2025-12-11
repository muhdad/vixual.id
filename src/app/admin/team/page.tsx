import { getTeams, deleteTeam } from '@/app/api/team';
import AddTeamModal from '@/components/admin/AddTeamModal';
import DeleteButton from '@/components/admin/DeleteButton';
import EditTeamModal from '@/components/admin/EditTeamModal';

export default async function ManageTeam() {
    const teams = await getTeams();

    return (
        <div>
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-space text-vixual-dark">Manage Team</h1>
                    <p className="text-gray-500 text-sm mt-1">Total Members: {teams.length}</p>
                </div>
                <AddTeamModal />
            </div>

            {/* Tabel */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                            <th className="p-5 w-16">No</th>
                            <th className="p-5 w-32">Photo</th>
                            <th className="p-5">Name</th>
                            <th className="p-5">Role</th>
                            {/* TAMBAHAN: Kolom Quote */}
                            <th className="p-5 w-64">Quote</th>
                            <th className="p-5 text-right w-48">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {teams.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="p-10 text-center text-gray-400">
                                    Belum ada anggota tim.
                                </td>
                            </tr>
                        ) : (
                            teams.map((member, index) => (
                                <tr key={member.id} className="hover:bg-gray-50 transition">
                                    <td className="p-5 font-bold text-gray-500">{index + 1}</td>

                                    <td className="p-5">
                                        <div className="w-14 h-14 rounded-full overflow-hidden border border-gray-200">
                                            <img src={member.image || ''} alt={member.name} className="w-full h-full object-cover" />
                                        </div>
                                    </td>

                                    <td className="p-5">
                                        <span className="font-bold text-vixual-dark font-space text-lg">
                                            {member.name}
                                        </span>
                                    </td>

                                    <td className="p-5">
                                        <span className="text-xs uppercase tracking-wider text-gray-500 bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap">
                                            {member.role}
                                        </span>
                                    </td>

                                    {/* TAMBAHAN: Data Quote (Dipotong jika panjang) */}
                                    <td className="p-5">
                                        <p className="text-xs text-gray-500 italic max-w-[200px] truncate">
                                            "{member.quote}"
                                        </p>
                                    </td>

                                    <td className="p-5 text-right">
                                        <div className="flex justify-end gap-2">
                                            <EditTeamModal data={member} />
                                            <DeleteButton id={member.id} onDelete={deleteTeam} />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}