function Card({ children, className = "", noPadding = false }) {
  return (
    <div className={`glass-card hover-lift ${noPadding ? 'p-0' : 'p-6'} ${className}`}>
      {children}
    </div>
  );
}

export default Card;