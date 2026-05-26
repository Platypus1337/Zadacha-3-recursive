const TreeNode = ({ label, item }) => {
  const [isOpen, setIsOpen] = useState(true);

  if (item.status === "nested") {
    return (
      <div>
        <div onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "▼" : "▶"} {label}:
        </div>
        {isOpen && (
          <div>
            {Object.entries(item.children).map(([key, child]) => (
              <TreeNode key={key} label={key} item={child} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <strong>{label}:</strong>{" "}
      {item.status === "changed"
        ? `${item.oldValue} → ${item.value}`
        : item.value}
      <small>({item.status})</small>
    </div>
  );
};
export default TreeNode;
