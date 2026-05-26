import { useState } from "react";
import TreeNode from "./hooks/treeNode";

const deepDiff = (oldData, newData) => {
  const oldKeys = Object.keys(oldData);
  const newKeys = Object.keys(newData);
  const allUniversalKeys = Array.from(new Set([...oldKeys, ...newKeys]));
  const result = {};
  allUniversalKeys.forEach((key) => {
    const oldValue = oldData[key];
    const newValue = newData[key];
    if (key in newData && !(key in oldData)) {
      result[key] = { value: newValue, status: "added" };
    } else if (key in oldData && !(key in newData)) {
      result[key] = { value: oldValue, status: "removed" };
    } else {
      const areObjects =
        typeof oldValue === "object" &&
        typeof newValue === "object" &&
        oldValue !== null &&
        newValue !== null;
      if (areObjects) {
        result[key] = {
          status: "nested",
          children: deepDiff(oldValue, newValue),
        };
      } else if (oldValue !== newValue) {
        result[key] = {
          value: newValue,
          oldValue: oldValue,
          status: "changed",
        };
      }
    }
  });
  return result;
};

const App = () => {
  const [diffResult, setDiffResult] = useState(null);
  const [oldInputValue, setOldInputValue] = useState("");
  const [newInputValue, setNewInputValue] = useState("");

  const handleCompare = () => {
    try {
      const oldObj = JSON.parse(oldInputValue);
      const newObj = JSON.parse(newInputValue);
      const result = deepDiff(oldObj, newObj);
      setDiffResult(result);
    } catch (e) {
      alert("Ошибка");
    }
  };

  return (
    <>
      <div style={{ display: "flex", gap: "20px" }}>
        <textarea
          placeholder="Старый JSON"
          value={oldInputValue}
          onChange={(e) => setOldInputValue(e.target.value)}
        />
        <textarea
          placeholder="Новый JSON"
          value={newInputValue}
          onChange={(e) => setNewInputValue(e.target.value)}
        />
      </div>

      <button onClick={handleCompare}>Сравнить</button>

      <div>
        <label id="blabla">
          <input type="checkbox" id="blabla" /> Только измененные
        </label>
      </div>
      <div className="tree-container">
        {diffResult &&
          Object.entries(diffResult).map(([key, item]) => (
            <TreeNode key={key} label={key} item={item} />
          ))}
      </div>
    </>
  );
};
export default App;
