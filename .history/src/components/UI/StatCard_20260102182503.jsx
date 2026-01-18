const StatCard = ({ icon, value, label, className = '' }) => {
  return (
    <div className={`text-center p-6 ${className}`}>
      {icon && (
        <div className="w-14 h-14 bg-forest-100 rounded-xl flex items-center justify-center mx-auto mb-4">
          <span className="text-forest-600 text-2xl">{icon}</span>
        </div>
      )}
      <h4 className="font-heading font-bold text-3xl text-primary-800 mb-1">
        {value}
      </h4>
      <p className="text-primary-600 text-sm">{label}</p>
    </div>
  );
};

export default StatCard;
