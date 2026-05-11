interface FeedProps {
  title: string;
}

function FeedCard(props: FeedProps) {
  return (
    <div
      className="
      bg-white 
      rounded-lg 
      shadow-md 
      h-96
      "
    >
      <div className="p-4">
        <h2 className="text-lg font-medium text-gray-900">{props.title}</h2>
        <p className="mt-2 text-sm text-gray-500">
          This is a story of a very strong developer named ProCode. She is a
          beautiful and a very intelligent person. A very curious and dedicated
          individual too.
        </p>
      </div>
    </div>
  );
}

export default FeedCard;
