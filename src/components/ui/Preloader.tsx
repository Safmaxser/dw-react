export function Preloader() {
  return (
    <div className="preloader">
      {[...Array(4)].map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
