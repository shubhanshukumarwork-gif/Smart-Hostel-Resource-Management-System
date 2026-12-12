import { User, Mail, Phone, BookOpen, Calendar, DoorOpen } from 'lucide-react';
import { students, rooms } from '../store';
import { AuthUser } from '../types';

interface Props {
  user: AuthUser;
}

export default function ProfilePage({ user }: Props) {
  const student = students.find(s => s.student_id === user.id);
  const room = student?.room_id ? rooms.find(r => r.room_id === student.room_id) : null;

  if (!student) {
    return <div className="text-center py-16 text-gray-400 text-sm">Student data not found</div>;
  }

  const fields = [
    { icon: User, label: 'Full Name', value: student.name },
    { icon: Mail, label: 'Email Address', value: student.email },
    { icon: Phone, label: 'Phone Number', value: student.phone || 'Not provided' },
    { icon: BookOpen, label: 'Course', value: student.course },
    { icon: Calendar, label: 'Year', value: `Year ${student.year}` },
    { icon: DoorOpen, label: 'Room', value: room ? `Room ${room.room_number} (Floor ${room.floor})` : 'Not Assigned' },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Your personal information</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-blue-500 to-teal-500 p-8 text-center text-white">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-3xl mx-auto mb-3 shadow-xl">
            {student.name.charAt(0)}
          </div>
          <h2 className="text-xl font-bold leading-tight">{student.name}</h2>
          <p className="text-white/80 text-sm mt-1">{student.course} · Year {student.year}</p>
        </div>

        {/* Info */}
        <div className="p-6 space-y-1">
          {fields.map((field, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 shrink-0">
                <field.icon size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{field.label}</p>
                <p className="text-sm font-medium text-gray-900">{field.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}