function AdminTabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
      {tabs.map((tab) => (
        <button
          key={tab}
          className={active === tab ? 'btn' : 'btn-light'}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default AdminTabs;