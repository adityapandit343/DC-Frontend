import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { specializationAPI } from '../../services/api';
import type { Specialization } from '../../services/types';
import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Stethoscope } from 'lucide-react';
import { mapSpecialization } from '../../services/mappers';

export default function Specializations() {
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  const { data: specializations, isLoading, error } = useQuery<Specialization[]>({
    queryKey: ['specializations'],
    queryFn: () => specializationAPI.getSpecializations().then(res => res.data.data.map(mapSpecialization)),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => {
      const formData = new FormData();
      formData.append('id', id.toString());
      return specializationAPI.deleteSpecialization(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['specializations'] });
    },
  });

  const filteredSpecializations = specializations?.filter(specialization =>
    specialization.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    specialization.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        Error loading specializations
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Specializations</h1>
          <p className="text-gray-600">Manage medical specializations</p>
        </div>
        <button
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Specialization</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search specializations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Specializations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSpecializations.map((specialization) => (
          <div key={specialization.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Stethoscope className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{specialization.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${specialization.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {specialization.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <button className="text-blue-600 hover:text-blue-800">
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteMutation.mutate(specialization.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">{specialization.description}</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <span className="text-xs text-gray-500">ID: {specialization.id}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredSpecializations.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
          <Stethoscope className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No specializations found</p>
        </div>
      )}
    </div>
  );
}