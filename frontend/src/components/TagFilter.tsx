// frontend/src/components/TagFilter.tsx
interface TagFilterProps {
  tags: string[];
  value: string | null;
  onChange: (tag: string | null) => void;
}

function TagFilter({ tags, value, onChange }: TagFilterProps) {
  return (
    <label className="tag-filter">
      Filtra per etiqueta
      <select
        value={value ?? ''}
        onChange={(event) => {
          const nextValue = event.target.value;
          onChange(nextValue === '' ? null : nextValue);
        }}
      >
        <option value="">Totes</option>
        {tags.map((tag) => (
          <option key={tag} value={tag}>
            {tag}
          </option>
        ))}
      </select>
    </label>
  );
}

export default TagFilter;