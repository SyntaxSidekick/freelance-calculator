interface RemoveButtonProps {
  onRemove: () => void;
  ariaLabel?: string;
}

export const RemoveButton = ({ onRemove, ariaLabel = "Remove item" }: RemoveButtonProps) => {
  return (
    <button
      className="remove-btn"
      type="button"
      onClick={onRemove}
      aria-label={ariaLabel}
    >
      ×
    </button>
  );
};