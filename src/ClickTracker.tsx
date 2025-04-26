interface ClickTrackerProps {
  value: number;
  onUpdate: (value: number) => void;
}

export default function ClickTracker({ value, onUpdate }: ClickTrackerProps) {
  const handleClick = () => {
    onUpdate(5);
  };

  return <button onClick={handleClick}>{value}</button>;
}
