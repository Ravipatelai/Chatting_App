export default function PlayerList({ players }) {
  return (
    <div className="bg-gray-100 p-2 rounded mt-1 w-full">
      <ul className="list-disc pl-6">
        {players.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}