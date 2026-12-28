type PhotoPlaceholderProps = {
  label: string;
  className?: string;
};

export default function PhotoPlaceholder({
  label,
  className,
}: PhotoPlaceholderProps) {
  return (
    <div
      className={className ? `ph ${className}` : "ph"}
      role="img"
      aria-label={label}
    >
      <span>{label}</span>
    </div>
  );
}
