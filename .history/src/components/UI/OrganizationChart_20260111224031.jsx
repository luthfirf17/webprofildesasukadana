import { motion } from 'framer-motion';
import { useState } from 'react';

const OrganizationChart = ({ data }) => {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Get initials from name
  const getInitials = (name) => {
    const names = name.split(' ');
    if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  };

  // Organization Card Component
  const OrgCard = ({ person, level, isHead = false, color = 'blue' }) => {
    const colorSchemes = {
      blue: 'from-blue-500 to-blue-700',
      green: 'from-green-500 to-green-700',
      purple: 'from-purple-500 to-purple-700',
      amber: 'from-amber-500 to-amber-700',
      teal: 'from-teal-500 to-teal-700',
      red: 'from-red-500 to-red-700',
      indigo: 'from-indigo-500 to-indigo-700',
    };

    const bgColor = colorSchemes[color] || colorSchemes.blue;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: level * 0.1 }}
        onHoverStart={() => setHoveredCard(person.nama)}
        onHoverEnd={() => setHoveredCard(null)}
        className={`
          relative bg-white rounded-xl shadow-lg overflow-hidden
          transition-all duration-300 cursor-pointer
          ${hoveredCard === person.nama ? 'scale-105 shadow-2xl z-10' : ''}
          ${isHead ? 'ring-4 ring-amber-400' : ''}
        `}
        style={{ minWidth: isHead ? '280px' : '240px' }}
      >
        {/* Header dengan gradient */}
        <div className={`bg-gradient-to-r ${bgColor} p-4 relative`}>
          {isHead && (
            <div className="absolute top-2 right-2">
              <svg className="w-6 h-6 text-amber-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          )}
          
          {/* Avatar */}
          <div className="flex justify-center mb-3">
            <div className={`w-16 h-16 ${isHead ? 'w-20 h-20' : ''} bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/40`}>
              <span className={`${isHead ? 'text-2xl' : 'text-xl'} font-bold text-white`}>
                {getInitials(person.nama)}
              </span>
            </div>
          </div>

          {/* Jabatan */}
          <div className="text-center">
            <div className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold inline-block">
              {person.jabatan}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 text-center">
          <h3 className={`font-heading font-bold text-gray-800 ${isHead ? 'text-lg' : 'text-base'}`}>
            {person.nama}
          </h3>
        </div>

        {/* Hover effect overlay */}
        {hoveredCard === person.nama && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"
          />
        )}
      </motion.div>
    );
  };

  // Connector Line Component
  const ConnectorLine = ({ type = 'vertical', length = 'normal' }) => {
    if (type === 'vertical') {
      return (
        <div className={`w-0.5 bg-gradient-to-b from-forest-400 to-forest-600 ${length === 'short' ? 'h-8' : 'h-12'} mx-auto`} />
      );
    }
    return (
      <div className="h-0.5 bg-gradient-to-r from-forest-400 via-forest-600 to-forest-400 flex-1" />
    );
  };

  const { kepalaDesa, perangkatDesa, dusun } = data;

  // Organize perangkat by position
  const sekretaris = perangkatDesa.find(p => p.jabatan.includes('Sekretaris'));
  const kaur = perangkatDesa.filter(p => p.jabatan.includes('Kaur'));
  const kasi = perangkatDesa.filter(p => p.jabatan.includes('Kasi'));
  const staf = perangkatDesa.filter(p => p.jabatan.includes('Staf'));

  return (
    <div className="py-8 overflow-x-auto">
      <div className="min-w-max px-4">
        {/* Level 1: Kepala Desa */}
        <div className="flex flex-col items-center mb-6">
          <OrgCard 
            person={{ nama: kepalaDesa.nama, jabatan: kepalaDesa.jabatan }} 
            level={0}
            isHead={true}
            color="amber"
          />
          <ConnectorLine type="vertical" />
        </div>

        {/* Level 2: Sekretaris Desa */}
        {sekretaris && (
          <div className="flex flex-col items-center mb-6">
            <OrgCard 
              person={sekretaris} 
              level={1}
              color="blue"
            />
            <ConnectorLine type="vertical" />
          </div>
        )}

        {/* Level 3: Kaur, Kasi, dan Staf */}
        <div className="flex flex-col items-center mb-6">
          {/* Horizontal connector */}
          <div className="flex items-center w-full max-w-6xl mb-6">
            <ConnectorLine type="horizontal" />
            <div className="w-4 h-4 bg-forest-600 rounded-full rotate-45 mx-2" />
            <ConnectorLine type="horizontal" />
          </div>

          {/* Kaur, Kasi Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-6 max-w-6xl">
            {/* Kaur Section */}
            {kaur.map((person, index) => (
              <div key={`kaur-${index}`} className="flex flex-col items-center">
                <ConnectorLine type="vertical" length="short" />
                <OrgCard 
                  person={person} 
                  level={2}
                  color="green"
                />
                {/* Staf under Kaur Keuangan */}
                {person.jabatan.includes('Keuangan') && staf.length > 0 && (
                  <div className="mt-4">
                    <ConnectorLine type="vertical" length="short" />
                    <OrgCard 
                      person={staf[0]} 
                      level={3}
                      color="teal"
                    />
                  </div>
                )}
              </div>
            ))}

            {/* Kasi Section */}
            {kasi.map((person, index) => (
              <div key={`kasi-${index}`} className="flex flex-col items-center">
                <ConnectorLine type="vertical" length="short" />
                <OrgCard 
                  person={person} 
                  level={2}
                  color="purple"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Level 4: Kepala Wilayah/Dusun */}
        <div className="flex flex-col items-center mt-12 pt-8 border-t-2 border-forest-200">
          <div className="mb-6 text-center">
            <h4 className="text-xl font-heading font-bold text-forest-800 mb-2">
              Kepala Wilayah
            </h4>
            <p className="text-sm text-forest-600">
              Koordinator di tingkat kampung/dusun
            </p>
          </div>

          {/* Horizontal connector */}
          <div className="flex items-center w-full max-w-4xl mb-6">
            <ConnectorLine type="horizontal" />
            <div className="w-4 h-4 bg-forest-600 rounded-full rotate-45 mx-2" />
            <ConnectorLine type="horizontal" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
            {dusun.map((d, index) => (
              <div key={`dusun-${index}`} className="flex flex-col items-center">
                <ConnectorLine type="vertical" length="short" />
                <OrgCard 
                  person={{ 
                    nama: d.ketua, 
                    jabatan: `Kepala Wilayah ${d.nama.replace('Dusun ', 'Kp. ')}` 
                  }} 
                  level={3}
                  color="indigo"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 bg-white/50 backdrop-blur-sm rounded-xl p-6 max-w-2xl mx-auto"
        >
          <h5 className="font-heading font-bold text-forest-800 mb-4 text-center">
            Keterangan
          </h5>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-r from-amber-500 to-amber-700 rounded"></div>
              <span className="text-gray-700">Kepala Desa</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-700 rounded"></div>
              <span className="text-gray-700">Sekretaris</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-green-700 rounded"></div>
              <span className="text-gray-700">Kaur</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-purple-700 rounded"></div>
              <span className="text-gray-700">Kasi</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-r from-teal-500 to-teal-700 rounded"></div>
              <span className="text-gray-700">Staf</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-r from-indigo-500 to-indigo-700 rounded"></div>
              <span className="text-gray-700">Kep. Wilayah</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrganizationChart;
