function StarRating({ value = 0, onChange }) {
  return (
    <span>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={onChange ? () => onChange(star) : undefined}
          style={{
            cursor: onChange ? 'pointer' : 'default',
            fontSize: '1.4rem',
            color: star <= value ? '#f5a623' : '#ccc',
          }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export default StarRating;