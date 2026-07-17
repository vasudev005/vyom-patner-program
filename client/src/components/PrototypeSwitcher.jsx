export default function PrototypeSwitcher({ currentMode, onModeChange }) {
  return (
    <div className="proto-switch">
      <button 
        className={`proto-opt ${currentMode === 'public' ? 'active' : ''}`}
        onClick={() => onModeChange('public')}
      >
        Public site
      </button>
      <button 
        className={`proto-opt ${currentMode === 'partner' ? 'active' : ''}`}
        onClick={() => onModeChange('partner')}
      >
        Partner app
      </button>
      <button 
        className={`proto-opt ${currentMode === 'admin' ? 'active' : ''}`}
        onClick={() => onModeChange('admin')}
      >
        Admin console
      </button>
    </div>
  );
}
